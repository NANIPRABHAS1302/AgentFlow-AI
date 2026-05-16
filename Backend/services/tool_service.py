"""
tool_service.py — Real tool-calling capabilities for agents.
Produces verifiable side-effects (file writes, exports).
"""
import os
import aiofiles
from datetime import datetime
from utils.logger import get_logger

logger = get_logger(__name__)

REPORTS_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "reports")
os.makedirs(REPORTS_DIR, exist_ok=True)


async def save_report_to_file(workflow_id: str, report_content: str) -> str:
    """
    Saves the final report to a markdown file.
    This is a REAL side-effect — a verifiable file is created on disk.
    """
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    filename = f"report_{workflow_id}_{timestamp}.md"
    filepath = os.path.join(REPORTS_DIR, filename)

    try:
        async with aiofiles.open(filepath, mode='w', encoding='utf-8') as f:
            await f.write(f"# AgentFlow AI Report\n")
            await f.write(f"**Workflow ID:** {workflow_id}\n")
            await f.write(f"**Generated:** {datetime.now().isoformat()}\n\n---\n\n")
            await f.write(report_content)

        logger.info(f"[Tool: File Write] Report saved → {filepath}")
        return filepath

    except Exception as e:
        logger.error(f"[Tool: File Write] Failed: {e}")
        raise e
