"""
Analysis Agent — Deep Reasoning + Reflection
Analyzes research results and performs a self-reflection step
to validate quality before passing to the Report Agent.
Demonstrates: deep reasoning, reflection, quality control.
"""
from services.gemini_service import generate_content_async
from utils.logger import get_logger

logger = get_logger(__name__)


async def run_analysis(research_data: str) -> str:
    """
    Analysis Agent: Deep analysis + reflection loop.
    Step 1: Analyze the research data.
    Step 2: Self-reflect and identify gaps.
    Step 3: Produce final analysis.
    """
    logger.info("Analysis Agent starting — deep analysis phase")

    # ── Step 1: Initial Analysis ──────────────────────────────────────────
    analysis_prompt = f"""You are the Analysis Agent. You receive REAL web research data.

RESEARCH DATA:
{research_data[:3000]}

Perform a thorough analysis:
1. Identify key trends and patterns
2. Extract specific data points and statistics
3. Note any contradictions or gaps in the data
4. Provide actionable insights
5. Rank findings by importance

Structure your response with clear headings.
"""
    initial_analysis = await generate_content_async(analysis_prompt)
    logger.info("Analysis Agent — initial analysis complete")

    # ── Step 2: Reflection (self-evaluation) ──────────────────────────────
    reflection_prompt = f"""You are the Analysis Agent performing a quality reflection.

Review your own analysis below and answer:
1. Are there any unsupported claims?
2. Are there gaps that need addressing?
3. Is the analysis actionable and specific enough?
4. Rate the quality 1-10 and explain why.

YOUR ANALYSIS:
{initial_analysis[:2000]}

Provide a brief reflection, then an IMPROVED version of the analysis incorporating your feedback.
"""
    reflected_analysis = await generate_content_async(reflection_prompt)
    logger.info("Analysis Agent — reflection complete")

    return f"## Initial Analysis\n{initial_analysis}\n\n---\n\n## Reflected & Improved Analysis\n{reflected_analysis}"
