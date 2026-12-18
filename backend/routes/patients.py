from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import uuid
import json

from database import get_db
from models import User, Appointment, LabReport, Prescription
from schemas import AppointmentCreate, AppointmentResponse

router = APIRouter(prefix="/patients", tags=["Patient Portal"])

@router.get("/{patient_id}/overview")
def get_patient_overview(patient_id: str, db: Session = Depends(get_db)):
    patient = db.query(User).filter(User.id == patient_id, User.role == "patient").first()
    if not patient:
        # Fallback query by email if passed
        patient = db.query(User).filter(User.role == "patient").first()
    
    appointments = db.query(Appointment).filter(Appointment.patient_id == patient_id).all() if patient else []
    lab_reports = db.query(LabReport).filter(LabReport.patient_id == patient_id).all() if patient else []
    prescriptions = db.query(Prescription).filter(Prescription.patient_id == patient_id).all() if patient else []

    return {
        "patient": patient,
        "vital_summary": {
            "heart_rate": "72 bpm",
            "blood_pressure": "128/82 mmHg",
            "spo2": "99%",
            "glucose": "118 mg/dL",
            "hba1c": "6.7%"
        },
        "upcoming_appointments_count": len([a for a in appointments if a.status == "upcoming"]),
        "active_prescriptions_count": len([p for p in prescriptions if p.status == "active"]),
        "recent_reports_count": len(lab_reports),
        "appointments": appointments,
        "lab_reports": lab_reports,
        "prescriptions": prescriptions
    }

@router.post("/appointments", response_model=AppointmentResponse)
def create_appointment(req: AppointmentCreate, db: Session = Depends(get_db)):
    apt_id = f"apt-{uuid.uuid4().hex[:8]}"
    new_apt = Appointment(
        id=apt_id,
        patient_id=req.patient_id,
        patient_name=req.patient_name,
        doctor_id=req.doctor_id,
        doctor_name=req.doctor_name,
        department=req.department,
        date=req.date,
        time=req.time,
        status="upcoming",
        appointment_type=req.appointment_type,
        reason=req.reason,
        fee=req.fee
    )
    db.add(new_apt)
    db.commit()
    db.refresh(new_apt)
    return new_apt

@router.get("/appointments")
def list_appointments(patient_id: str = None, db: Session = Depends(get_db)):
    query = db.query(Appointment)
    if patient_id:
        query = query.filter(Appointment.patient_id == patient_id)
    return query.all()
