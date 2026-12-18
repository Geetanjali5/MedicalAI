from fastapi import APIRouter
from services.rag_service import rag_service
from schemas import RAGQueryRequest, RAGQueryResponse

router = APIRouter(prefix="/rag", tags=["Clinical RAG & AI Copilot"])

@router.post("/query", response_model=RAGQueryResponse)
def query_guidelines(req: RAGQueryRequest):
    """
    Queries clinical knowledge base (ADA, AHA, WHO) and generates
    differential diagnostic insights grounded in evidence.
    """
    return rag_service.query(req)
