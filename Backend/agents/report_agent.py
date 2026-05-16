"""
Report Agent — Final Report Generation + File Export (Side-Effect)
Generates a polished Markdown report and saves it to disk.
Demonstrates: tool calling (file write), verifiable side-effect.
"""
from services.gemini_service import generate_content_async
from services.tool_service import save_report_to_file
from utils.logger import get_logger

logger = get_logger(__name__)


async def run_report(analysis: str, workflow_id: str = "unknown") -> tuple:
    """
    Report Agent: Generates the final AI report and saves it to a file.
    Returns: (report_text, file_path)
    """
    logger.info("Report Agent starting — generating final report")

    prompt = f"""You are the Report Agent. Transform the following analysis into a
clean, professional, and highly readable executive report.

ANALYSIS:
{analysis[:3000]}

Requirements:
- Start with a compelling title
- Include an Executive Summary (3-4 sentences)
- Use clear headings and bullet points
- Include specific data points and statistics
- Add a "Key Recommendations" section at the end
- Keep it concise but comprehensive
- Do not include any meta-commentary, just the final report
"""
    try:
        report = await generate_content_async(prompt)
        logger.info("Report Agent — report text generated")

        # TOOL CALL: Save report to file (verifiable side-effect!)
        file_path = await save_report_to_file(workflow_id, report)
        logger.info(f"Report Agent — file exported to: {file_path}")

        return report, file_path

    except Exception as e:
        logger.error(f"Report Agent failed: {e}")
        raise
