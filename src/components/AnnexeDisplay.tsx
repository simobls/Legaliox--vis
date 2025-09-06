import ArrayDisplay from './ArrayDisplay';
import CollapsibleSection from './CollapsibleSection';
import StructureDisplay from './StructureDisplay';
import AttachmentDisplay from './AttachmentDisplay';
import type { Annexe, Requirement, Attachment, AnnexeStructure } from '../types';

interface AnnexeDisplayProps {
  annexes: Annexe[];
}

function AnnexeDisplay({ annexes }: AnnexeDisplayProps) {
  const renderAnnexeStructure = (structure: AnnexeStructure) => {
    if ('texte' in structure) {
      return (
        <div className="annexe-text">
          <h5>📄 Text Content</h5>
          <div className="text-content">{structure.texte}</div>
        </div>
      );
    }
    
    return <StructureDisplay structure={structure} />;
  };

  return (
    <ArrayDisplay
      items={annexes}
      title="📋 Annexes"
      renderItem={(annexe: Annexe, index: number) => (
        <CollapsibleSection key={index} title={`📎 Annexe ${annexe.num_ordre}: ${annexe.titre}`}>
          <div className="annexe-container">
            <div className="annexe-header">
              <div className="annexe-meta">
                <span className="annexe-order">#{annexe.num_ordre}</span>
                <h4 className="annexe-title">{annexe.titre}</h4>
              </div>
            </div>
            
            <div className="annexe-content">
              <div className="annexe-summary">
                <h5>📝 Summary</h5>
                <p>{annexe.resume}</p>
              </div>
              
              {renderAnnexeStructure(annexe.structure)}
              
              {annexe.exigences && annexe.exigences.length > 0 && (
                <ArrayDisplay
                  items={annexe.exigences}
                  title="⚖️ Requirements"
                  renderItem={(req: Requirement, i: number) => (
                    <div key={i} className="requirement-item">
                      <div className="requirement-header">
                        <span className="requirement-order">#{req.num_ordre}</span>
                        {req.titre && <span className="requirement-title">{req.titre}</span>}
                      </div>
                      <div className="requirement-content">
                        <p className="requirement-text">{req.texte}</p>
                        {req.commentaire && (
                          <div className="requirement-comment">
                            <strong>💬 Comment:</strong> {req.commentaire}
                          </div>
                        )}
                        {req.risques_et_sanctions && (
                          <div className="requirement-risks">
                            <strong>⚠️ Risks and Sanctions:</strong> {req.risques_et_sanctions}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                />
              )}
              
              <ArrayDisplay
                items={annexe.attachements}
                title="📎 Attachments"
                renderItem={(att: Attachment, i: number) => (
                  <AttachmentDisplay key={i} attachment={att} />
                )}
              />
            </div>
          </div>
        </CollapsibleSection>
      )}
    />
  );
}

export default AnnexeDisplay;