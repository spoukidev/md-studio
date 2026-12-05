import type { OutlineItem } from '../types/document';

interface OutlinePanelProps {
  items: OutlineItem[];
}

export function OutlinePanel({ items }: OutlinePanelProps) {
  return (
    <aside className="outline-panel" aria-label="Document outline">
      <div className="section-label">Outline</div>
      {items.length === 0 ? (
        <p className="outline-empty">Add headings (#, ##) to build an automatic outline.</p>
      ) : (
        <nav className="outline-list">
          {items.map((item, idx) => (
            <a
              key={`${item.id}-${idx}`}
              href={`#${item.id}`}
              className="outline-link"
              style={{ paddingLeft: `${(item.level - 1) * 12 + 8}px` }}
            >
              {item.text}
            </a>
          ))}
        </nav>
      )}
    </aside>
  );
}
