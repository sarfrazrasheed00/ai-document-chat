import { MessageSquare, Send } from "lucide-react";
import type { FormEvent } from "react";

type QuestionFormProps = {
  question: string;
  onQuestionChange: (value: string) => void;
  onSubmit: () => void;
  disabled: boolean;
};

function QuestionForm({
  question,
  onQuestionChange,
  onSubmit,
  disabled,
}: QuestionFormProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (disabled || !question.trim()) {
      return;
    }

    onSubmit();
  };

  return (
    <section className="question-card">
      <div className="question-heading">
        <MessageSquare size={20} />
        <h3>Ask a Question</h3>
      </div>

      <p className="question-description">
        Ask anything related to your uploaded document.
      </p>

      <form className="question-form" onSubmit={handleSubmit}>
        <textarea
          placeholder={
            disabled
              ? "Please upload a document first."
              : "What would you like to know about this document?"
          }
          rows={4}
          aria-label="Your question"
          value={question}
          onChange={(event) => onQuestionChange(event.target.value)}
          disabled={disabled}
        />

        <button
          type="submit"
          className="ask-button"
          disabled={disabled || !question.trim()}
        >
          <Send size={18} />
          Ask AI
        </button>
      </form>
    </section>
  );
}

export default QuestionForm;