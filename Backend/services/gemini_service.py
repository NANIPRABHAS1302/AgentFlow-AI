import os
import google.generativeai as genai
from dotenv import load_dotenv
from utils.logger import get_logger

load_dotenv()
logger = get_logger(__name__)

# Support both GEMINI_API_KEY and GOOGLE_API_KEY (SDK checks both)
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY")

_configured = False
if GEMINI_API_KEY and GEMINI_API_KEY not in ("your_key_here", "YOUR_API_KEY"):
    try:
        genai.configure(api_key=GEMINI_API_KEY)
        _configured = True
        logger.info("Gemini API configured successfully.")
    except Exception as e:
        logger.warning(f"Failed to configure Gemini API: {e}")
else:
    logger.warning(
        "GEMINI_API_KEY is not set. Set GEMINI_API_KEY or GOOGLE_API_KEY in .env. "
        "Running in simulated mode."
    )

# Model fallback chain — try newer models first
MODEL_CANDIDATES = ["gemini-2.0-flash", "gemini-1.5-flash", "gemini-1.5-flash-latest"]


async def generate_content_async(prompt: str) -> str:
    """
    Calls the Gemini API asynchronously with automatic model fallback.
    Falls back to simulated responses if no API key is configured.
    """
    if not _configured:
        logger.info("[Simulated Mode] Generating placeholder response")
        return _simulated_response(prompt)

    last_error = None
    for model_name in MODEL_CANDIDATES:
        try:
            model = genai.GenerativeModel(model_name)
            response = await model.generate_content_async(prompt)
            return response.text
        except Exception as e:
            last_error = e
            error_msg = str(e).lower()

            # If it's an auth/key error, don't retry with other models
            if any(keyword in error_msg for keyword in ["api key", "api_key", "unauthorized", "403", "invalid"]):
                logger.error(f"API key error with model '{model_name}': {e}")
                logger.error(
                    "Your API key may be invalid or expired. "
                    "Get a new key at https://aistudio.google.com/apikey"
                )
                return _simulated_response(prompt)

            # Model not found → try next candidate
            if any(keyword in error_msg for keyword in ["not found", "404", "does not exist"]):
                logger.warning(f"Model '{model_name}' not available, trying next...")
                continue

            # Other error → log and try next
            logger.warning(f"Error with model '{model_name}': {e}")
            continue

    # All models failed
    logger.error(f"All Gemini models failed. Last error: {last_error}")
    return _simulated_response(prompt)


def _simulated_response(prompt: str) -> str:
    """Generates a realistic placeholder response for demo/testing."""
    snippet = prompt[:80].replace("\n", " ").strip()
    return (
        f"[Simulated AI Response]\n\n"
        f"**Prompt received:** \"{snippet}...\"\n\n"
        f"This is a simulated response because the Gemini API key is not configured or invalid.\n\n"
        f"To enable real AI responses:\n"
        f"1. Get an API key from https://aistudio.google.com/apikey\n"
        f"2. Add it to Backend/.env as: GEMINI_API_KEY=your_key_here\n"
        f"3. Restart the backend server\n\n"
        f"The workflow pipeline is still fully functional — all agents, tool calls, "
        f"and state tracking work correctly with simulated responses."
    )
