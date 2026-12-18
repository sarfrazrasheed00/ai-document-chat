from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.api import router
from app.core.config import APP_NAME, APP_VERSION, FRONTEND_URL

app = FastAPI(
    title=APP_NAME,
    description="Document Question Answering API powered by RAG",
    version=APP_VERSION
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_URL],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(router)


@app.get("/")
def root():
    return {
        "message": f"{APP_NAME} is running"
    }


@app.get("/health")
def health():
    return {"status": "healthy"}