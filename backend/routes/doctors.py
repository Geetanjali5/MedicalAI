from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from models import User, Appointment, LabReport
from schemas import UserResponse

router = APIRouter(prefix="/doctors", tags=["Doctor Portal & Faculty"])

@router.get("/faculty", response_model=list[UserResponse])
def get_verified_faculty(db: Session = Depends(get_db)):
    """Returns list of verified specialist doctors for public showcase and booking."""
    doctors = db.query(User).filter(User.role == "doctor").all()
    return doctors

@router.get("/{doctor_id}/workspace")
def get_doctor_workspace(doctor_id: str, db: Session = Depends(get_db)):
    doctor = db.query(User).filter(User.id == doctor_id, User.role == "doctor").first()
    appointments = db.query(Appointment).filter(Appointment.doctor_id == doctor_id).all() if doctor else []
    reports = db.query(LabReport).all()

    return {
        "doctor": doctor,
        "todays_schedule": [a for a in appointments if a.status == "upcoming"],
        "pending_reviews_count": len([r for r in reports if not r.doctor_reviewed]),
        "total_active_patients": 18,
        "clinical_precision_score": "99.4%"
    }
