from fastapi import APIRouter, UploadFile, File

from app.schemas.document import DocumentUploadResponse

from app.services.document_store import save_document_context

from fastapi import HTTPException
from app.schemas.document import DocumentQuestionRequest
from app.services.document_store import get_document_context

from app.services.llm_service import generate_answer

from app.services.document_service import (
    validate_document,
    extract_pdf,
    extract_docx,
    extract_pptx,
    extract_txt,
    extract_md
)

router = APIRouter(
    prefix="/api/documents",
    tags=["Documents"]
)

@router.post("/upload", response_model=DocumentUploadResponse)
async def upload_document(file: UploadFile = File(...)):

    metadata = await validate_document(file)

    documents = []

    if metadata["extension"] == ".pdf":
        documents = await extract_pdf(file)

    elif metadata["extension"] == ".docx":
        documents = await extract_docx(file)

    elif metadata["extension"] == ".pptx":
        documents = await extract_pptx(file)  

    elif metadata["extension"] == ".txt":
        documents = await extract_txt(file)     

    elif metadata["extension"] == ".md":
        documents = await extract_md(file)         

    context = "\n\n".join(
        document.page_content for document in documents
    )

    document_id = save_document_context(context)

    return {
        "message": "Document processed successfully.",
        **metadata,
        "document_id": document_id,
        "total_documents": len(documents),
        "total_characters": len(context)
    }

@router.post("/ask")
async def ask_document(request: DocumentQuestionRequest):
    context = get_document_context(request.document_id)

    if context is None:
        raise HTTPException(
            status_code=404,
            detail="Document not found."
        )

    if not request.question.strip():
        raise HTTPException(
            status_code=400,
            detail="Question cannot be empty."
        )

    answer = await generate_answer(context, request.question)

    return {
        "document_id": request.document_id,
        "question": request.question,
        "answer": answer
    }