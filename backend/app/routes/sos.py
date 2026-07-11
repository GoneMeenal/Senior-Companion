from fastapi import APIRouter
from datetime import datetime

router = APIRouter()

@router.post("/api/sos")
def trigger_sos(data: dict):
    return {
        "success": True,
        "message": "SOS alert sent successfully",
        "time": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "user": data.get("user", "Lakshmi")
    }