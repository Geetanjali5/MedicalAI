from database import SessionLocal, engine, Base
from models import User, Appointment, LabReport, Prescription, AuditLog
import json

def seed_database():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    try:
        # Check if already seeded
        if db.query(User).first():
            print("Database already initialized with seed records.")
            return

        print("Seeding initial MedicalAI database records...")

        # 1. Admin
        admin = User(
            id="admin-1",
            name="System Administrator",
            email="admin@medicalai.com",
            password="admin123",
            role="admin",
            phone="+1 (800) 555-ADMIN",
            status="active"
        )
        db.add(admin)

        # 2. Doctors
        doc1 = User(
            id="doc-1",
            name="Dr. Sarah Wilson",
            email="sarah.wilson@medicalai.com",
            password="password123",
            role="doctor",
            phone="+91 98765 43210",
            status="active",
            specialization="Cardiologist & Internal Medicine",
            hospital="Apollo Center for Advanced Medicine",
            license_number="KMC-48291",
            experience_years=14,
            consultation_fee="₹1,200"
        )
        doc2 = User(
            id="doc-2",
            name="Dr. Michael Chen",
            email="michael.chen@medicalai.com",
            password="password123",
            role="doctor",
            phone="+91 98765 43211",
            status="active",
            specialization="Neurology & Neurosciences",
            hospital="Manipal Institute of Neurosciences",
            license_number="MMC-77312",
            experience_years=16,
            consultation_fee="₹1,500"
        )
        doc3 = User(
            id="doc-3",
            name="Dr. Emily Carter",
            email="emily.carter@medicalai.com",
            password="password123",
            role="doctor",
            phone="+91 98765 43212",
            status="active",
            specialization="Endocrinologist & Diabetologist",
            hospital="Fortis Healthcare Multispecialty",
            license_number="DMC-91024",
            experience_years=11,
            consultation_fee="₹1,100"
        )
        doc4 = User(
            id="doc-4",
            name="Dr. Rajesh Rao",
            email="rajesh.rao@medicalai.com",
            password="password123",
            role="doctor",
            phone="+91 98765 43213",
            status="active",
            specialization="Pulmonology & Respiratory Care",
            hospital="Aster CMI Hospital",
            license_number="KMC-33109",
            experience_years=19,
            consultation_fee="₹1,300"
        )
        db.add_all([doc1, doc2, doc3, doc4])

        # 3. Patient
        pat = User(
            id="pat-1024",
            name="Rahul Sharma",
            email="rahul.sharma@example.com",
            password="password123",
            role="patient",
            phone="+91 98450 12345",
            status="active",
            dob="1988-06-14",
            gender="Male",
            emergency_contact="+91 98450 99999",
            chronic_conditions=json.dumps(["Type 2 Diabetes Mellitus", "Essential Hypertension"])
        )
        db.add(pat)

        # 4. Appointments
        apt1 = Appointment(
            id="apt-1",
            patient_id="pat-1024",
            patient_name="Rahul Sharma",
            doctor_id="doc-1",
            doctor_name="Dr. Sarah Wilson",
            department="Cardiology",
            date="2026-09-28",
            time="10:30 AM",
            status="upcoming",
            appointment_type="in-person",
            reason="Cardiovascular health follow-up and lipid evaluation",
            fee="₹1,200"
        )
        db.add(apt1)

        # 5. Prescriptions
        rx1 = Prescription(
            id="rx-1",
            patient_id="pat-1024",
            patient_name="Rahul Sharma",
            doctor_id="doc-1",
            doctor_name="Dr. Sarah Wilson",
            date="2026-09-20",
            diagnosis="Type 2 Diabetes & Hypertriglyceridemia",
            medications=json.dumps([
                {"name": "Metformin Hydrochloride", "dosage": "500 mg", "frequency": "Twice daily after meals", "duration": "90 days"},
                {"name": "Rosuvastatin Calcium", "dosage": "10 mg", "frequency": "Once daily at bedtime", "duration": "90 days"},
                {"name": "Telmisartan", "dosage": "40 mg", "frequency": "Once daily morning", "duration": "90 days"}
            ]),
            notes="Maintain low glycemic diet and log fasting glucose weekly.",
            status="active"
        )
        db.add(rx1)

        # 6. Lab Report
        rep1 = LabReport(
            id="rep-1",
            patient_id="pat-1024",
            patient_name="Rahul Sharma",
            test_name="Comprehensive Lipid & Metabolic Panel",
            date="2026-09-22",
            category="Biochemistry",
            status="critical",
            file_name="CMP_Lipid_Panel_Sep2026.pdf",
            extracted_parameters=json.dumps([
                {"name": "HbA1c", "value": "6.7", "unit": "%", "status": "elevated"},
                {"name": "Fasting Blood Glucose", "value": "118", "unit": "mg/dL", "status": "elevated"},
                {"name": "Serum Triglycerides", "value": "198", "unit": "mg/dL", "status": "elevated"},
                {"name": "Serum Creatinine", "value": "0.95", "unit": "mg/dL", "status": "normal"},
                {"name": "eGFR", "value": "94", "unit": "mL/min", "status": "normal"}
            ]),
            ai_summary="Triglycerides elevated to 198 mg/dL with HbA1c at 6.7%. Renal function is normal.",
            confidence_score="99.4%",
            doctor_reviewed=True
        )
        db.add(rep1)

        db.commit()
        print("Database seeded successfully with initial users, doctors, appointments, and reports!")

    finally:
        db.close()

if __name__ == "__main__":
    seed_database()
