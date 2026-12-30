import { FileText, CheckCircle, Trash2 } from "lucide-react";
import type { DocumentUploadResponse } from "../types";

type DocumentInfoProps = {
  document: DocumentUploadResponse;
  onRemove: () => void;
};

function DocumentInfo({ document, onRemove }: DocumentInfoProps) {
  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) {
      return `${bytes} B`;
    }

    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(2)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const extension = document.extension.replace(".", "").toUpperCase();

  return (
    <section className="document-card">
      <h3>Uploaded Document</h3>

      <div className="document-details">
        <div className="document-icon">
          <FileText size={26} />
        </div>

        <div className="document-meta">
          <h4>{document.filename}</h4>

          <p>
            {formatFileSize(document.size)} · {extension}
          </p>

          <p>
            {document.total_documents}
            {extension === "PDF" ? " Pages" : " Extracted Sections"}
            {" · "}
            {document.total_characters.toLocaleString()} Characters
          </p>

          <span className="document-status">
            <CheckCircle size={14} />
            Document processed successfully
          </span>
        </div>

        <button
          type="button"
          className="remove-button"
          title="Remove document"
          aria-label="Remove document"
          onClick={onRemove}
        >
          <Trash2 size={18} />
        </button>
      </div>
    </section>
  );
}

export default DocumentInfo;