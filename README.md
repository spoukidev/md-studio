# MD Studio

A fast, distraction-free **split-pane Markdown workspace** built with React 19, TypeScript, and Vite.

## Features

- **Write / Split / Preview Modes**: Toggle seamlessly between focused writing, side-by-side preview, and full-page reading.
- **Safe GitHub-Flavored Markdown Engine**: Supports headings, emphasis, inline code, fenced code blocks, blockquotes, task checklists, tables, and sanitized links with HTML escaping built in.
- **Multi-Document Sidebar**: Create, switch, rename, and delete notes with automatic `localStorage` persistence.
- **Live Document Outline & Stats**: Auto-generated heading navigation (ignoring headings inside code fences) plus real-time word count, character count, and reading time.
- **Formatting Toolbar & Export**: Quick formatting insertion and one-click export to `.md` or styled standalone `.html`.

## Tech Stack

- **React 19** + **TypeScript (strict mode)**
- **Vite 6**
- **Vitest** unit test suite covering Markdown rendering, XSS sanitization, tables, outlines, and stats
- **GitHub Actions CI** for automated typecheck, test, and build verification

## Getting Started

```bash
npm install
npm run dev
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local development server |
| `npm run build` | Type-check and build production bundle |
| `npm run preview` | Preview the production build locally |
| `npm run typecheck` | Run TypeScript compiler checks |
| `npm test` | Run unit tests via Vitest |

## License

MIT — see [LICENSE](./LICENSE).
