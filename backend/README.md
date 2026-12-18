# 🩺 MedicalAI Python Backend Service

A high-performance **FastAPI** asynchronous backend designed for **MedicalAI**, featuring Multimodal OCR extraction, a local SQLite/SQLAlchemy database, and evidence-grounded Clinical RAG query pipelines.

---

## 🚀 Quick Start

### 1. Install Dependencies
Ensure Python 3.10+ is installed:
```bash
cd backend
pip install -r requirements.txt
```

### 2. Run Database Seeding & Launch API Server
```bash
python main.py
```
* The API will launch on: **`http://localhost:8000`**
* Interactive Swagger API Documentation: **`http://localhost:8000/docs`**
* Alternative Redoc Documentation: **`http://localhost:8000/redoc`**

---

## 📦 Architecture & Directory Structure

```
backend/
├── main.py               # FastAPI entry point, CORS, and route registration
├── config.py             # Environment configurations and settings
├── database.py           # SQLAlchemy database connection and session maker
├── models.py             # SQLAlchemy ORM models (Users, Appointments, LabReports, Prescriptions, AuditLogs)
├── schemas.py            # Pydantic request & response validation schemas
├── seed_data.py          # Auto-seeding initial users, doctors, and reports
├── requirements.txt      # Python dependencies
├── services/
│   ├── ocr_service.py    # Multimodal OCR parameter extraction & anomaly highlighting
│   └── rag_service.py    # Clinical guideline RAG reasoning (ADA, AHA, WHO)
└── routes/
    ├── auth.py           # Registration, Login, and User management
    ├── patients.py       # Patient dashboard overview & appointments
    ├── doctors.py        # Verified specialist faculty & doctor workspace
    ├── ocr.py            # Multipart lab report upload & OCR extraction
    ├── rag.py            # Clinical practice guideline Q&A
    └── emergency.py      # State Emergency Directory dispatch API
```

---

## 🔑 Core API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register new Patient or Doctor account |
| `POST` | `/api/auth/login` | Authenticate user with role validation |
| `GET` | `/api/doctors/faculty` | Get verified specialist doctor faculty |
| `GET` | `/api/patients/{id}/overview` | Patient health vitals, active prescriptions & records |
| `POST` | `/api/patients/appointments` | Book new doctor appointment |
| `POST` | `/api/ocr/extract` | Upload lab report PDF/Image and extract structured parameters |
| `POST` | `/api/rag/query` | Query clinical practice guidelines for differential diagnosis |
| `GET` | `/api/emergency/directory` | Get state-specific emergency helpline numbers |
