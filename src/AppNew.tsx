import { useState } from 'react';
import CollapsibleSection from './components/CollapsibleSection';
import IdentificationDisplay from './components/IdentificationDisplay';
import ResumeExecutifDisplay from './components/ResumeExecutifDisplay';
import ArticlesDisplay from './components/ArticlesDisplay';
import AnnexesDisplayNew from './components/AnnexesDisplayNew';
import type { LegalDocumentNew } from './types-new';
import './index.css';

function AppNew() {
  const [jsonInput, setJsonInput] = useState<string>('');
  const [data, setData] = useState<LegalDocumentNew | null>(null);
  const [error, setError] = useState<string>('');

  const handleJsonInput = () => {
    try {
      const parsed: LegalDocumentNew = JSON.parse(jsonInput);
      setData(parsed);
      setError('');
    } catch (e) {
      setError('Invalid JSON: ' + (e as Error).message);
      setData(null);
    }
  };

  return (
    <div className="app-container">
      <div className="header">
        <h1>📋 ANALYSEUR DE DOCUMENTS LÉGAUX</h1>
        <p className="subtitle">Analyse Structurée et Visualisation de Documents Juridiques</p>
      </div>

      <div className="input-section">
        <div className="input-container">
          <label htmlFor="json-input" className="input-label">
            Collez votre document juridique JSON:
          </label>
          <textarea
            id="json-input"
            rows={8}
            placeholder="Collez votre document juridique JSON ici..."
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            className="json-input"
          />
          <button onClick={handleJsonInput} className="visualize-btn">
            🔍 Analyser le Document
          </button>
        </div>
        {error && (
          <div className="error-container">
            <div className="error-icon">⚠️</div>
            <div className="error-message">{error}</div>
          </div>
        )}
      </div>

      {data && (
        <div className="document-container">
          {/* Document Identification */}
          <IdentificationDisplay identification={data.identification} />

          {/* Executive Summary */}
          <ResumeExecutifDisplay resumeExecutif={data.resume_executif} />

          {/* Definitions and Scope */}
          <CollapsibleSection title="📖 DÉFINITIONS ET CHAMP D'APPLICATION">
            <div className="definitions-container">
              {/* Defined Terms */}
              {data.definitions_champ_application.termes_definis && data.definitions_champ_application.termes_definis.length > 0 && (
                <div className="terms-section">
                  <h4>📚 TERMES DÉFINIS</h4>
                  <div className="terms-list">
                    {data.definitions_champ_application.termes_definis.map((terme, index) => (
                      <div key={index} className="term-item">
                        <div className="term-header">
                          <span className="term-name">{terme.terme}</span>
                        </div>
                        <div className="term-content">
                          <p className="term-definition">{terme.definition}</p>
                          {terme.explication && (
                            <p className="term-explanation"><strong>Explication:</strong> {terme.explication}</p>
                          )}
                          {terme.references_article && (
                            <p className="term-references"><strong>Références:</strong> {terme.references_article}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Scope Information */}
              <div className="scope-section">
                <h4>🎯 CHAMP D'APPLICATION</h4>
                <div className="scope-info">
                  <div className="scope-item">
                    <h5>PERSONNES OU ENTITÉS CONCERNÉES</h5>
                    <p>{data.definitions_champ_application.personnes_ou_entites_concernees}</p>
                  </div>
                  <div className="scope-item">
                    <h5>SECTEURS OU SITUATIONS CONCERNÉS</h5>
                    <p>{data.definitions_champ_application.secteurs_ou_situations_concernes}</p>
                  </div>
                </div>
              </div>

              {/* Limits */}
              <div className="limits-section">
                <h4>🚧 LIMITES</h4>
                <div className="limits-grid">
                  <div className="limit-item">
                    <h5>TERRITORIALES</h5>
                    <p>{data.definitions_champ_application.limites.territoriales}</p>
                  </div>
                  <div className="limit-item">
                    <h5>TEMPORELLES</h5>
                    <p>{data.definitions_champ_application.limites.temporelles}</p>
                  </div>
                  <div className="limit-item">
                    <h5>MATÉRIELLES</h5>
                    <p>{data.definitions_champ_application.limites.materielles}</p>
                  </div>
                  {data.definitions_champ_application.limites.exceptions && (
                    <div className="limit-item">
                      <h5>EXCEPTIONS</h5>
                      <p>{data.definitions_champ_application.limites.exceptions}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </CollapsibleSection>

          {/* Articles */}
          <ArticlesDisplay articles={data.articles || []} />

          {/* Annexes */}
          <AnnexesDisplayNew annexes={data.annexes || []} attachements={(data as any).attachements} />

          {/* Registers/Reports/Documents */}
          {data.registres_rapports_documents && data.registres_rapports_documents.length > 0 && (
            <CollapsibleSection title="📋 REGISTRES, RAPPORTS ET DOCUMENTS">
              <div className="registres-container">
                {data.registres_rapports_documents.map((registre, index) => (
                  <div key={index} className="registre-item">
                    <div className="registre-header">
                      <h4>{registre.titre}</h4>
                    </div>
                    <div className="registre-content">
                      <p><strong>Description:</strong> {registre.description}</p>
                      <p><strong>Extrait:</strong> {registre.extrait || 'Aucun extrait'}</p>
                      <p><strong>Responsable de tenue:</strong> {registre.responsable_tenue || 'Non spécifié'}</p>
                      <p><strong>Modalités d'accès:</strong> {registre.modalites_acces || 'Non spécifiées'}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CollapsibleSection>
          )}

          {/* Implementation */}
          <CollapsibleSection title="⚙️ MISE EN APPLICATION">
            <div className="implementation-container">
              <div className="implementation-section">
                <h4>👥 ACTEURS RESPONSABLES</h4>
                <div className="actors-list">
                  {data.mise_en_application.acteurs_responsables.map((acteur, index) => (
                    <div key={index} className="actor-item">
                      {acteur}
                    </div>
                  ))}
                </div>
              </div>
              <div className="implementation-section">
                <h4>📋 PROCÉDURES OU MOYENS</h4>
                <p>{data.mise_en_application.procedures_ou_moyens}</p>
              </div>
              <div className="implementation-section">
                <h4>🔧 OUTILS OU MÉCANISMES</h4>
                <p>{data.mise_en_application.outils_ou_mecanismes}</p>
              </div>
              {data.mise_en_application.delais_implementation && (
                <div className="implementation-section">
                  <h4>⏰ DÉLAIS D'IMPLÉMENTATION</h4>
                  <p>{data.mise_en_application.delais_implementation}</p>
                </div>
              )}
              {data.mise_en_application.ressources_necessaires && (
                <div className="implementation-section">
                  <h4>💰 RESSOURCES NÉCESSAIRES</h4>
                  <p>{data.mise_en_application.ressources_necessaires}</p>
                </div>
              )}
            </div>
          </CollapsibleSection>

          {/* Verifications and Controls */}
          {data.verifications_controles && data.verifications_controles.length > 0 && (
            <CollapsibleSection title="🔍 VÉRIFICATIONS ET CONTRÔLES">
              <div className="verifications-container">
                {data.verifications_controles.map((verification, index) => (
                  <div key={index} className="verification-item">
                    <div className="verification-header">
                      <h4>{verification.type_controle}</h4>
                    </div>
                    <div className="verification-content">
                      <div className="verification-detail">
                        <strong>Modalités:</strong> {verification.modalites}
                      </div>
                      <div className="verification-detail">
                        <strong>Autorités compétentes:</strong> {verification.autorites_competentes}
                      </div>
                      {verification.frequence && (
                        <div className="verification-detail">
                          <strong>Fréquence:</strong> {verification.frequence}
                        </div>
                      )}
                      {verification.sanctions_generales && (
                        <div className="verification-detail">
                          <strong>Sanctions générales:</strong> {verification.sanctions_generales}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CollapsibleSection>
          )}

          {/* Sanctions */}
          <CollapsibleSection title="⚖️ SANCTIONS PÉNALES ET ADMINISTRATIVES">
            <div className="sanctions-container">
              <div className="sanction-section">
                <h4>🔴 SANCTIONS PÉNALES</h4>
                <p>{data.sanctions_penales_administratives.sanctions_penales}</p>
              </div>
              <div className="sanction-section">
                <h4>🟡 SANCTIONS ADMINISTRATIVES</h4>
                <p>{data.sanctions_penales_administratives.sanctions_administratives}</p>
              </div>
              {data.sanctions_penales_administratives.procedures_recours && (
                <div className="sanction-section">
                  <h4>📋 PROCÉDURES DE RECOURS</h4>
                  <p>{data.sanctions_penales_administratives.procedures_recours}</p>
                </div>
              )}
            </div>
          </CollapsibleSection>

          {/* Additional Information */}
          {data.informations_complementaires && (
            <CollapsibleSection title="📋 INFORMATIONS COMPLÉMENTAIRES">
              <div className="additional-info-container">
                {data.informations_complementaires.abrogations_modifications && (
                  <div className="additional-section">
                    <h4>🔄 ABROGATIONS/MODIFICATIONS</h4>
                    <p>{data.informations_complementaires.abrogations_modifications}</p>
                  </div>
                )}
                {data.informations_complementaires.notes_explicatives && (
                  <div className="additional-section">
                    <h4>📝 NOTES EXPLICATIVES</h4>
                    <p>{data.informations_complementaires.notes_explicatives}</p>
                  </div>
                )}
                {data.informations_complementaires.impacts_sociaux_economiques && (
                  <div className="additional-section">
                    <h4>📊 IMPACTS SOCIAUX/ÉCONOMIQUES</h4>
                    <p>{data.informations_complementaires.impacts_sociaux_economiques}</p>
                  </div>
                )}
                {data.informations_complementaires.textes_complementaires && data.informations_complementaires.textes_complementaires.length > 0 && (
                  <div className="additional-section">
                    <h4>📚 TEXTES COMPLÉMENTAIRES</h4>
                    <div className="textes-list">
                      {data.informations_complementaires.textes_complementaires.map((texte, index) => (
                        <div key={index} className="texte-item">
                          {texte}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {data.informations_complementaires.jurisprudence_associee && data.informations_complementaires.jurisprudence_associee.length > 0 && (
                  <div className="additional-section">
                    <h4>⚖️ JURISPRUDENCE ASSOCIÉE</h4>
                    <div className="jurisprudence-list">
                      {data.informations_complementaires.jurisprudence_associee.map((jurisprudence, index) => (
                        <div key={index} className="jurisprudence-item">
                          <div className="jurisprudence-header">
                            <strong>Référence:</strong> {jurisprudence.reference}
                          </div>
                          <div className="jurisprudence-content">
                            <strong>Résumé:</strong> {jurisprudence.resume}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </CollapsibleSection>
          )}

          {/* Metadata */}
          <CollapsibleSection title="📊 MÉTADONNÉES">
            <div className="metadata-container">
              <div className="metadata-grid">
                <div className="metadata-item">
                  <span className="metadata-label">SOURCE DU DOCUMENT:</span>
                  <span className="metadata-value">{data.metadonnees.source_document}</span>
                </div>
                <div className="metadata-item">
                  <span className="metadata-label">LANGUE:</span>
                  <span className="metadata-value">{data.metadonnees.langue}</span>
                </div>
                <div className="metadata-item">
                  <span className="metadata-label">TYPE LÉGAL:</span>
                  <span className="metadata-value">{data.metadonnees.type_legal}</span>
                </div>
              </div>
            </div>
          </CollapsibleSection>
        </div>
      )}
    </div>
  );
}

export default AppNew;
