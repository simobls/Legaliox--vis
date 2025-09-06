import type { Article } from '../types-new';
import CollapsibleSection from './CollapsibleSection';
import ArticleDisplay from './ArticleDisplay';

interface ArticlesDisplayProps {
  articles: Article[];
}

function ArticlesDisplay({ articles }: ArticlesDisplayProps) {
  if (!articles || articles.length === 0) {
    return null;
  }

  return (
    <CollapsibleSection title="📜 ARTICLES">
      <div className="articles-container">
        {articles.map((article, index) => (
          <ArticleDisplay key={index} article={article} />
        ))}
      </div>
    </CollapsibleSection>
  );
}

export default ArticlesDisplay;
