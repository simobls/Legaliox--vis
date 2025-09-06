import type { Structure, Title, Chapter, Section, Article } from '../types';
import CollapsibleSection from './CollapsibleSection';
import AttachmentDisplay from './AttachmentDisplay';

interface StructureDisplayProps {
  structure?: Structure;
}

function StructureDisplay({ structure }: StructureDisplayProps) {
  if (!structure) return null;
  
  const renderTitles = (titles: Title | Title[]) => {
    const titleArray = Array.isArray(titles) ? titles : [titles];
    return titleArray.map((title, index) => (
      <CollapsibleSection key={index} title={`📑 Title: ${title.titre}`}>
        {title.chapitre && renderChapters(title.chapitre)}
        {title.section && renderSections(title.section)}
        {title.article && renderArticles(title.article)}
      </CollapsibleSection>
    ));
  };

  const renderChapters = (chapters: Chapter | Chapter[]) => {
    const chapterArray = Array.isArray(chapters) ? chapters : [chapters];
    return chapterArray.map((chapter, index) => (
      <CollapsibleSection key={index} title={`📖 Chapter: ${chapter.titre}`}>
        {chapter.section && renderSections(chapter.section)}
        {chapter.article && renderArticles(chapter.article)}
      </CollapsibleSection>
    ));
  };

  const renderSections = (sections: Section | Section[]) => {
    const sectionArray = Array.isArray(sections) ? sections : [sections];
    return sectionArray.map((section, index) => (
      <CollapsibleSection key={index} title={`📋 Section: ${section.titre}`}>
        {section.article && renderArticles(section.article)}
      </CollapsibleSection>
    ));
  };

  const renderArticles = (articles: Article | Article[]) => {
    const articleArray = Array.isArray(articles) ? articles : [articles];
    return articleArray.map((article, index) => (
      <div key={index} className="article-container">
        <div className="article-header">
          <h4 className="article-title">
            Article {article.num_ordre}: {article.titre}
          </h4>
        </div>
        
        <div className="article-content">
          <div className="article-summary">
            <h5>📝 Summary</h5>
            <p>{article.resume}</p>
          </div>
          
          <div className="article-text">
            <h5>📄 Full Text</h5>
            <div className="text-content">{article.texte}</div>
          </div>
          
          {article.exigences && article.exigences.length > 0 && (
            <div className="article-requirements">
              <h5>⚖️ Requirements</h5>
              {article.exigences.map((req, i) => (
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
              ))}
            </div>
          )}
          
          {article.attachements && article.attachements.length > 0 && (
            <div className="article-attachments">
              <h5>📎 Attachments</h5>
              {article.attachements.map((att, i) => (
                <AttachmentDisplay key={i} attachment={att} />
              ))}
            </div>
          )}
        </div>
      </div>
    ));
  };
  
  return (
    <CollapsibleSection title="🏗️ Document Structure">
      {'titre' in structure && renderTitles(structure.titre)}
      {'chapitre' in structure && renderChapters(structure.chapitre)}
      {'section' in structure && renderSections(structure.section)}
      {'article' in structure && renderArticles(structure.article)}
    </CollapsibleSection>
  );
}

export default StructureDisplay;