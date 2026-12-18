import { Sparkles } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function AIResponse() {
  const response = `
## Document Summary

The document explains **Retrieval-Augmented Generation (RAG)**.

### Key Concepts

- Document processing
- Text chunking
- Embedding generation
- Semantic search
- Context-based answer generation

RAG helps AI generate more accurate answers using relevant document content.
`;

  return (
    <section className="response-card">
      <div className="response-heading">
        <Sparkles size={20} />
        <h3>AI Response</h3>
      </div>

      <div className="response-content">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {response}
        </ReactMarkdown>
      </div>
    </section>
  );
}

export default AIResponse;