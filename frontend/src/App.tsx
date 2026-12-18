import type { SourceReference } from "./types";
import Header from "./components/Header";
import DocumentUpload from "./components/DocumentUpload";
import DocumentInfo from "./components/DocumentInfo";
import QuestionForm from "./components/QuestionForm";
import AIResponse from "./components/AIResponse";
import SourceReferences from "./components/SourceReferences";
import Footer from "./components/Footer";
import { useState } from "react";
import "./App.css";

function App() {

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string>("");

  const [question, setQuestion] = useState<string>("");

  const [response, setResponse] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [sources, setSources] = useState<SourceReference[]>([]);

  const [questionError, setQuestionError] = useState<string>("");

  const handleFileSelect = (file: File) => {
    if (isLoading) return;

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

    setSelectedFile(file);
    setError("");
    setQuestion("");
    setResponse("");
    setSources([]);
    setQuestionError("");
  };

  const handleRemoveFile = () => {
    
    if (isLoading) return;

    setSelectedFile(null);
    setError("");
    setQuestion("");
    setResponse("");
    setQuestionError("");
    setSources([]);
  };

  const handleAskQuestion = async () => {
    if (!selectedFile || !question.trim() || isLoading) {
      return;
    }

    setIsLoading(true);
    setQuestionError("");
    setResponse("");

    setSources([]);

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const mockResponse = `
  ## Document Analysis

  **Document:** ${selectedFile.name}

  **Your Question:** ${question.trim()}

  This is a simulated AI response.

  ### Processing Steps

  - Extract document content
  - Retrieve relevant text chunks
  - Generate a context-based answer

  Actual document analysis will be available after backend integration.
  `;

      setResponse(mockResponse);

      const extension = selectedFile.name.split(".").pop()?.toLowerCase();

      const referenceLabels: Record<string, string[]> = {
        pdf: ["Page 2", "Page 5"],
        docx: ["Paragraph 3", "Paragraph 8"],
        pptx: ["Slide 2", "Slide 4"],
        txt: ["Lines 1–10", "Lines 15–25"],
        md: ["Section 1", "Section 2"],
      };

      const references = referenceLabels[extension ?? ""] ?? [
        "Section 1",
        "Section 2",
      ];

      const mockSources: SourceReference[] = [
        {
          id: 1,
          reference: references[0],
          content: "Sample retrieved text from the document.",
        },
        {
          id: 2,
          reference: references[1],
          content: "Sample additional context related to the question.",
        },
      ];

      setSources(mockSources);
    }    
    catch (error) {
      console.error("Question submission failed:", error);

      setQuestionError(
        "Unable to generate an answer. Please try again."
      );
    }     
    finally {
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

        <DocumentUpload onFileSelect={handleFileSelect} error={error} />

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
            disabled={!selectedFile || isLoading}            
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
        {!isLoading && sources.length > 0 && (
          <SourceReferences sources={sources} />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;