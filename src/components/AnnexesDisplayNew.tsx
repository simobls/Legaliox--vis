import type { Annexe } from '../types-new';
import CollapsibleSection from './CollapsibleSection';

interface AnnexesDisplayNewProps {
  annexes: Annexe[];
  attachements?: any[];
}

function AnnexesDisplayNew({ annexes, attachements }: AnnexesDisplayNewProps) {
  if (!annexes || annexes.length === 0) {
    return null;
  }

  const hexToImageUrl = (hexString: string): string | null => {
    try {
      // Remove any prefix like '0x' if present
      const cleanHex = hexString.replace(/^0x/, '');
      // Convert hex to Uint8Array
      const bytes = new Uint8Array(cleanHex.length / 2);
      for (let i = 0; i < cleanHex.length; i += 2) {
        bytes[i / 2] = parseInt(cleanHex.substr(i, 2), 16);
      }

      // Detect MIME type from the first few bytes
      let mimeType = 'image/png'; // default
      if (bytes.length >= 4) {
        const header = bytes.slice(0, 4);
        if (header[0] === 0xFF && header[1] === 0xD8 && header[2] === 0xFF) {
          mimeType = 'image/jpeg';
        } else if (header[0] === 0x89 && header[1] === 0x50 && header[2] === 0x4E && header[3] === 0x47) {
          mimeType = 'image/png';
        } else if (header[0] === 0x47 && header[1] === 0x49 && header[2] === 0x46) {
          mimeType = 'image/gif';
        } else if (header[0] === 0x42 && header[1] === 0x4D) {
          mimeType = 'image/bmp';
        }
      }

      // Create blob
      const blob = new Blob([bytes], { type: mimeType });
      return URL.createObjectURL(blob);
    } catch (error) {
      console.error('Error converting hex to image:', error);
      return null;
    }
  };

  const renderTable = (data: any[]) => {
    if (!data || !Array.isArray(data) || data.length === 0) return null;

    return (
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              {data[0] && Object.keys(data[0]).map((key, index) => (
                <th key={index}>{key}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {Object.values(row).map((cell, cellIndex) => (
                  <td key={cellIndex}>{String(cell)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const renderAnnexeContent = (annexe: Annexe) => {
    // Handle image format directly
    if (annexe.format === 'image' && typeof annexe.contenu === 'string') {
      const imageUrl = hexToImageUrl(annexe.contenu);
      if (imageUrl) {
        return (
          <div className="annexe-image-content">
            <img src={imageUrl} alt={annexe.titre} style={{ maxWidth: '100%', height: 'auto' }} />
          </div>
        );
      } else {
        return (
          <div className="annexe-error">
            <p>Unable to display image</p>
          </div>
        );
      }
    }

    // Handle text content with potential image references
    if (typeof annexe.contenu === 'string') {
      let content = annexe.contenu;

      // Check annexe attachements
      const annexeAny = annexe as any;
      if (annexeAny.attachements && annexeAny.attachements.length > 0) {
        annexeAny.attachements.forEach((attachment: any) => {
          if (attachment.type === 'image' && attachment.data) {
            const imageUrl = hexToImageUrl(attachment.data);
            if (imageUrl) {
              const placeholder = `<${attachment._id}>`;
              content = content.replace(placeholder, `<img src="${imageUrl}" alt="${attachment.description || 'Image'}" style="max-width: 100%; height: auto;" />`);
            }
          }
        });
      }

      // Check main document attachements
      if (attachements && attachements.length > 0) {
        attachements.forEach((attachment: any) => {
          if (attachment.type === 'image' && attachment.hex) {
            const imageUrl = hexToImageUrl(attachment.hex);
            if (imageUrl) {
              // Handle both uppercase and lowercase placeholders
              const placeholderUpper = `<${attachment.id.toUpperCase()}>`;
              const placeholderLower = `<${attachment.id.toLowerCase()}>`;
              const imgTag = `<img src="${imageUrl}" alt="${attachment.description || 'Image'}" style="max-width: 100%; height: auto;" />`;
              content = content.replace(new RegExp(placeholderUpper, 'g'), imgTag);
              content = content.replace(new RegExp(placeholderLower, 'g'), imgTag);
            }
          }
        });
      }

      return (
        <div className="annexe-text-content" dangerouslySetInnerHTML={{ __html: content }} />
      );
    }

    // Handle array content
    if (Array.isArray(annexe.contenu)) {
      // Check if format is 'tableau' to render as table
      if (annexe.format === 'tableau') {
        return renderTable(annexe.contenu);
      } else {
        // Default array rendering
        return (
          <div className="annexe-array-content">
            {annexe.contenu.map((item, index) => (
              <div key={index} className="annexe-array-item">
                <pre>{JSON.stringify(item, null, 2)}</pre>
              </div>
            ))}
          </div>
        );
      }
    }

    return null;
  };

  return (
    <CollapsibleSection title="📎 ANNEXES">
      <div className="annexes-container-new">
        {annexes.map((annexe, index) => (
          <div key={index} className="annexe-item-new">
            <div className="annexe-header-new">
              <h4 className="annexe-title-new">{annexe.titre}</h4>
              <div className="annexe-meta-new">
                <span className="annexe-role">Rôle: {annexe.role}</span>
                {annexe.format && (
                  <span className="annexe-format">Format: {annexe.format}</span>
                )}
              </div>
            </div>
            
            <div className="annexe-content-new">
              {renderAnnexeContent(annexe)}
              
              {annexe.relation_avec_dispositions && (
                <div className="annexe-relation">
                  <h5>🔗 RELATION AVEC DISPOSITIONS</h5>
                  <p>{annexe.relation_avec_dispositions}</p>
                </div>
              )}
              
              {annexe.references_article && annexe.references_article.length > 0 && (
                <div className="annexe-references">
                  <h5>📚 RÉFÉRENCES ARTICLES</h5>
                  <div className="references-list">
                    {annexe.references_article.map((ref, i) => (
                      <span key={i} className="reference-tag">
                        Article {ref}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </CollapsibleSection>
  );
}

export default AnnexesDisplayNew;
