import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.workflow_routes import router as workflow_router
from utils.logger import get_logger

logger = get_logger(__name__)

app = FastAPI(
    title="AgentFlow AI Backend",
    description="Multi-agent autonomous AI workflow backend system.",
    version="1.0.0"
)

# CORS configuration — allow all localhost ports (Vite may pick any available port)
app.add_middleware(
    CORSMiddleware,
    allow_origin_regex=r"http://localhost:\d+",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount routes
app.include_router(workflow_router)

@app.get("/")
async def root():
    return {"message": "Welcome to AgentFlow AI Backend. Use /docs to view the API documentation."}

@app.get("/health")
async def health_check():
    return {"status": "ok"}

if __name__ == "__main__":
    logger.info("Starting AgentFlow AI Backend...")
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
