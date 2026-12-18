import { MessageSquare, Send } from "lucide-react";

function QuestionForm() {
  return (
    <section className="question-card">
      <div className="question-heading">
        <MessageSquare size={20} />
        <h3>Ask a Question</h3>
      </div>

      <p className="question-description">
        Ask anything related to your uploaded document.
      </p>

      <form className="question-form">
        <textarea
          placeholder="What would you like to know about this document?"
          rows={4}
          aria-label="Your question"
        />

        <button type="button" className="ask-button">
          <Send size={18} />
          Ask AI
        </button>
      </form>
    </section>
  );
}

export default QuestionForm;