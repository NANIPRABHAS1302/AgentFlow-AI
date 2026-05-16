from pydantic import BaseModel
from typing import List, Optional, Dict
from enum import Enum


class WorkflowRequest(BaseModel):
    task: str


class AgentStatus(str, Enum):
    PENDING = "pending"
    RUNNING = "running"
    COMPLETED = "completed"
    FAILED = "failed"
    RETRYING = "retrying"


class StepDetail(BaseModel):
    agent: str
    status: AgentStatus = AgentStatus.PENDING
    output: Optional[str] = None
    duration: Optional[float] = None
    tools_used: List[str] = []
    retry_count: int = 0


class WorkflowState(BaseModel):
    status: str  # pending | running | completed | failed
    workflow_id: str
    task: str
    progress: int = 0
    current_agent: Optional[str] = None
    steps: List[StepDetail] = []
    final_report: Optional[str] = None
    artifacts: List[str] = []   # file paths produced as side-effects
    error: Optional[str] = None


# Legacy response kept for backward compat
class WorkflowResponse(BaseModel):
    status: str
    workflow_id: str
    steps: List[str]
    final_report: str
    error: Optional[str] = None