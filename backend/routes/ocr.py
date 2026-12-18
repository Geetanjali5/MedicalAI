from fastapi import APIRouter, UploadFile, File, Form, Depends, HTTPException
from sqlalchemy.orm import Session
import json
import uuid

from database import get_db
from models import LabReport
from services.ocr_service import ocr_service
from schemas import OCRAnalyzeResponse

router = APIRouter(prefix="/ocr", tags=["Multimodal OCR Extraction"])

@router.post("/extract", response_model=OCRAnalyzeResponse)
async def extract_parameters(
    file: UploadFile = File(...),
    patient_id: str = Form("pat-1024"),
    patient_name: str = Form("Rahul Sharma"),
    db: Session = Depends(get_db)
):
    """
    Accepts PDF or Image lab reports, executes OCR parameter parsing,
    and returns structured diagnostic values and flagged clinical anomalies.
    """
    contents = await file.read()
    raw_text = f"Simulated text from {file.filename} (Size: {len(contents)} bytes)"

    # Process through OCR service
    analysis = ocr_service.process_document_text(raw_text, file.filename)

    # Persist in database
    report = LabReport(
        id=f"rep-{uuid.uuid4().hex[:8]}",
        patient_id=patient_id,
        patient_name=patient_name,
        test_name=analysis.test_name,
        date=analysis.date,
        category="Biochemistry",
        status="critical" if analysis.flagged_anomalies else "normal",
        file_name=file.filename,
        extracted_parameters=json.dumps([p.dict() for p in analysis.parameters]),
        ai_summary=analysis.clinical_summary,
        confidence_score=analysis.confidence_score,
        doctor_reviewed=False
    )
    db.add(report)
    db.commit()

    return analysis
