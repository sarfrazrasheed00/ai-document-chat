from pathlib import Path

from fastapi import UploadFile, HTTPException

from langchain_core.documents import Document

from io import BytesIO
from pypdf import PdfReader
from docx import Document as DocxDocument
from starlette.concurrency import run_in_threadpool

from pptx import Presentation

import re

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


async def extract_pptx(file: UploadFile) -> list[Document]:

    await file.seek(0)
    content = await file.read()

    def parse_pptx():
        presentation = Presentation(BytesIO(content))
        documents = []

        for index, slide in enumerate(presentation.slides):

            slide_text = []

            for shape in slide.shapes:

                if shape.has_text_frame:
                    text = shape.text.strip()

                    if text:
                        slide_text.append(text)

            text = "\n".join(slide_text)

            if not text:
                continue

            document = Document(
                page_content=text,
                metadata={
                    "source": file.filename,
                    "slide": index + 1,
                    "total_slides": len(presentation.slides),
                    "file_type": "pptx"
                }
            )

            documents.append(document)

        return documents

    return await run_in_threadpool(parse_pptx)

async def extract_txt(file: UploadFile) -> list[Document]:

    await file.seek(0)
    content = await file.read()

    try:
        text = content.decode("utf-8-sig")
    except UnicodeDecodeError:
        raise HTTPException(
            status_code=400,
            detail="Please upload a UTF-8 encoded text file."
        )

    documents = []

    for index, line in enumerate(text.splitlines()):

        line = line.strip()

        if not line:
            continue

        document = Document(
            page_content=line,
            metadata={
                "source": file.filename,
                "line": index + 1,
                "file_type": "txt"
            }
        )

        documents.append(document)

    return documents

async def extract_md(file: UploadFile) -> list[Document]:

    await file.seek(0)
    content = await file.read()

    try:
        text = content.decode("utf-8-sig")
    except UnicodeDecodeError:
        raise HTTPException(
            status_code=400,
            detail="Please upload a UTF-8 encoded Markdown file."
        )

    documents = []
    current_heading = "Introduction"

    for index, line in enumerate(text.splitlines()):

        line = line.strip()

        if not line:
            continue

        heading_match = re.match(r"^#{1,6}\s+(.+)$", line)

        if heading_match:
            current_heading = heading_match.group(1).strip()

        document = Document(
            page_content=line,
            metadata={
                "source": file.filename,
                "heading": current_heading,
                "line": index + 1,
                "file_type": "md"
            }
        )

        documents.append(document)

    return documents