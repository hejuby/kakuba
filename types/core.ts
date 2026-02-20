import { FileItem } from './storage';

// The content wrapper
export interface Episode extends FileItem {
  type: 'episode';
  content: string; // Loaded on demand
}

export interface Note extends FileItem {
  type: 'note';
  aliases: string[]; // Keywords for linting (e.g., "Arthur", "King")
  content: string;
}

// UI Theme Structure
export interface EditorTheme {
  id: string;
  name: string;
  colors: {
    // Structural
    '--bg-main': string;
    '--bg-sidebar': string;
    '--bg-active': string;
    '--border': string;

    // Text
    '--text-primary': string;
    '--text-secondary': string;

    // Editor Syntax
    '--editor-highlight-char': string; // Character entity color
    '--editor-highlight-loc': string; // Location entity color
  };
}
