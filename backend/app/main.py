"""
NexSeva Backend — FastAPI Application
AI-powered crisis relief coordination platform.

Start with: uvicorn app.main:app --reload --port 8000
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import api

app = FastAPI(
    title="NexSeva API",
    description="Intelligence Meets Compassion — AI-Powered Crisis Relief Backend",
    version="0.1.0",
)

# ── CORS — Allow the Next.js frontend on localhost:3000 ──
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Mount API router ──
app.include_router(api.router, prefix="/api")


@app.get("/")
async def root():
    """Health check endpoint."""
    return {
        "service": "NexSeva API",
        "status": "operational",
        "version": "0.1.0",
    }


@app.get("/health")
async def health():
    """Detailed health check for monitoring."""
    return {
        "status": "healthy",
        "modules": {
            "fieldmind": "active",
            "needpulse": "active",
            "crisisgrid": "active",
            "karmadao": "active",
            "trustledger": "active",
        },
    }
