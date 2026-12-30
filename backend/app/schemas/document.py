from pydantic import BaseModel


class DocumentUploadResponse(BaseModel):
    message: str
    filename: str
    extension: str
    size: int
    content_type: str | None
    document_id: str
    total_documents: int
    total_characters: int

class DocumentQuestionRequest(BaseModel):
    document_id: str
    question: str
    
class DocumentQuestionResponse(BaseModel):
    document_id: str
    question: str
    answer: str        