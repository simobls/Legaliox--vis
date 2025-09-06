import type { Identification } from '../types-new';
import CollapsibleSection from './CollapsibleSection';

interface IdentificationDisplayProps {
  identification: Identification;
}

function IdentificationDisplay({ identification }: IdentificationDisplayProps) {
  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('fr-FR');
    } catch {
      return dateString;
    }
  };

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      'Loi': '#2c2c2c',
      'Décret': '#2c2c2c',
      'Arrêté': '#2c2c2c',
      'Décision': '#2c2c2c',
      'Avis': '#2c2c2c',
      'Circulaire': '#2c2c2c',
      'Dahir': '#2c2c2c',
      'Décret-loi': '#2c2c2c',
      'Arrêté ministériel': '#2c2c2c',
      'Arrêté préfectoral': '#2c2c2c',
      'Convention internationale ratifiée': '#2c2c2c',
      'Autre': '#2c2c2c'
    };
    return colors[type] || '#2c2c2c';
  };

  return (
    <CollapsibleSection title="📋 IDENTIFICATION DU DOCUMENT" defaultOpen={true}>
      <div className="identification-container">
        {/* Document Header */}
        <div className="document-header-section">
          <div className="document-title-section">
            <h3 className="document-title">{identification.titre_officiel}</h3>
            {identification.titre_courant && (
              <p className="document-subtitle">{identification.titre_courant}</p>
            )}
            <div className="document-meta-info">
              <span 
                className="document-type-badge"
                style={{ backgroundColor: getTypeColor(identification.type_texte) }}
              >
                {identification.type_texte}
              </span>
              {identification.numero && (
                <span className="document-number">N° {identification.numero}</span>
              )}
            </div>
          </div>
        </div>

        {/* Basic Information Grid */}
        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">AUTORITÉ ÉMETTRICE:</span>
            <span className="info-value">{identification.autorite_emetteuse}</span>
          </div>
          <div className="info-item">
            <span className="info-label">DOMAINE:</span>
            <span className="info-value">{identification.domaine}</span>
          </div>
          <div className="info-item">
            <span className="info-label">THÈME:</span>
            <span className="info-value">{identification.theme}</span>
          </div>
          {identification.sous_theme_1 && (
            <div className="info-item">
              <span className="info-label">SOUS-THÈME 1:</span>
              <span className="info-value">{identification.sous_theme_1}</span>
            </div>
          )}
          {identification.sous_theme_2 && (
            <div className="info-item">
              <span className="info-label">SOUS-THÈME 2:</span>
              <span className="info-value">{identification.sous_theme_2}</span>
            </div>
          )}
          {identification.sous_theme_3 && (
            <div className="info-item">
              <span className="info-label">SOUS-THÈME 3:</span>
              <span className="info-value">{identification.sous_theme_3}</span>
            </div>
          )}
        </div>

        {/* Dates Section */}
        <div className="dates-section">
          <h4>📅 DATES IMPORTANTES</h4>
          <div className="dates-grid">
            <div className="date-item">
              <span className="date-label">DATE DE SIGNATURE:</span>
              <span className="date-value">{formatDate(identification.date_signature)}</span>
            </div>
            {identification.lieu_signature && (
              <div className="date-item">
                <span className="date-label">LIEU DE SIGNATURE:</span>
                <span className="date-value">{identification.lieu_signature}</span>
              </div>
            )}
            {identification.date_publication && (
              <div className="date-item">
                <span className="date-label">DATE DE PUBLICATION:</span>
                <span className="date-value">{formatDate(identification.date_publication)}</span>
              </div>
            )}
            {identification.date_entree_en_vigueur && (
              <div className="date-item">
                <span className="date-label">DATE D'ENTRÉE EN VIGUEUR:</span>
                <span className="date-value">{formatDate(identification.date_entree_en_vigueur)}</span>
              </div>
            )}
            {identification.date_abrogation && (
              <div className="date-item">
                <span className="date-label">DATE D'ABROGATION:</span>
                <span className="date-value">{formatDate(identification.date_abrogation)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Publication Information */}
        {(identification.bulletin_officiel_numero || identification.bulletin_officiel_page) && (
          <div className="publication-section">
            <h4>📰 INFORMATIONS DE PUBLICATION</h4>
            <div className="publication-info">
              {identification.bulletin_officiel_numero && (
                <p><strong>Bulletin Officiel N°:</strong> {identification.bulletin_officiel_numero}</p>
              )}
              {identification.bulletin_officiel_page && (
                <p><strong>Page:</strong> {identification.bulletin_officiel_page}</p>
              )}
            </div>
          </div>
        )}

        {/* Signatories */}
        <div className="signatories-section">
          <h4>✍️ SIGNATAIRES</h4>
          <div className="signatories-list">
            {identification.signataire.map((signataire, index) => (
              <div key={index} className="signatory-item">
                {signataire}
              </div>
            ))}
          </div>
        </div>

        {/* Legislative References */}
        {identification.references_legislatives && identification.references_legislatives.length > 0 && (
          <div className="references-section">
            <h4>📚 RÉFÉRENCES LÉGISLATIVES</h4>
            <div className="references-list">
              {identification.references_legislatives.map((ref, index) => (
                <div key={index} className="reference-item">
                  <div className="reference-header">
                    <span className="reference-type">{ref.type_reference}</span>
                    <span className="reference-text">{ref.reference}</span>
                  </div>
                  {ref.description && (
                    <p className="reference-description">{ref.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Preamble */}
        {identification.preambule && (
          <div className="preamble-section">
            <h4>📜 PRÉAMBULE</h4>
            <div className="preamble-content">
              {identification.preambule}
            </div>
          </div>
        )}

        {/* Transitional Provisions */}
        {identification.dispositions_transitoires && (
          <div className="transitional-section">
            <h4>🔄 DISPOSITIONS TRANSITOIRES</h4>
            <div className="transitional-content">
              {identification.dispositions_transitoires}
            </div>
          </div>
        )}

        {/* Keywords */}
        {identification.mots_cles && identification.mots_cles.length > 0 && (
          <div className="keywords-section">
            <h4>🏷️ MOTS-CLÉS</h4>
            <div className="keywords-list">
              {identification.mots_cles.map((mot, index) => (
                <span key={index} className="keyword-tag">
                  {mot}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </CollapsibleSection>
  );
}

export default IdentificationDisplay;
