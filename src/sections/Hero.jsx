import { useRef } from 'react';
import { Github, Linkedin, Instagram, Code, Database, Cloud, Layout, FileText, ExternalLink, X } from 'lucide-react';
import { documents, personalInfo } from '../data/portfolioData';
import PrimaryButton from '../components/PrimaryButton';
import '../styles/components.css';

const Hero = () => {
  const documentsDialog = useRef(null);

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge">FULL STACK DEVELOPER</span>
          </div>
          
          <h1 className="hero-title">
            {personalInfo.tagline}
          </h1>
          
          <p className="hero-description">
            {personalInfo.description}
          </p>
          
          <div className="hero-buttons">
            <PrimaryButton href="#projects" variant="primary">
              Explore My Work
            </PrimaryButton>
            <PrimaryButton href={personalInfo.resume} variant="secondary" icon="download">
              Download Resume
            </PrimaryButton>
          </div>
          
          <div className="hero-social">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Github size={24} />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin size={24} />
            </a>
            <a href={personalInfo.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Instagram size={24} />
            </a>
          </div>
          
          {personalInfo.availability && (
            <div className="hero-availability">
              <span className="hero-availability-dot"></span>
              {personalInfo.availability}
            </div>
          )}
        </div>
        
        <div className="hero-visual">
          <div className="hero-visual-content">
            <button
              id="documents"
              type="button"
              className="btn btn-secondary documents-trigger"
              aria-haspopup="dialog"
              onClick={() => documentsDialog.current?.showModal()}
            >
              <FileText size={18} />
              View Documents
            </button>

            <div className="hero-tech-stack">
              <div className="glass-card" style={{ padding: '1.5rem', animation: 'float 6s ease-in-out infinite' }}>
                <Code size={48} style={{ color: 'var(--accent-violet)', marginBottom: '0.5rem' }} />
                <p style={{ fontSize: '0.875rem', fontWeight: '600' }}>Java</p>
              </div>
              <div className="glass-card" style={{ padding: '1.5rem', animation: 'float 6s ease-in-out infinite 0.5s' }}>
                <Database size={48} style={{ color: 'var(--accent-cyan)', marginBottom: '0.5rem' }} />
                <p style={{ fontSize: '0.875rem', fontWeight: '600' }}>Spring Boot</p>
              </div>
              <div className="glass-card" style={{ padding: '1.5rem', animation: 'float 6s ease-in-out infinite 1s' }}>
                <Layout size={48} style={{ color: 'var(--accent-purple)', marginBottom: '0.5rem' }} />
                <p style={{ fontSize: '0.875rem', fontWeight: '600' }}>React.js</p>
              </div>
              <div className="glass-card" style={{ padding: '1.5rem', animation: 'float 6s ease-in-out infinite 1.5s' }}>
                <Cloud size={48} style={{ color: 'var(--accent-blue)', marginBottom: '0.5rem' }} />
                <p style={{ fontSize: '0.875rem', fontWeight: '600' }}>AWS</p>
              </div>
            </div>
          </div>

          <dialog
            ref={documentsDialog}
            className="documents-dialog"
            aria-labelledby="documents-dialog-title"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                documentsDialog.current?.close();
              }
            }}
          >
            <div className="documents-dialog-header">
              <div>
                <h2 id="documents-dialog-title">View Documents</h2>
                <p>Open a document from Google Drive.</p>
              </div>
              <button
                type="button"
                className="documents-dialog-close"
                aria-label="Close documents"
                onClick={() => documentsDialog.current?.close()}
              >
                <X size={20} />
              </button>
            </div>
            <div className="documents-dialog-list">
              {documents.map((document) => (
                <a
                  key={document.title}
                  href={document.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="document-card"
                >
                  <span className="document-card-icon"><FileText size={22} /></span>
                  <span className="document-card-content">
                    <strong>{document.title}</strong>
                    <span>{document.description}</span>
                  </span>
                  <ExternalLink size={18} />
                </a>
              ))}
            </div>
          </dialog>
        </div>
      </div>
    </section>
  );
};

export default Hero;
