import json
from datetime import datetime
from sqlalchemy import Column, String, Integer, Text, Boolean, DateTime
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(String(50), primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(150), unique=True, index=True, nullable=False)
    password = Column(String(255), nullable=False)
    role = Column(String(20), nullable=False)  # 'patient', 'doctor', 'admin'
    phone = Column(String(30), nullable=True)
    status = Column(String(20), default="active")  # 'active', 'pending', 'suspended'
    registration_date = Column(String(30), default=lambda: datetime.utcnow().strftime("%Y-%m-%d"))

    # Doctor specific fields
    license_number = Column(String(50), nullable=True)
    specialization = Column(String(100), nullable=True)
    hospital = Column(String(150), nullable=True)
    experience_years = Column(Integer, default=0)
    consultation_fee = Column(String(30), default="₹1,200")

    # Patient specific fields
    dob = Column(String(30), nullable=True)
    gender = Column(String(20), nullable=True)
    emergency_contact = Column(String(50), nullable=True)
    chronic_conditions = Column(Text, nullable=True)  # JSON serialized list

class Appointment(Base):
    __tablename__ = "appointments"

    id = Column(String(50), primary_key=True, index=True)
    patient_id = Column(String(50), index=True, nullable=False)
    patient_name = Column(String(100), nullable=False)
    doctor_id = Column(String(50), index=True, nullable=False)
    doctor_name = Column(String(100), nullable=False)
    department = Column(String(100), nullable=False)
    date = Column(String(30), nullable=False)
    time = Column(String(30), nullable=False)
    status = Column(String(30), default="upcoming")  # 'upcoming', 'completed', 'cancelled'
    appointment_type = Column(String(30), default="in-person")  # 'in-person', 'video'
    reason = Column(Text, nullable=True)
    fee = Column(String(30), default="₹1,200")

class LabReport(Base):
    __tablename__ = "lab_reports"

    id = Column(String(50), primary_key=True, index=True)
    patient_id = Column(String(50), index=True, nullable=False)
    patient_name = Column(String(100), nullable=False)
    test_name = Column(String(150), nullable=False)
    date = Column(String(30), nullable=False)
    category = Column(String(50), default="Biochemistry")
    status = Column(String(30), default="normal")  # 'normal', 'critical', 'pending_review'
    file_name = Column(String(200), nullable=False)
    extracted_parameters = Column(Text, default="{}")  # JSON serialized dict
    ai_summary = Column(Text, nullable=True)
    confidence_score = Column(String(20), default="99.4%")
    doctor_reviewed = Column(Boolean, default=False)

class Prescription(Base):
    __tablename__ = "prescriptions"

    id = Column(String(50), primary_key=True, index=True)
    patient_id = Column(String(50), index=True, nullable=False)
    patient_name = Column(String(100), nullable=False)
    doctor_id = Column(String(50), index=True, nullable=False)
    doctor_name = Column(String(100), nullable=False)
    date = Column(String(30), nullable=False)
    diagnosis = Column(String(200), nullable=False)
    medications = Column(Text, default="[]")  # JSON serialized list of meds
    notes = Column(Text, nullable=True)
    status = Column(String(30), default="active")  # 'active', 'completed'

class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(String(50), primary_key=True, index=True)
    user_id = Column(String(50), nullable=False)
    user_name = Column(String(100), nullable=False)
    user_role = Column(String(20), nullable=False)
    action = Column(String(200), nullable=False)
    module = Column(String(50), nullable=False)
    timestamp = Column(String(30), default=lambda: datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S"))
    status = Column(String(20), default="Success")
    ip_address = Column(String(50), default="127.0.0.1")
    details = Column(Text, nullable=True)
