import type { ResumeExecutif } from '../types-new';
import CollapsibleSection from './CollapsibleSection';

interface ResumeExecutifDisplayProps {
  resumeExecutif: ResumeExecutif;
}

function ResumeExecutifDisplay({ resumeExecutif }: ResumeExecutifDisplayProps) {
  return (
    <CollapsibleSection title="📊 RÉSUMÉ EXÉCUTIF">
      <div className="resume-executif-container">
        {/* Main Object */}
        <div className="main-object-section">
          <h4>🎯 OBJET PRINCIPAL</h4>
          <div className="main-object-content">
            {resumeExecutif.objet_principal}
          </div>
        </div>

        {/* Historical Context */}
        <div className="context-section">
          <h4>📚 CONTEXTE HISTORIQUE</h4>
          <div className="context-content">
            {resumeExecutif.contexte_historique}
          </div>
        </div>

        {/* Objectives */}
        <div className="objectives-section">
          <h4>🎯 OBJECTIFS</h4>
          <div className="objectives-list">
            {resumeExecutif.objectifs.map((objectif, index) => (
              <div key={index} className="objective-item">
                <span className="objective-number">{index + 1}.</span>
                <span className="objective-text">{objectif}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Expected Impact */}
        <div className="impact-section">
          <h4>📈 IMPACT ATTENDU</h4>
          <div className="impact-grid">
            {resumeExecutif.impact_attendu.economique && (
              <div className="impact-item">
                <h5>💰 ÉCONOMIQUE</h5>
                <p>{resumeExecutif.impact_attendu.economique}</p>
              </div>
            )}
            {resumeExecutif.impact_attendu.social && (
              <div className="impact-item">
                <h5>👥 SOCIAL</h5>
                <p>{resumeExecutif.impact_attendu.social}</p>
              </div>
            )}
            {resumeExecutif.impact_attendu.environnemental && (
              <div className="impact-item">
                <h5>🌱 ENVIRONNEMENTAL</h5>
                <p>{resumeExecutif.impact_attendu.environnemental}</p>
              </div>
            )}
            {resumeExecutif.impact_attendu.autre && (
              <div className="impact-item">
                <h5>📋 AUTRE</h5>
                <p>{resumeExecutif.impact_attendu.autre}</p>
              </div>
            )}
          </div>
        </div>

        {/* Article Summaries */}
        <div className="article-summaries-section">
          <h4>📄 RÉSUMÉS DES ARTICLES</h4>
          <div className="article-summaries-list">
            {resumeExecutif.resume_articles.map((article, index) => (
              <div key={index} className="article-summary-item">
                <div className="article-summary-header">
                  <span className="article-number">Article {article.article_numero}</span>
                </div>
                <div className="article-summary-content">
                  {article.resume}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </CollapsibleSection>
  );
}

export default ResumeExecutifDisplay;
