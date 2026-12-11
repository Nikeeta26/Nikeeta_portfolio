import { FileText, ExternalLink } from 'lucide-react';
import { about, documents } from '../data/portfolioData';
import SectionHeading from '../components/SectionHeading';
import '../styles/components.css';

const About = () => {
  return (
    <section id="about">
      <div className="container">
        <SectionHeading title={about.title} subtitle={about.subtitle} />
        
        <div className="about-container">
          <div className="about-image-wrapper">
            <img
              src={about.profileImage}
              alt="Nikeeta - Full Stack Developer"
              className="about-image"
              onError={(e) => {
                e.target.src = 'data:image/svg+xml,' + encodeURIComponent(
                  '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><rect fill="%23111827" width="400" height="400"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%239ca3af" font-size="20">Add your photo here</text></svg>'
                );
              }}
            />
          </div>
          
          <div className="about-content">
            <p className="about-description">{about.description}</p>
            
            <div className="about-highlights">
              {about.highlights.map((highlight, index) => (
                <span key={index} className="badge">
                  {highlight}
                </span>
              ))}
            </div>
          </div>

          <div id="documents" className="documents-section">
            <div className="documents-heading">
              <span className="documents-icon"><FileText size={24} /></span>
              <div>
                <h3>Documents</h3>
                <p>Additional links and shared documents.</p>
              </div>
            </div>

            <div className="documents-grid">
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
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
