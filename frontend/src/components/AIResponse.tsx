import { Sparkles, LoaderCircle } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type AIResponseProps = {
  response: string;
  isLoading: boolean;
};

function AIResponse({
  response,
  isLoading,
}: AIResponseProps) {
  return (
    <section className="response-card">
      <div className="response-heading">
        <Sparkles size={20} />
        <h3>AI Response</h3>
      </div>

      {isLoading ? (
        <div className="response-loading">
          <LoaderCircle size={28} className="spinner" />
          <h4>Analyzing your document...</h4>
          <p>Generating an answer to your question.</p>
        </div>
      ) : (
        <div className="response-content">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {response}
          </ReactMarkdown>
        </div>
      )}
    </section>
  );
}

export default AIResponse;