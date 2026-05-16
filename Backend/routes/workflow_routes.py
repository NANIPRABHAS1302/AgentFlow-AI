"""
workflow_routes.py — API routes for workflow orchestration.

Endpoints:
  POST /workflow/start     → Kick off workflow (returns immediately)
  GET  /workflow/status/:id → Poll for real-time status
  GET  /workflow/history    → List all workflows
  POST /webhook/trigger     → External webhook ingress
"""
import asyncio
from fastapi import APIRouter, HTTPException
from models.workflow_model import WorkflowRequest, WorkflowState
from services.workflow_service import (
    create_workflow,
    execute_workflow_async,
    get_workflow,
    get_all_workflows,
)
from utils.logger import get_logger

logger = get_logger(__name__)
router = APIRouter(tags=["Workflow"])


# ── Start a workflow (async — returns immediately) ────────────────────────────
@router.post("/workflow/start")
async def start_workflow(request: WorkflowRequest):
    """
    Starts an autonomous multi-agent workflow.
    Returns immediately with a workflow_id; use /workflow/status to poll.
    """
    logger.info(f"Received workflow request: {request.task}")
    state = create_workflow(request.task)

    # Fire the workflow in the background (async / long-running)
    asyncio.create_task(execute_workflow_async(request.task, state.workflow_id))

    return {
        "status": "accepted",
        "workflow_id": state.workflow_id,
        "message": "Workflow started. Poll /workflow/status/{id} for updates.",
    }


# ── Poll workflow status ──────────────────────────────────────────────────────
@router.get("/workflow/status/{workflow_id}")
async def workflow_status(workflow_id: str):
    """
    Returns the real-time state of a running or completed workflow.
    Frontend polls this endpoint to update the dashboard live.
    """
    state = get_workflow(workflow_id)
    if not state:
        raise HTTPException(status_code=404, detail="Workflow not found")
    return state


# ── Workflow history ──────────────────────────────────────────────────────────
@router.get("/workflow/history")
async def workflow_history():
    """Returns all workflows (in-memory, session-scoped)."""
    return get_all_workflows()


# ── Webhook ingress — external event trigger ──────────────────────────────────
@router.post("/webhook/trigger")
async def webhook_trigger(request: WorkflowRequest):
    """
    Webhook endpoint — triggers a workflow from an external system.
    Same as /workflow/start but semantically represents an external event.
    Demonstrates: webhook-driven workflow ingress.
    """
    logger.info(f"[Webhook] External trigger received: {request.task}")
    state = create_workflow(request.task)

    asyncio.create_task(execute_workflow_async(request.task, state.workflow_id))

    return {
        "status": "accepted",
        "workflow_id": state.workflow_id,
        "source": "webhook",
        "message": "Workflow triggered via webhook.",
    }
