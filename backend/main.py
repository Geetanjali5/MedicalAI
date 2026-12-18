from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
from config import settings
from seed_data import seed_database

# Import routers
from routes.auth import router as auth_router
from routes.patients import router as patient_router
from routes.doctors import router as doctor_router
from routes.ocr import router as ocr_router
from routes.rag import router as rag_router
from routes.emergency import router as emergency_router

# Initialize database tables
Base.metadata.create_all(bind=engine)

# Auto seed default records if table is empty
seed_database()

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="Multimodal Clinical Intelligence & Telehealth Backend API with OCR, Local SQLite Database, and RAG Pipeline."
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins for easy local dev
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(auth_router, prefix=settings.API_PREFIX)
app.include_router(patient_router, prefix=settings.API_PREFIX)
app.include_router(doctor_router, prefix=settings.API_PREFIX)
app.include_router(ocr_router, prefix=settings.API_PREFIX)
app.include_router(rag_router, prefix=settings.API_PREFIX)
app.include_router(emergency_router, prefix=settings.API_PREFIX)

@app.get("/")
def root():
    return {
        "project": "MedicalAI Multimodal Backend API",
        "status": "online",
        "version": settings.VERSION,
        "docs_url": "/docs",
        "features": [
            "Role-Based Authentication (Patient, Doctor, Admin)",
            "Multimodal Lab Report OCR Extraction",
            "Evidence-Grounded RAG Clinical Reasoning",
            "Local SQLite Database (SQLAlchemy ORM)",
            "State Emergency Helpline Directory"
        ]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
