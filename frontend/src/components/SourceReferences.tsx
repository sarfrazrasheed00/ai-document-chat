import { BookOpen, FileText } from "lucide-react";

function SourceReferences() {
  const sources = [
    {
      id: 1,
      reference: "Page 2",
      content: "Introduction to Retrieval-Augmented Generation.",
    },
    {
      id: 2,
      reference: "Page 5",
      content: "Embeddings and semantic search in vector stores.",
    },
  ];

  return (
    <section className="sources-card">
      <div className="sources-heading">
        <BookOpen size={20} />
        <h3>Source References</h3>
        <span className="source-count">{sources.length} sources</span>
      </div>

      <p className="sources-description">
        Relevant document sections used to generate this answer.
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