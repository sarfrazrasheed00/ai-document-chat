import { FileText, CheckCircle, Trash2 } from "lucide-react";

function DocumentInfo() {
  return (
    <section className="document-card">
      <h3>Uploaded Document</h3>

      <div className="document-details">
        <div className="document-icon">
          <FileText size={26} />
        </div>

        <div className="document-meta">
          <h4>sample-document.pdf</h4>
          <p>2.4 MB</p>

          <span className="document-status">
            <CheckCircle size={14} />
            Ready to chat
          </span>
        </div>

        <button
          type="button"
          className="remove-button"
          title="Remove document"
          aria-label="Remove document"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </section>
  );
}

export default DocumentInfo;