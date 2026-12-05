import { describe, expect, it } from 'vitest';
import {
  buildStandaloneHtml,
  extractOutline,
  getDocumentStats,
  renderMarkdownToHtml,
  slugifyHeading,
} from './markdown';

describe('markdown parser and helpers', () => {
  it('renders headings, emphasis, lists, and code blocks safely', () => {
    const md = `# Hello World\n\nThis has **bold**, *italic*, and \`code\`.\n\n- [x] Ship release\n- [ ] Write changelog`;
    const html = renderMarkdownToHtml(md);
    expect(html).toContain('<h1 id="hello-world">Hello World</h1>');
    expect(html).toContain('<strong>bold</strong>');
    expect(html).toContain('<em>italic</em>');
    expect(html).toContain('<code>code</code>');
    expect(html).toContain('checked');
  });

  it('escapes raw HTML and sanitizes javascript links', () => {
    const md = `<script>alert(1)</script> [click](javascript:alert(1))`;
    const html = renderMarkdownToHtml(md);
    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;');
    expect(html).toContain('href="#"');
  });

  it('renders GitHub-Flavored Markdown tables', () => {
    const md = `| Key | Value |\n| --- | --- |\n| Env | Prod |`;
    const html = renderMarkdownToHtml(md);
    expect(html).toContain('<table>');
    expect(html).toContain('<th>Key</th>');
    expect(html).toContain('<td>Prod</td>');
  });

  it('extracts outline headings while ignoring fenced code blocks', () => {
    const md = `# Intro\n\n\`\`\`md\n# Not a heading\n\`\`\`\n\n## Architecture`;
    const outline = extractOutline(md);
    expect(outline).toEqual([
      { id: 'intro', level: 1, text: 'Intro' },
      { id: 'architecture', level: 2, text: 'Architecture' },
    ]);
  });

  it('computes accurate word count and reading time', () => {
    const stats = getDocumentStats('one two three\nfour five');
    expect(stats.words).toBe(5);
    expect(stats.lines).toBe(2);
    expect(stats.readingTimeMinutes).toBe(1);
    expect(slugifyHeading('API & Design Tokens!')).toBe('api-design-tokens');
  });

  it('wraps rendered markdown in a valid standalone HTML document', () => {
    const doc = buildStandaloneHtml('Spec', '# Title');
    expect(doc).toContain('<!doctype html>');
    expect(doc).toContain('<title>Spec</title>');
    expect(doc).toContain('<h1 id="title">Title</h1>');
  });
});
