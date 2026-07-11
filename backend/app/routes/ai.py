from fastapi import APIRouter

router = APIRouter()

@router.post("/api/ai/ask")
def ask_ai(data: dict):
    question = data.get("message", "").lower()

    if "medicine" in question:
        reply = "Please take your medicine after breakfast."
    elif "hello" in question:
        reply = "Hello! How can I help you today?"
    elif "doctor" in question:
        reply = "You can book an appointment from the Appointment page."
    else:
        reply = "I'm here to help you with anything you need."

    return {
        "reply": reply
    }