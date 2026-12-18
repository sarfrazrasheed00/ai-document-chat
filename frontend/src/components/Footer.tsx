import { GitFork } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>
          AI Document Chat — Built with React, FastAPI & LangChain.
        </p>

        <a
          href="https://github.com/sarfrazrasheed00/ai-document-chat"
          target="_blank"
          rel="noopener noreferrer"
        >
          <GitFork size={18} />
          GitHub
        </a>
      </div>
    </footer>
  );
}

export default Footer;