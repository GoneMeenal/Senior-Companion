from fastapi import APIRouter

router = APIRouter()

@router.post("/api/appointments")
def book_appointment(data: dict):
    return {
        "success": True,
        "message": "Appointment booked successfully",
        "data": data
    }