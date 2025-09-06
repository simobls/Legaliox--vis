import type { Attachment } from '../types';

interface AttachmentDisplayProps {
  attachment: Attachment;
}

function AttachmentDisplay({ attachment }: AttachmentDisplayProps) {
  const renderTable = (data: any) => {
    if (!data || !Array.isArray(data)) return null;
    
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

  const renderImage = (data: any) => {
    if (!data) return null;
    
    // Handle different image data formats
    if (typeof data === 'string') {
      // Base64 or URL
      return (
        <div className="image-container">
          <img 
            src={data} 
            alt={attachment.description}
            className="attachment-image"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              target.nextElementSibling?.classList.remove('hidden');
            }}
          />
          <div className="image-error hidden">
            <p>Unable to load image</p>
            <p className="image-data-preview">{data.substring(0, 100)}...</p>
          </div>
        </div>
      );
    } else if (data.url) {
      // Object with URL
      return (
        <div className="image-container">
          <img 
            src={data.url} 
            alt={attachment.description}
            className="attachment-image"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              target.nextElementSibling?.classList.remove('hidden');
            }}
          />
          <div className="image-error hidden">
            <p>Unable to load image</p>
            <p className="image-data-preview">{JSON.stringify(data).substring(0, 100)}...</p>
          </div>
        </div>
      );
    } else {
      // Raw data object
      return (
        <div className="raw-data">
          <p><strong>Raw Data:</strong></p>
          <pre className="data-preview">{JSON.stringify(data, null, 2)}</pre>
        </div>
      );
    }
  };

  return (
    <div className="attachment-item">
      <div className="attachment-header">
        <p><strong>ID:</strong> {attachment._id}</p>
        <p><strong>Type:</strong> 
          <span className={`type-badge type-${attachment.type}`}>
            {attachment.type}
          </span>
        </p>
        <p><strong>Description:</strong> {attachment.description}</p>
      </div>
      
      {attachment.data && (
        <div className="attachment-content">
          {attachment.type === 'table' && renderTable(attachment.data)}
          {attachment.type === 'image' && renderImage(attachment.data)}
        </div>
      )}
    </div>
  );
}

export default AttachmentDisplay;
