"""
Planner Agent — Lead Coordinator with Deep Reasoning
Decomposes tasks into structured execution plans with tool directives.
"""
import json
from services.gemini_service import generate_content_async
from utils.logger import get_logger

logger = get_logger(__name__)

MAX_PLANNING_ITERATIONS = 2  # Self-critique limit


async def run_planner(task: str) -> str:
    """
    Planner Agent: Breaks the user task into a structured execution plan.
    Uses deep reasoning — outputs JSON, self-critiques, and refines.
    """
    logger.info(f"Planner Agent starting for task: {task}")

    prompt = f"""You are the Lead Project Coordinator in an autonomous multi-agent system.
Your job is to decompose complex user requests into a series of actionable tasks.

YOUR RULES:
1. Analyze the input and create a step-by-step execution plan.
2. Each step must specify which tool the Research Agent should use (WebSearch, DataAnalysis).
3. Think about what information is missing and what searches are needed.
4. Be precise — vague plans lead to poor results.
5. Do NOT finish until you have at least 3 sub-tasks with clear search queries.

USER TASK: "{task}"

Respond ONLY with valid JSON:
{{
  "task_summary": "One-line summary",
  "sub_tasks": [
    {{
      "id": 1,
      "description": "What to research",
      "tool": "WebSearch",
      "search_queries": ["specific search query 1", "specific search query 2"],
      "expected_output": "What data we expect"
    }}
  ],
  "analysis_focus": ["key theme 1", "key theme 2"],
  "report_sections": ["Section Title 1", "Section Title 2", "Conclusion"]
}}
"""
    try:
        plan = await generate_content_async(prompt)

        # Self-critique loop (bounded)
        for iteration in range(MAX_PLANNING_ITERATIONS):
            try:
                parsed = json.loads(plan.strip().strip("```json").strip("```"))
                sub_tasks = parsed.get("sub_tasks", [])

                if len(sub_tasks) >= 3:
                    logger.info(f"Planner produced valid plan with {len(sub_tasks)} sub-tasks (iteration {iteration})")
                    break

                # Plan too shallow — ask for refinement
                logger.info(f"Planner plan too shallow ({len(sub_tasks)} tasks) — refining...")
                refine_prompt = f"Your plan only has {len(sub_tasks)} sub-tasks. Add more detail. Ensure at least 3 sub-tasks with 2 search queries each. Keep the same JSON format.\n\nOriginal plan:\n{plan}"
                plan = await generate_content_async(refine_prompt)

            except json.JSONDecodeError:
                logger.warning(f"Planner output not valid JSON on iteration {iteration} — retrying")
                plan = await generate_content_async(prompt)

        return plan

    except Exception as e:
        logger.error(f"Planner Agent failed: {e}")
        raise
