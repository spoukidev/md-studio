import { BookOpen } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { EditorToolbar } from './components/EditorToolbar';
import { OutlinePanel } from './components/OutlinePanel';
import { PreviewPane } from './components/PreviewPane';
import { Sidebar } from './components/Sidebar';
import type { MarkdownDoc, ViewMode } from './types/document';
import {
  buildStandaloneHtml,
  extractOutline,
  getDocumentStats,
  renderMarkdownToHtml,
} from './utils/markdown';

const STORAGE_KEY = 'md-studio-docs-v1';

const WELCOME_DOC: MarkdownDoc = {
  id: 'doc-welcome',
  title: 'Architecture RFC',
  updatedAt: new Date().toISOString(),
  content: `# Architecture RFC — Edge Cache Layer

> Design clean, resilient services with predictable latency budgets.

## Overview

**MD Studio** is a distraction-free Markdown workspace with live GitHub-Flavored preview, automatic outline navigation, and one-click export to \`.md\` or standalone \`.html\`.

### Goals

- [x] Real-time split-pane writing and preview
- [x] Safe HTML sanitization with zero external runtime dependencies
- [ ] Add team review comments

## Latency Targets

| Region | P50 Target | P99 Budget |
| --- | --- | --- |
| US-East | 12 ms | 35 ms |
| EU-West | 18 ms | 45 ms |
| AP-South | 28 ms | 65 ms |

## Sample Configuration

\`\`\`ts
export interface CachePolicy {
  ttlSeconds: number;
  staleWhileRevalidate: boolean;
}

export const defaultPolicy: CachePolicy = {
  ttlSeconds: 300,
  staleWhileRevalidate: true,
};
\`\`\`

---

Try editing this document or creating a new note from the sidebar.
`,
};

function loadInitialDocs(): MarkdownDoc[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [WELCOME_DOC];
    const parsed = JSON.parse(raw) as MarkdownDoc[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : [WELCOME_DOC];
  } catch {
    return [WELCOME_DOC];
  }
}

export function App() {
  const [docs, setDocs] = useState<MarkdownDoc[]>(loadInitialDocs);
  const [activeId, setActiveId] = useState<string>(() => docs[0].id);
  const [viewMode, setViewMode] = useState<ViewMode>('split');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(docs));
    } catch {
      // Ignore quota errors.
    }
  }, [docs]);

  const activeDoc = docs.find((d) => d.id === activeId) ?? docs[0];

  const html = useMemo(() => renderMarkdownToHtml(activeDoc.content), [activeDoc.content]);
  const outline = useMemo(() => extractOutline(activeDoc.content), [activeDoc.content]);
  const stats = useMemo(() => getDocumentStats(activeDoc.content), [activeDoc.content]);

  const updateActiveDoc = (patch: Partial<Pick<MarkdownDoc, 'title' | 'content'>>) => {
    setDocs((prev) =>
      prev.map((doc) =>
        doc.id === activeDoc.id
          ? { ...doc, ...patch, updatedAt: new Date().toISOString() }
          : doc
      )
    );
  };

  const handleCreateDoc = () => {
    const next: MarkdownDoc = {
      id: `doc-${crypto.randomUUID().slice(0, 8)}`,
      title: `Untitled ${docs.length + 1}`,
      content: `# Untitled ${docs.length + 1}\n\nStart writing...\n`,
      updatedAt: new Date().toISOString(),
    };
    setDocs((prev) => [next, ...prev]);
    setActiveId(next.id);
  };

  const handleDeleteDoc = (id: string) => {
    if (docs.length <= 1) return;
    const remaining = docs.filter((d) => d.id !== id);
    setDocs(remaining);
    if (activeId === id) setActiveId(remaining[0].id);
  };

  const handleInsert = (prefix: string, suffix = '', placeholder = '') => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = activeDoc.content.slice(start, end) || placeholder;
    const nextContent =
      activeDoc.content.slice(0, start) +
      prefix +
      selected +
      suffix +
      activeDoc.content.slice(end);
    updateActiveDoc({ content: nextContent });

    window.requestAnimationFrame(() => {
      el.focus();
      const cursorStart = start + prefix.length;
      el.setSelectionRange(cursorStart, cursorStart + selected.length);
    });
  };

  const downloadFile = (filename: string, content: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  const safeSlug = (activeDoc.title || 'document')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  return (
    <div className="studio">
      <header className="studio-header">
        <div className="brand">
          <BookOpen size={18} />
          <strong>MD Studio</strong>
        </div>

        <input
          className="title-input"
          aria-label="Document title"
          value={activeDoc.title}
          onChange={(e) => updateActiveDoc({ title: e.target.value })}
          placeholder="Document title..."
        />

        <div className="stats-bar" aria-label="Document statistics">
          <span>{stats.words} words</span>
          <span>{stats.characters} chars</span>
          <span>{stats.readingTimeMinutes} min read</span>
        </div>
      </header>

      <EditorToolbar
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onInsert={handleInsert}
        onDownloadMd={() =>
          downloadFile(`${safeSlug || 'document'}.md`, activeDoc.content, 'text/markdown')
        }
        onDownloadHtml={() =>
          downloadFile(
            `${safeSlug || 'document'}.html`,
            buildStandaloneHtml(activeDoc.title, activeDoc.content),
            'text/html'
          )
        }
      />

      <div className="workspace">
        <Sidebar
          docs={docs}
          activeId={activeDoc.id}
          onSelect={setActiveId}
          onCreate={handleCreateDoc}
          onDelete={handleDeleteDoc}
        />

        <main className={`panes mode-${viewMode}`}>
          {viewMode !== 'preview' && (
            <textarea
              ref={textareaRef}
              className="editor-pane"
              aria-label="Markdown editor"
              value={activeDoc.content}
              onChange={(e) => updateActiveDoc({ content: e.target.value })}
              spellCheck={false}
              placeholder="Write Markdown here..."
            />
          )}

          {viewMode !== 'editor' && <PreviewPane html={html} />}
        </main>

        <OutlinePanel items={outline} />
      </div>
    </div>
  );
}

export default App;
