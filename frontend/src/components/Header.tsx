import { FileText } from "lucide-react";

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="brand">
          <div className="brand-icon">
            <FileText size={24} />
          </div>

          <div>
            <h1>AI Document Chat</h1>
            <p>Intelligent document question answering</p>
          </div>
        </div>

        <span className="header-tag">Powered by RAG</span>
      </div>
    </header>
  );
}

export default Header;