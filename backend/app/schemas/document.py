from pydantic import BaseModel


class DocumentUploadResponse(BaseModel):
    message: str
    filename: str
    extension: str
    size: int
    content_type: str | None