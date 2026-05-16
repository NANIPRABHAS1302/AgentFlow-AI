"""
workflow_service.py — Async Workflow Orchestrator with State Machine

Key capabilities demonstrated:
- Async background execution (long-running)
- Per-agent retry with exponential backoff
- State tracking for real-time frontend polling
- Tool usage tracking per step
- Crash-safe error handling
"""
import uuid
import time
import asyncio
from agents.planner_agent import run_planner
from agents.research_agent import run_research
from agents.analysis_agent import run_analysis
from agents.report_agent import run_report
from models.workflow_model import WorkflowState, StepDetail, AgentStatus
from utils.logger import get_logger

logger = get_logger(__name__)

# ── In-memory workflow state store ────────────────────────────────────────────
# In production this would be Redis/DB. For hackathon, dict is fine.
workflow_store: dict[str, WorkflowState] = {}

MAX_RETRIES = 2
RETRY_DELAY = 1  # seconds


def get_workflow(workflow_id: str) -> WorkflowState | None:
    return workflow_store.get(workflow_id)


def get_all_workflows() -> list[WorkflowState]:
    return list(workflow_store.values())


async def run_agent_with_retry(agent_fn, agent_input, agent_name: str, step: StepDetail):
    """Runs an agent function with retry logic and timing."""
    for attempt in range(MAX_RETRIES + 1):
        try:
            step.status = AgentStatus.RUNNING if attempt == 0 else AgentStatus.RETRYING
            step.retry_count = attempt

            start_time = time.time()
            result = await agent_fn(agent_input) if agent_name != "Report Agent" else await agent_fn(agent_input[0], agent_input[1])
            elapsed = round(time.time() - start_time, 2)

            step.status = AgentStatus.COMPLETED
            step.duration = elapsed

            # Capture agent output (truncated for API payload size)
            if isinstance(result, tuple):
                step.output = str(result[0])[:500]
            elif isinstance(result, str):
                step.output = result[:500]

            logger.info(f"[{agent_name}] Completed in {elapsed}s (attempt {attempt + 1})")
            return result

        except Exception as e:
            logger.warning(f"[{agent_name}] Attempt {attempt + 1} failed: {e}")
            step.retry_count = attempt + 1
            if attempt < MAX_RETRIES:
                await asyncio.sleep(RETRY_DELAY * (attempt + 1))
            else:
                step.status = AgentStatus.FAILED
                step.output = f"Error: {str(e)[:200]}"
                raise e


async def execute_workflow_async(task: str, workflow_id: str):
    """
    Runs the full multi-agent pipeline in the background.
    Updates the workflow_store in real-time so the frontend can poll.
    """
    state = workflow_store[workflow_id]
    state.status = "running"

    # Define agent steps
    agents = [
        ("Planner Agent", "planner"),
        ("Research Agent", "research"),
        ("Analysis Agent", "analysis"),
        ("Report Agent", "report"),
    ]
    for name, _ in agents:
        state.steps.append(StepDetail(agent=name))

    try:
        # ── Step 1: Planner ───────────────────────────────────────────────
        state.current_agent = "Planner Agent"
        state.progress = 5
        plan = await run_agent_with_retry(run_planner, task, "Planner Agent", state.steps[0])
        state.steps[0].tools_used = ["gemini_generate"]
        state.progress = 20

        # ── Step 2: Research (with web search tool) ───────────────────────
        state.current_agent = "Research Agent"
        state.progress = 25
        research_data = await run_agent_with_retry(run_research, plan, "Research Agent", state.steps[1])
        state.steps[1].tools_used = ["gemini_generate", "web_search"]
        state.progress = 50

        # ── Step 3: Analysis (with reflection) ────────────────────────────
        state.current_agent = "Analysis Agent"
        state.progress = 55
        analysis = await run_agent_with_retry(run_analysis, research_data, "Analysis Agent", state.steps[2])
        state.steps[2].tools_used = ["gemini_generate", "self_reflection"]
        state.progress = 75

        # ── Step 4: Report (with file export) ─────────────────────────────
        state.current_agent = "Report Agent"
        state.progress = 80
        report_text, file_path = await run_agent_with_retry(
            run_report, (analysis, workflow_id), "Report Agent", state.steps[3]
        )
        state.steps[3].tools_used = ["gemini_generate", "file_write"]
        state.artifacts.append(file_path)
        state.progress = 100

        # ── Done ──────────────────────────────────────────────────────────
        state.final_report = report_text
        state.current_agent = None
        state.status = "completed"
        logger.info(f"[{workflow_id}] Workflow completed successfully")

    except Exception as e:
        state.status = "failed"
        state.error = str(e)
        state.current_agent = None
        logger.error(f"[{workflow_id}] Workflow failed: {e}")


def create_workflow(task: str) -> WorkflowState:
    """Creates a new workflow entry and returns it immediately."""
    workflow_id = f"wf-{str(uuid.uuid4())[:8]}"
    state = WorkflowState(
        status="pending",
        workflow_id=workflow_id,
        task=task,
    )
    workflow_store[workflow_id] = state
    return state
