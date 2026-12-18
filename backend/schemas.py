from typing import Optional, List, Dict, Any
from pydantic import BaseModel, EmailStr

# Auth schemas
class UserRegister(BaseModel):
    name: str
    email: str
    password: str
    role: str = "patient"
    phone: Optional[str] = None
    license_number: Optional[str] = None
    specialization: Optional[str] = None
    hospital: Optional[str] = None
    experience_years: Optional[int] = 0
    dob: Optional[str] = None
    gender: Optional[str] = None
    emergency_contact: Optional[str] = None
    chronic_conditions: Optional[str] = None

class UserLogin(BaseModel):
    email: str
    password: str
    role: Optional[str] = None

class UserResponse(BaseModel):
    id: str
    name: str
    email: str
    role: str
    phone: Optional[str] = None
    status: str
    registration_date: Optional[str] = None
    license_number: Optional[str] = None
    specialization: Optional[str] = None
    hospital: Optional[str] = None
    experience_years: Optional[int] = 0
    consultation_fee: Optional[str] = None
    dob: Optional[str] = None
    gender: Optional[str] = None
    emergency_contact: Optional[str] = None

    class Config:
        from_attributes = True

# Appointment schemas
class AppointmentCreate(BaseModel):
    patient_id: str
    patient_name: str
    doctor_id: str
    doctor_name: str
    department: str
    date: str
    time: str
    appointment_type: str = "in-person"
    reason: Optional[str] = None
    fee: Optional[str] = "₹1,200"

class AppointmentResponse(AppointmentCreate):
    id: str
    status: str

    class Config:
        from_attributes = True

# Lab Report & OCR schemas
class ExtractedParameter(BaseModel):
    name: str
    value: str
    unit: str
    reference_range: str
    status: str  # 'normal', 'elevated', 'low', 'critical'
    confidence: float

class OCRAnalyzeResponse(BaseModel):
    report_id: str
    test_name: str
    date: str
    confidence_score: str
    parameters: List[ExtractedParameter]
    clinical_summary: str
    flagged_anomalies: List[str]

# RAG & Copilot schemas
class RAGQueryRequest(BaseModel):
    query: str
    patient_context: Optional[Dict[str, Any]] = None
    specialty_filter: Optional[str] = None

class RAGQueryResponse(BaseModel):
    answer: str
    cited_guidelines: List[str]
    confidence: float
    differential_insights: List[str]
