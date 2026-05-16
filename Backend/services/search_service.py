"""
search_service.py — Real web search via DuckDuckGo (free, no API key required).
Gives the Research Agent access to live web data.
"""
from duckduckgo_search import DDGS
from utils.logger import get_logger

logger = get_logger(__name__)


async def web_search(query: str, max_results: int = 5) -> str:
    """
    Searches the web using DuckDuckGo and returns formatted results.
    This is a REAL tool call — verifiable side-effect for the hackathon.
    """
    logger.info(f"[Tool: Web Search] Searching for: {query}")
    try:
        with DDGS() as ddgs:
            results = list(ddgs.text(query, max_results=max_results))

        if not results:
            return f"No web results found for: {query}"

        formatted = []
        for i, r in enumerate(results, 1):
            formatted.append(
                f"[{i}] {r.get('title', 'No title')}\n"
                f"    URL:  {r.get('href', 'N/A')}\n"
                f"    Body: {r.get('body', 'N/A')}"
            )

        output = "\n\n".join(formatted)
        logger.info(f"[Tool: Web Search] Found {len(results)} results")
        return output

    except Exception as e:
        logger.error(f"[Tool: Web Search] Failed: {e}")
        return f"Web search failed: {str(e)}"
