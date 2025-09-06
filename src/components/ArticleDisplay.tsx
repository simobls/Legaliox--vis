import type { Article } from '../types-new';

interface ArticleDisplayProps {
  article: Article;
}

function ArticleDisplay({ article }: ArticleDisplayProps) {
  return (
    <div className="article-container-new">
      <div className="article-header-new">
        <h4 className="article-title-new">
          Article {article.numero}
          {article.titre && `: ${article.titre}`}
        </h4>
      </div>
      
      <div className="article-content-new">
        {/* Article Summary */}
        {article.resume && (
          <div className="article-summary-new">
            <h5>📝 RÉSUMÉ</h5>
            <p>{article.resume}</p>
          </div>
        )}
        
        {/* Full Text */}
        <div className="article-text-new">
          <h5>📄 TEXTE COMPLET</h5>
          <div className="text-content-new">{article.texte_complet}</div>
        </div>
        
        {/* Obligations */}
        {article.obligations && article.obligations.length > 0 && (
          <div className="obligations-section">
            <h5>⚖️ OBLIGATIONS</h5>
            {article.obligations.map((obligation, i) => (
              <div key={i} className="obligation-item">
                <div className="obligation-header">
                  <span className="obligation-destinataires">
                    Destinataires: {obligation.destinataires.join(', ')}
                  </span>
                </div>
                <div className="obligation-content">
                  <p className="obligation-description">{obligation.description}</p>
                  {obligation.sanctions_prevues && (
                    <div className="obligation-sanctions">
                      <strong>Sanctions prévues:</strong> {obligation.sanctions_prevues}
                    </div>
                  )}
                  {obligation.delais && (
                    <div className="obligation-delais">
                      <strong>Délais:</strong> {obligation.delais}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
        
        {/* Prohibitions */}
        {article.interdictions && article.interdictions.length > 0 && (
          <div className="prohibitions-section">
            <h5>🚫 INTERDICTIONS</h5>
            {article.interdictions.map((interdiction, i) => (
              <div key={i} className="prohibition-item">
                <div className="prohibition-header">
                  <span className="prohibition-destinataires">
                    Destinataires: {interdiction.destinataires.join(', ')}
                  </span>
                </div>
                <div className="prohibition-content">
                  <p className="prohibition-description">{interdiction.description}</p>
                  {interdiction.sanctions_prevues && (
                    <div className="prohibition-sanctions">
                      <strong>Sanctions prévues:</strong> {interdiction.sanctions_prevues}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
        
        {/* Rights */}
        {article.droits && article.droits.length > 0 && (
          <div className="rights-section">
            <h5>✅ DROITS</h5>
            {article.droits.map((droit, i) => (
              <div key={i} className="right-item">
                <div className="right-header">
                  <span className="right-beneficiaires">
                    Bénéficiaires: {droit.beneficiaires.join(', ')}
                  </span>
                </div>
                <div className="right-content">
                  <p className="right-description">{droit.description}</p>
                  {droit.conditions && (
                    <div className="right-conditions">
                      <strong>Conditions:</strong> {droit.conditions}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
        
        {/* Procedural Provisions */}
        {article.dispositions_procedurals && (
          <div className="procedural-section">
            <h5>📋 DISPOSITIONS PROCÉDURALES</h5>
            <div className="procedural-content">
              {article.dispositions_procedurals}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ArticleDisplay;
