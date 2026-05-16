"""
Research Agent — Specialist with Real Tool Calling
Executes web searches, synthesizes findings into structured JSON output.
"""
import json
from services.gemini_service import generate_content_async
from services.search_service import web_search
from utils.logger import get_logger

logger = get_logger(__name__)

MAX_SEARCH_ITERATIONS = 6  # Max total searches to prevent API credit drain


def extract_search_queries(plan: str) -> list:
    """Try to extract search queries from the structured plan."""
    try:
        parsed = json.loads(plan.strip().strip("```json").strip("```"))
        queries = []
        for sub in parsed.get("sub_tasks", []):
            queries.extend(sub.get("search_queries", []))
        return queries[:MAX_SEARCH_ITERATIONS]
    except (json.JSONDecodeError, AttributeError):
        return []


async def run_research(plan: str) -> str:
    """
    Research Agent: Performs REAL web searches based on the plan,
    then synthesizes findings.

    RULES:
    1. Be precise — find exact data and source URLs.
    2. If a result is vague, perform a follow-up search (up to limit).
    3. Summarize findings in a clean structured format.
    """
    logger.info("Research Agent starting — executing web searches")

    # Step 1: Extract search queries from the plan
    queries = extract_search_queries(plan)

    # Fallback: derive queries from plan text
    if not queries:
        fallback_prompt = (
            f"Extract 3 concise Google search queries from this plan:\n{plan[:500]}\n"
            f"Respond with ONLY the queries, one per line. No numbering, no quotes."
        )
        raw = await generate_content_async(fallback_prompt)
        queries = [q.strip().strip('"').strip("'") for q in raw.strip().split("\n") if q.strip()][:3]

    # Step 2: Execute REAL web searches (tool calling!)
    all_search_results = []
    for i, query in enumerate(queries):
        logger.info(f"  [WebSearch {i+1}/{len(queries)}] {query}")
        result = await web_search(query, max_results=3)
        all_search_results.append(f"### Search: {query}\n{result}")

    combined_results = "\n\n---\n\n".join(all_search_results)
    logger.info(f"Research Agent completed {len(queries)} web searches")

    # Step 3: Synthesize with Gemini
    synthesis_prompt = f"""You are a Research Specialist. You have REAL web search results below.

YOUR RULES:
1. Be precise — include exact data points, numbers, and source URLs.
2. If data conflicts between sources, note the discrepancy.
3. Structure your output clearly with headings.
4. Do NOT hallucinate — only report what the search results show.

ORIGINAL PLAN:
{plan[:800]}

LIVE WEB SEARCH RESULTS:
{combined_results[:4000]}

Provide a structured research summary with specific findings and source citations.
Format: Use "Source: [URL]" after each key finding.
"""
    research_data = await generate_content_async(synthesis_prompt)
    logger.info("Research Agent finished — synthesis complete")

    return f"## Web Searches Performed ({len(queries)} queries)\n{combined_results}\n\n---\n\n## Research Synthesis\n{research_data}"
