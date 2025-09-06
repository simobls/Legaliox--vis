import { useState } from 'react';
import CollapsibleSection from './components/CollapsibleSection';
import ArrayDisplay from './components/ArrayDisplay';
import StructureDisplay from './components/StructureDisplay';
import AnnexeDisplay from './components/AnnexeDisplay';
import AttachmentDisplay from './components/AttachmentDisplay';
import AppNew from './AppNew';
import type { LegalDocument, LegalConnection } from './types';
import './index.css';

function App() {
  const [currentView, setCurrentView] = useState<'original' | 'new'>('original');

  return (
    <div className="app-container">
      <div className="header">
        <h1>📋 LEGAL DOCUMENT VISUALIZER</h1>
        <p className="subtitle">Professional Legal Document Analysis & Visualization</p>
        
        {/* Navigation */}
        <div className="navigation-tabs">
          <button 
            className={`nav-tab ${currentView === 'original' ? 'active' : ''}`}
            onClick={() => setCurrentView('original')}
          >
            📄 Text Schema
          </button>
          <button 
            className={`nav-tab ${currentView === 'new' ? 'active' : ''}`}
            onClick={() => setCurrentView('new')}
          >
            📊 Resume Schema
          </button>
        </div>
      </div>

      {currentView === 'original' ? <OriginalApp /> : <AppNew />}
    </div>
  );
}

// Original App Component
function OriginalApp() {
  const [jsonInput, setJsonInput] = useState<string>('');
  const [data, setData] = useState<LegalDocument | null>(null);
  const [error, setError] = useState<string>('');

  const handleJsonInput = () => {
    try {
      const parsed: LegalDocument = JSON.parse(jsonInput);
      setData(parsed);
      setError('');
    } catch (e) {
      setError('Invalid JSON: ' + (e as Error).message);
      setData(null);
    }
  };

  const formatDate = (dateString: string) => {
    try {
      const [day, month, year] = dateString.split('-');
      return `${day}/${month}/${year}`;
    } catch {
      return dateString;
    }
  };

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      'Loi': '#2c2c2c',
      'Décret': '#2c2c2c',
      'Arrêté': '#2c2c2c',
      'Circulaire': '#2c2c2c',
      'Avis': '#2c2c2c',
      'Décision': '#2c2c2c',
      'Convention': '#2c2c2c',
      'Accord': '#2c2c2c',
      'Dahir': '#2c2c2c',
      'Autre': '#2c2c2c'
    };
    return colors[type] || '#2c2c2c';
  };

  return (
    <>
      <div className="input-section">
        <div className="input-container">
          <label htmlFor="json-input" className="input-label">
            Paste your legal document JSON:
          </label>
          <textarea
            id="json-input"
            rows={8}
            placeholder="Paste your legal document JSON here..."
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            className="json-input"
          />
          <button onClick={handleJsonInput} className="visualize-btn">
            🔍 Visualize Document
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
          {/* Document Header */}
          <div className="document-header">
            <div className="document-title">
              <h2>{data.intitule_de_loi || 'Legal Document'}</h2>
              <div className="document-meta">
                <span 
                  className="document-type"
                  style={{ backgroundColor: getTypeColor(data.type) }}
                >
                  {data.type}
                </span>
                <span className="document-version">
                  {data.version === 'francais' ? '🇫🇷 Français' : '🇲🇦 العربية'}
                </span>
              </div>
            </div>
            <div className="document-dates">
              <div className="date-item">
                <span className="date-label">Publication:</span>
                <span className="date-value">{formatDate(data.date_publication)}</span>
              </div>
              <div className="date-item">
                <span className="date-label">Effective:</span>
                <span className="date-value">{formatDate(data.date_mise_en_vigueur)}</span>
              </div>
            </div>
          </div>

          {/* Document Details */}
          <CollapsibleSection title="📄 Document Information" defaultOpen={true}>
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">Document ID:</span>
                <span className="info-value">{data._id || 'N/A'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">BO Number:</span>
                <span className="info-value">{data.numero_BO}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Text Number:</span>
                <span className="info-value">{data.text_number || 'N/A'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Country:</span>
                <span className="info-value">🇲🇦 {data.paye}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Domain:</span>
                <span className="info-value">{data.domaine}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Theme:</span>
                <span className="info-value">{data.theme}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Sub-theme 1:</span>
                <span className="info-value">{data.sous_theme_1}</span>
              </div>
              {data.sous_theme_2 && (
                <div className="info-item">
                  <span className="info-label">Sub-theme 2:</span>
                  <span className="info-value">{data.sous_theme_2}</span>
                </div>
              )}
              {data.sous_theme_3 && (
                <div className="info-item">
                  <span className="info-label">Sub-theme 3:</span>
                  <span className="info-value">{data.sous_theme_3}</span>
                </div>
              )}
            </div>
          </CollapsibleSection>

          {/* Preamble */}
          {data.preamble && (
            <CollapsibleSection title="📜 Preamble">
              <div className="preamble-content">
                <div className="preamble-section">
                  <h4>Beginning:</h4>
                  <p>{data.preamble.debut}</p>
                </div>
                <div className="preamble-section">
                  <h4>End:</h4>
                  <p>{data.preamble.fin}</p>
                </div>
              </div>
            </CollapsibleSection>
          )}

          {/* Legal Connections */}
          <ArrayDisplay
            items={data.liaison_juridique}
            title="🔗 Legal Connections"
            renderItem={(item: LegalConnection, index: number) => (
              <div key={index} className="legal-connection">
                <div className="connection-type">
                  <span className={`type-badge type-${item.type}`}>
                    {item.type}
                  </span>
                </div>
                <div className="connection-text">
                  {item.text}
                </div>
              </div>
            )}
          />

          {/* References */}
          <ArrayDisplay
            items={data.references}
            title="📚 References"
            renderItem={(ref: string, index: number) => (
              <div key={index} className="reference-item">
                <span className="reference-number">{index + 1}.</span>
                <span className="reference-text">{ref}</span>
              </div>
            )}
          />

          {/* Document Structure */}
          <StructureDisplay structure={data.structure} />

          {/* Main Attachments */}
          {data.attachements && data.attachements.length > 0 && (
            <ArrayDisplay
              items={data.attachements}
              title="📎 Document Attachments"
              renderItem={(att, index) => (
                <AttachmentDisplay key={index} attachment={att} />
              )}
            />
          )}

          {/* Annexes */}
          <AnnexeDisplay annexes={data.annexes} />
        </div>
      )}
    </>
  );
}

export default App;