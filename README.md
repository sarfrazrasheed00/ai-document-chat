# AI Document Chat

A full-stack Generative AI application that allows users to upload
documents and ask questions based on their content.

The application uses context-based question answering to generate
relevant responses using LangChain and the Groq API.

## Features

- PDF, DOCX, PPTX, TXT and Markdown support
- Drag-and-drop document upload
- File format and size validation
- Document text extraction
- In-memory document context storage
- Unique document identification
- AI-powered question answering
- Document summarization
- Document metadata display
- Markdown response rendering
- Loading states and error handling
- Responsive user interface

## Tech Stack

### Frontend

- React
- TypeScript
- Vite
- CSS
- Lucide React
- React Markdown
- Remark GFM

### Backend

- Python
- FastAPI
- Pydantic
- LangChain
- Groq API
- GPT-OSS-20B
- Python-dotenv
- Uvicorn

## Application Architecture

```text
React Frontend
      ↓
FastAPI Backend
      ↓
Document Validation
      ↓
Text Extraction
      ↓
Context Preparation
      ↓
In-Memory Document Storage
      ↓
LangChain + Groq LLM
      ↓
AI-Generated Answer
      ↓
React Frontend
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/documents/upload | Upload and process a document |
| POST | /api/documents/ask | Ask a question about an uploaded document |

## Getting Started

### Clone Repository

```bash
git clone https://github.com/sarfrazrasheed00/ai-document-chat.git
cd ai-document-chat
```

### Backend Setup

```powershell
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
```

Create a `.env` file using `.env.example` as a reference.

```env
APP_NAME=AI Document Chat API
APP_VERSION=1.0.0
FRONTEND_URL=http://localhost:5173
GROQ_API_KEY=your_groq_api_key
LLM_MODEL=openai/gpt-oss-20b
MAX_FILE_SIZE_MB=20
```

Start the backend:

```bash
uvicorn app.main:app --reload
```

API Documentation: http://127.0.0.1:8000/docs

### Frontend Setup

Open a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: http://localhost:5173

## Author

Sarfraz Rasheed

GitHub: https://github.com/sarfrazrasheed00