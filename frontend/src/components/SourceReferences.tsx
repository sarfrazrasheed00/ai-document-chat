import { BookOpen, FileText } from "lucide-react";
import type { SourceReference } from "../types";

type SourceReferencesProps = {
  sources: SourceReference[];
};

function SourceReferences({ sources }: SourceReferencesProps) {
  return (
    <section className="sources-card">
      <div className="sources-heading">
        <BookOpen size={20} />
        <h3>Source References</h3>

        <span className="source-count">
          {sources.length} sources
        </span>
      </div>

      <p className="sources-description">
        Simulated source references for frontend testing.
      </p>

      <div className="sources-list">
        {sources.map((source) => (
          <div className="source-item" key={source.id}>
            <div className="source-icon">
              <FileText size={20} />
            </div>

            <div className="source-details">
              <h4>{source.reference}</h4>
              <p>{source.content}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SourceReferences;