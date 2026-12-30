import Header from "./components/Header";
import DocumentUpload from "./components/DocumentUpload";
import DocumentInfo from "./components/DocumentInfo";
import QuestionForm from "./components/QuestionForm";
import AIResponse from "./components/AIResponse";
import Footer from "./components/Footer";
import type { DocumentUploadResponse } from "./types";
import { uploadDocument, askDocument } from "./services/api";

import { useState } from "react";


import "./App.css";

function App() {

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string>("");

  const [question, setQuestion] = useState<string>("");

  const [response, setResponse] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);


  const [questionError, setQuestionError] = useState<string>("");

  const [uploadedDocument, setUploadedDocument] =
  useState<DocumentUploadResponse | null>(null);

  const [isUploading, setIsUploading] = useState<boolean>(false);

  const handleFileSelect = async (file: File) => {
    if (isLoading || isUploading) return;

    const allowedExtensions = ["pdf", "docx", "pptx", "txt", "md"];
    const extension = file.name.split(".").pop()?.toLowerCase();
    const maxFileSize = 20 * 1024 * 1024;

    if (!extension || !allowedExtensions.includes(extension)) {
      setError("Please select a valid PDF, DOCX, PPTX, TXT or MD file.");
      return;
    }

    if (file.size === 0) {
      setError("The selected document is empty.");
      return;
    }

    if (file.size > maxFileSize) {
      setError("Document size must not exceed 20 MB.");
      return;
    }

    setIsUploading(true);
    setSelectedFile(null);
    setUploadedDocument(null);
    setError("");
    setQuestion("");
    setResponse("");
    setQuestionError("");

    try {
      const result = await uploadDocument(file);

      setSelectedFile(file);
      setUploadedDocument(result);

    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to upload document."
      );

    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveFile = () => {
    
    if (isLoading || isUploading) return;

    setSelectedFile(null);
    setUploadedDocument(null);
    setError("");
    setQuestion("");
    setResponse("");
    setQuestionError("");
  };

  const handleAskQuestion = async () => {
  if (!uploadedDocument || !question.trim() || isLoading || isUploading) {
    return;
  }

  setIsLoading(true);
  setQuestionError("");
  setResponse("");

  try {
    const result = await askDocument({
      document_id: uploadedDocument.document_id,
      question: question.trim()
    });

    setResponse(result.answer);

  } catch (error) {
    setQuestionError(
      error instanceof Error
        ? error.message
        : "Unable to generate an answer."
    );

  } finally {
    setIsLoading(false);
  }
};

  return (
    <div className="app">
      <Header />

      <main className="main-container">
        <section className="page-intro">
          <h2>Chat with your documents</h2>
          <p>
            Upload a document and get intelligent answers
            based on its content.
          </p>
        </section>

        <DocumentUpload
          onFileSelect={handleFileSelect}
          error={error}
          isUploading={isUploading}
          disabled={isLoading || isUploading}
        />

          {selectedFile && (
            <DocumentInfo
              file={selectedFile}
              onRemove={handleRemoveFile}
            />
          )}
        <QuestionForm
            question={question}
            onQuestionChange={setQuestion}
            onSubmit={handleAskQuestion}
            disabled={!uploadedDocument || isLoading || isUploading}            
          />
          {questionError && (
            <div className="question-error" role="alert">
              {questionError}
            </div>
          )}
        {(response || isLoading) && (
          <AIResponse
            response={response}
            isLoading={isLoading}
          />
        )}        
      </main>

      <Footer />
    </div>
  );
}

export default App;