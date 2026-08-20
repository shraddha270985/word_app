import { DocumentRecord } from "./types";

export function escapeHtml(value: string) {
  return value.replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export function textToHtml(value: string) {
  return value.split(/\r?\n/).map((line) => line.trim() ? `<p>${escapeHtml(line)}</p>` : "<p><br /></p>").join("");
}

export function makeDocument(ownerId: string, content = "<h1>Untitled document</h1><p>Start writing here...</p>", title = "Untitled document"): DocumentRecord {
  return { id: crypto.randomUUID(), title, content, ownerId, sharedWith: [], updatedAt: new Date().toISOString() };
}
