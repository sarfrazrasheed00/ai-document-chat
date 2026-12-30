import { CloudUpload, FileText } from "lucide-react";
import { useRef, useState } from "react";
import type { DragEvent } from "react";

type DocumentUploadProps = {
  onFileSelect: (file: File) => void;
  error: string;
  isUploading: boolean;
  disabled: boolean;
};

function DocumentUpload({
  onFileSelect,
  error,
  isUploading,
  disabled,
}: DocumentUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

    const [isDragging, setIsDragging] = useState(false);

    const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(true);
    };

    const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    if (
        event.relatedTarget instanceof Node &&
        event.currentTarget.contains(event.relatedTarget)
    ) {
        return;
    }

    setIsDragging(false);
    };

    const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);

    if (disabled) return;

    const file = event.dataTransfer.files[0];

    if (file) {
        onFileSelect(file);
    }
    };

  return (
    <section className="upload-card">
      <h3>Upload Document</h3>

      <p className="upload-description">
        Upload a document to start asking questions.
      </p>

      <div
        className={`drop-zone ${isDragging ? "dragging" : ""}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        >
        <div className="upload-icon">
          <CloudUpload size={32} />
        </div>

        <h4>
        {isDragging
            ? "Drop your document here"
            : "Drag and drop your document here"}
        </h4>
        <p>or click the button below to browse files</p>

        <input
          ref={fileInputRef}
          disabled={disabled}
          type="file"
          accept=".pdf,.docx,.pptx,.txt,.md"
          hidden
          onChange={(event) => {
            const file = event.target.files?.[0];

            if (file) {
              onFileSelect(file);
            }

            event.target.value = "";
          }}
        />

        <button
          type="button"
          className="browse-button"
          disabled={disabled}
          onClick={() => fileInputRef.current?.click()}
        >
          <FileText size={18} />
          {isUploading ? "Uploading Document..." : "Browse Files"}
        </button>

        <span className="file-hint">
            Supported formats: PDF, DOCX, PPTX, TXT, MD
            · Maximum size: 20 MB
        </span>
      </div>

      {error && <p className="upload-error">{error}</p>}
    </section>
  );
}

export default DocumentUpload;