interface PreviewPaneProps {
  html: string;
}

export function PreviewPane({ html }: PreviewPaneProps) {
  return (
    <article
      className="preview-pane markdown-body"
      aria-label="Markdown preview"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
