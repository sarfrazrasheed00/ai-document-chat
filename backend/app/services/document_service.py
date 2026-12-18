from pathlib import Path

from fastapi import UploadFile, HTTPException

from langchain_core.documents import Document

from io import BytesIO
from pypdf import PdfReader
from docx import Document as DocxDocument
from starlette.concurrency import run_in_threadpool

from app.core.config import (
    ALLOWED_EXTENSIONS,
    MAX_FILE_SIZE,
    MAX_FILE_SIZE_MB
)


async def validate_document(file: UploadFile):

    filename = file.filename or ""
    extension = Path(filename).suffix.lower()

    if extension not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail="Unsupported document format."
        )

    content = await file.read(MAX_FILE_SIZE + 1)
    file_size = len(content)

    if file_size == 0:
        raise HTTPException(
            status_code=400,
            detail="The uploaded document is empty."
        )

    if file_size > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail=f"Document size must not exceed {MAX_FILE_SIZE_MB} MB."
        )

    await file.seek(0)

    return {
        "filename": filename,
        "extension": extension,
        "size": file_size,
        "content_type": file.content_type
    }

async def extract_pdf(file: UploadFile) -> list[Document]:

    await file.seek(0)
    content = await file.read()

    def parse_pdf():
        reader = PdfReader(BytesIO(content))
        documents = []

        for index, page in enumerate(reader.pages):

            text = page.extract_text() or ""

            document = Document(
                page_content=text,
                metadata={
                    "source": file.filename,
                    "page": index,
                    "total_pages": len(reader.pages),
                    "file_type": "pdf"
                }
            )

            documents.append(document)

        return documents

    return await run_in_threadpool(parse_pdf)

async def extract_docx(file: UploadFile) -> list[Document]:

    await file.seek(0)
    content = await file.read()

    def parse_docx():
        reader = DocxDocument(BytesIO(content))
        documents = []

        for index, paragraph in enumerate(reader.paragraphs):

            text = paragraph.text.strip()

            if not text:
                continue

            document = Document(
                page_content=text,
                metadata={
                    "source": file.filename,
                    "paragraph": index + 1,
                    "file_type": "docx"
                }
            )

            documents.append(document)

        return documents

    return await run_in_threadpool(parse_docx)