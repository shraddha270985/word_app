import { starterDocuments } from "./demo-data";
import { DocumentRecord } from "./types";
import { supabase } from "./supabase";

const STORAGE_KEY = "ajaia-documents";

export function readLocalDocuments(): DocumentRecord[] {
  if (typeof window === "undefined") return starterDocuments;
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : starterDocuments;
}

export function writeLocalDocuments(documents: DocumentRecord[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(documents));
}

export async function persistDocument(document: DocumentRecord) {
  if (!supabase) return;
  await supabase.from("documents").upsert({ id: document.id, title: document.title, content: document.content, owner_id: document.ownerId, attachments: document.attachments ?? [], updated_at: document.updatedAt });
  await supabase.from("document_shares").delete().eq("document_id", document.id);
  if (document.sharedWith.length) await supabase.from("document_shares").insert(document.sharedWith.map((userId) => ({ document_id: document.id, user_id: userId })));
}
