import Header from "./components/Header";
import DocumentUpload from "./components/DocumentUpload";
import DocumentInfo from "./components/DocumentInfo";
import QuestionForm from "./components/QuestionForm";
import AIResponse from "./components/AIResponse";
import SourceReferences from "./components/SourceReferences";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />

      <main className="main-container">
        <section className="page-intro">
          <h2>Chat with your documents</h2>
          <p>
            Upload a PDF or Word document and get
            intelligent answers based on its content.
          </p>
        </section>

        <DocumentUpload />
        <DocumentInfo />
        <QuestionForm />
        <AIResponse />
        <SourceReferences />
      </main>

      <Footer />
    </div>
  );
}

export default App;