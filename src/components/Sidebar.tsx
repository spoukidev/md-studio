import { FilePlus2, FileText, Trash2 } from 'lucide-react';
import type { MarkdownDoc } from '../types/document';

interface SidebarProps {
  docs: MarkdownDoc[];
  activeId: string;
  onSelect: (id: string) => void;
  onCreate: () => void;
  onDelete: (id: string) => void;
}

export function Sidebar({ docs, activeId, onSelect, onCreate, onDelete }: SidebarProps) {
  return (
    <aside className="sidebar" aria-label="Documents">
      <div className="sidebar-head">
        <span className="section-label">Documents</span>
        <button type="button" className="icon-btn" onClick={onCreate} title="New document">
          <FilePlus2 size={16} />
        </button>
      </div>

      <div className="doc-list">
        {docs.map((doc) => {
          const active = doc.id === activeId;
          return (
            <div key={doc.id} className={`doc-item ${active ? 'active' : ''}`}>
              <button type="button" className="doc-select" onClick={() => onSelect(doc.id)}>
                <FileText size={14} />
                <span className="doc-title">{doc.title || 'Untitled'}</span>
              </button>
              {docs.length > 1 && (
                <button
                  type="button"
                  className="mini-delete"
                  onClick={() => onDelete(doc.id)}
                  title="Delete document"
                  aria-label={`Delete ${doc.title}`}
                >
                  <Trash2 size={13} />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
