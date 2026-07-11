from app.routes.ai import router as ai_router
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.appointment import router as appointment_router
from app.routes.schemes import router as schemes_router
from app.routes.sos import router as sos_router

app = FastAPI(title="Senior Companion API")
app.include_router(appointment_router)
app.include_router(ai_router)
app.include_router(schemes_router)
app.include_router(sos_router)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routes
app.include_router(appointment_router)

@app.get("/")
def home():
    return {
        "message": "Senior Companion Backend Running"
    }