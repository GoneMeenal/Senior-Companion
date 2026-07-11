from fastapi import APIRouter

router = APIRouter()

@router.get("/api/schemes")
def get_schemes():
    return [
        {
            "title": "Ayushman Bharat",
            "description": "Health insurance scheme"
        },
        {
            "title": "Senior Citizen Pension",
            "description": "Monthly pension for senior citizens"
        },
        {
            "title": "PM Jan Arogya Yojana",
            "description": "Cashless healthcare scheme"
        }
    ]