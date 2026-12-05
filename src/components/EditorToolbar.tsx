import {
  Bold,
  Code,
  Columns2,
  Download,
  Eye,
  FileCode2,
  Heading2,
  Italic,
  Link2,
  List,
  ListTodo,
  PenLine,
  Quote,
} from 'lucide-react';
import type { ViewMode } from '../types/document';

interface EditorToolbarProps {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  onInsert: (prefix: string, suffix?: string, placeholder?: string) => void;
  onDownloadMd: () => void;
  onDownloadHtml: () => void;
}

export function EditorToolbar({
  viewMode,
  onViewModeChange,
  onInsert,
  onDownloadMd,
  onDownloadHtml,
}: EditorToolbarProps) {
  return (
    <div className="toolbar">
      <div className="tool-group" role="toolbar" aria-label="Markdown formatting">
        <button type="button" className="tool-btn" onClick={() => onInsert('## ', '', 'Heading')} title="Heading">
          <Heading2 size={15} />
        </button>
        <button type="button" className="tool-btn" onClick={() => onInsert('**', '**', 'bold text')} title="Bold">
          <Bold size={15} />
        </button>
        <button type="button" className="tool-btn" onClick={() => onInsert('*', '*', 'italic text')} title="Italic">
          <Italic size={15} />
        </button>
        <button type="button" className="tool-btn" onClick={() => onInsert('`', '`', 'code')} title="Inline code">
          <Code size={15} />
        </button>
        <button type="button" className="tool-btn" onClick={() => onInsert('[', '](https://example.com)', 'link')} title="Link">
          <Link2 size={15} />
        </button>
        <button type="button" className="tool-btn" onClick={() => onInsert('> ', '', 'Quote')} title="Blockquote">
          <Quote size={15} />
        </button>
        <button type="button" className="tool-btn" onClick={() => onInsert('- ', '', 'List item')} title="Bullet list">
          <List size={15} />
        </button>
        <button type="button" className="tool-btn" onClick={() => onInsert('- [ ] ', '', 'Task')} title="Task list">
          <ListTodo size={15} />
        </button>
      </div>

      <div className="tool-right">
        <div className="view-switch" role="tablist" aria-label="Workspace layout">
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'editor'}
            className={`switch-btn ${viewMode === 'editor' ? 'active' : ''}`}
            onClick={() => onViewModeChange('editor')}
            title="Editor only"
          >
            <PenLine size={14} />
            Write
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'split'}
            className={`switch-btn ${viewMode === 'split' ? 'active' : ''}`}
            onClick={() => onViewModeChange('split')}
            title="Split view"
          >
            <Columns2 size={14} />
            Split
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'preview'}
            className={`switch-btn ${viewMode === 'preview' ? 'active' : ''}`}
            onClick={() => onViewModeChange('preview')}
            title="Preview only"
          >
            <Eye size={14} />
            Preview
          </button>
        </div>

        <button type="button" className="export-btn" onClick={onDownloadMd} title="Export Markdown">
          <Download size={14} />
          .md
        </button>
        <button type="button" className="export-btn" onClick={onDownloadHtml} title="Export HTML">
          <FileCode2 size={14} />
          .html
        </button>
      </div>
    </div>
  );
}
