import { CloudUpload, FileText } from "lucide-react";

function DocumentUpload() {
  return (
    <section className="upload-card">
      <h3>Upload Document</h3>
      <p className="upload-description">
        Upload a document to start asking questions.
      </p>

      <div className="drop-zone">
        <div className="upload-icon">
          <CloudUpload size={32} />
        </div>

        <h4>Drag and drop your document here</h4>
        <p>or click the button below to browse files</p>

        <button type="button" className="browse-button">
          <FileText size={18} />
          Browse Files
        </button>

        <span className="file-hint">
          Supported formats: PDF, DOCX
        </span>
      </div>
    </section>
  );
}

export default DocumentUpload;