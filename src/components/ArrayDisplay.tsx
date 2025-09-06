import type { ReactNode } from 'react';
import CollapsibleSection from './CollapsibleSection';

interface ArrayDisplayProps<T> {
  items?: T[];
  title: string;
  renderItem: (item: T, index: number) => ReactNode;
}

function ArrayDisplay<T>({ items, title, renderItem }: ArrayDisplayProps<T>) {
  if (!items || items.length === 0) return null;
  return (
    <CollapsibleSection title={title}>
      {items.map((item, index) => (
        <div key={index} className="item">{renderItem(item, index)}</div>
      ))}
    </CollapsibleSection>
  );
}

export default ArrayDisplay;