"""
NexSeva API Router — Core endpoints for the frontend.
"""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from datetime import datetime
import random
import string

router = APIRouter()


# ── Pydantic Models ──

class LoginRequest(BaseModel):
    email: str
    password: str


class LoginResponse(BaseModel):
    success: bool
    token: Optional[str] = None
    message: str


class FieldReport(BaseModel):
    title: str
    description: str
    severity: str
    location: str
    lat: float
    lng: float


class FieldReportResponse(BaseModel):
    id: str
    title: str
    severity: str
    location: str
    timestamp: str
    status: str


# ── In-memory storage (demo purposes) ──
_reports: list[dict] = []


def _generate_id() -> str:
    return "".join(random.choices(string.ascii_lowercase + string.digits, k=12))


# ── Auth Endpoints ──

@router.post("/auth/login", response_model=LoginResponse)
async def login(req: LoginRequest):
    """
    Demo authentication endpoint.
    Accepts demo credentials or any well-formed email with 6+ char password.
    In production, validate against a real auth provider.
    """
    if (
        (req.email == "admin@nexseva.org" and req.password == "nexseva2025")
        or (("@" in req.email) and len(req.password) >= 6)
    ):
        token = _generate_id() + _generate_id()
        return LoginResponse(
            success=True,
            token=token,
            message="Authentication successful",
        )

    raise HTTPException(
        status_code=401,
        detail="Invalid credentials. Use admin@nexseva.org / nexseva2025",
    )


# ── Field Reports ──

@router.post("/reports", response_model=FieldReportResponse)
async def create_report(report: FieldReport):
    """Submit a new field report from FieldMind."""
    report_id = _generate_id()
    record = {
        "id": report_id,
        "title": report.title,
        "description": report.description,
        "severity": report.severity,
        "location": report.location,
        "lat": report.lat,
        "lng": report.lng,
        "timestamp": datetime.utcnow().isoformat(),
        "status": "pending",
    }
    _reports.append(record)
    return FieldReportResponse(
        id=report_id,
        title=report.title,
        severity=report.severity,
        location=report.location,
        timestamp=record["timestamp"],
        status="pending",
    )


@router.get("/reports")
async def list_reports():
    """List all submitted field reports."""
    return {"reports": _reports, "total": len(_reports)}


# ── Stats (demo) ──

@router.get("/stats")
async def get_stats():
    """Aggregated platform statistics for the dashboard."""
    return {
        "total_incidents": 127,
        "active_volunteers": 1840,
        "funds_deployed": 4200000,
        "response_rate": 96.5,
        "modules": {
            "fieldmind": {"reports": len(_reports), "status": "active"},
            "needpulse": {"scored": 42, "critical": 8, "status": "active"},
            "crisisgrid": {"zones": 12, "hotspots": 5, "status": "active"},
            "karmadao": {"proposals": 3, "passed": 1, "status": "active"},
            "trustledger": {"transactions": 156, "status": "active"},
        },
    }


# ── Crisis Data (for CrisisGrid map) ──

@router.get("/incidents")
async def get_incidents():
    """Return active incidents for the CrisisGrid map."""
    return {
        "incidents": [
            {
                "id": "inc_001",
                "title": "Flash Flooding — Chennai Zone 4",
                "severity": "critical",
                "lat": 13.0827,
                "lng": 80.2707,
                "affected": 2400,
                "status": "active",
            },
            {
                "id": "inc_002",
                "title": "Landslide — Uttarakhand",
                "severity": "high",
                "lat": 30.0668,
                "lng": 79.0193,
                "affected": 850,
                "status": "active",
            },
            {
                "id": "inc_003",
                "title": "Cyclone Aftermath — Odisha",
                "severity": "moderate",
                "lat": 20.9517,
                "lng": 85.0985,
                "affected": 3200,
                "status": "monitoring",
            },
        ]
    }
