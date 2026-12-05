export interface MarkdownDoc {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
}

export interface OutlineItem {
  id: string;
  level: number;
  text: string;
}

export interface DocumentStats {
  words: number;
  characters: number;
  lines: number;
  readingTimeMinutes: number;
}

export type ViewMode = 'split' | 'editor' | 'preview';
