"use client";

import { ChangeEvent, useEffect, useMemo, useRef, useState } from "react";
import { FilePlus2, FileText, FolderOpen, HelpCircle, LayoutGrid, List, MoreHorizontal, Plus, Search, Share2, Sparkles, Upload, UserPlus, X } from "lucide-react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import { starterDocuments, users } from "@/lib/demo-data";
import { persistDocument, readLocalDocuments, writeLocalDocuments } from "@/lib/repository";
import { Attachment, DocumentRecord } from "@/lib/types";
import { textToHtml } from "@/lib/document-utils";

const currentUser = users[2];

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(new Date(date));
}

function makeDocument(content = "<h1>Untitled document</h1><p>Start writing here...</p>", title = "Untitled document"): DocumentRecord {
  return { id: crypto.randomUUID(), title, content, ownerId: currentUser.id, sharedWith: [], updatedAt: new Date().toISOString() };
}

export function EditorApp() {
  const [documents, setDocuments] = useState<DocumentRecord[]>(starterDocuments);
  const [activeId, setActiveId] = useState(starterDocuments[0].id);
  const [query, setQuery] = useState("");
  const [documentFilter, setDocumentFilter] = useState<"all" | "owned" | "shared">("all");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [shareOpen, setShareOpen] = useState(false);
  const [saved, setSaved] = useState(true);
  const [notice, setNotice] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);
  const attachmentInput = useRef<HTMLInputElement>(null);
  const draftImportInput = useRef<HTMLInputElement>(null);
  const [editorContent, setEditorContent] = useState(starterDocuments[0].content);

  useEffect(() => setDocuments(readLocalDocuments()), []);

  const active = documents.find((document) => document.id === activeId) ?? documents[0];
  const owned = documents.filter((document) => document.ownerId === currentUser.id);
  const shared = documents.filter((document) => document.ownerId !== currentUser.id && document.sharedWith.includes(currentUser.id));
  const filtered = useMemo(() => documents.filter((document) => {
    const matchesQuery = document.title.toLowerCase().includes(query.toLowerCase());
    const matchesFilter = documentFilter === "all" || (documentFilter === "owned" ? document.ownerId === currentUser.id : document.ownerId !== currentUser.id && document.sharedWith.includes(currentUser.id));
    return matchesQuery && matchesFilter;
  }), [documents, documentFilter, query]);

  useEffect(() => {
    if (active) setEditorContent(active.content);
  }, [activeId]);

  function updateDocument(patch: Partial<DocumentRecord>) {
    if (!active) return;
    setSaved(false);
    setDocuments((items) => items.map((item) => item.id === active.id ? { ...item, ...patch, updatedAt: new Date().toISOString() } : item));
  }

  function saveDocument() {
    if (!active) return;
    const next = documents.map((item) => item.id === active.id ? { ...item, content: editorContent, updatedAt: new Date().toISOString() } : item);
    setDocuments(next);
    writeLocalDocuments(next);
    void persistDocument(next.find((item) => item.id === active.id)!);
    setSaved(true);
    setNotice("Saved just now");
    window.setTimeout(() => setNotice(""), 2200);
  }

  function createDocument() {
    const document = makeDocument();
    const next = [document, ...documents];
    setDocuments(next);
    writeLocalDocuments(next);
    setActiveId(document.id);
    setSaved(true);
  }

  function importFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!/\.(txt|md)$/i.test(file.name)) {
      setNotice("Please choose a .txt or .md file");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const title = file.name.replace(/\.(txt|md)$/i, "");
      const content = String(reader.result).split(/\r?\n/).map((line) => line.trim() ? `<p>${line.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")}</p>` : "<p><br /></p>").join("");
      const document = makeDocument(content, title);
      const next = [document, ...documents];
      setDocuments(next);
      writeLocalDocuments(next);
      setActiveId(document.id);
      setNotice("Imported successfully");
    };
    reader.readAsText(file);
    event.target.value = "";
  }

  function toggleShare(userId: string) {
    if (!active) return;
    const sharedWith = active.sharedWith.includes(userId) ? active.sharedWith.filter((id) => id !== userId) : [...active.sharedWith, userId];
    const next = documents.map((item) => item.id === active.id ? { ...item, sharedWith } : item);
    setDocuments(next);
    writeLocalDocuments(next);
    void persistDocument({ ...active, sharedWith });
  }

  function attachFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file || !active) return;
    const attachment: Attachment = { id: crypto.randomUUID(), name: file.name, size: file.size, type: file.type || "application/octet-stream" };
    const next = documents.map((item) => item.id === active.id ? { ...item, attachments: [...(item.attachments ?? []), attachment], updatedAt: new Date().toISOString() } : item);
    setDocuments(next);
    writeLocalDocuments(next);
    void persistDocument(next.find((item) => item.id === active.id)!);
    setNotice("Attachment added");
    event.target.value = "";
  }

  function importIntoDraft(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file || !active) return;
    if (!/\.(txt|md)$/i.test(file.name)) {
      setNotice("Please choose a .txt or .md file");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const appendedContent = `${active.content}<hr /><h2>Imported from ${file.name}</h2>${textToHtml(String(reader.result))}`;
      const next = documents.map((item) => item.id === active.id ? { ...item, content: appendedContent, updatedAt: new Date().toISOString() } : item);
      setDocuments(next);
      setEditorContent(appendedContent);
      writeLocalDocuments(next);
      void persistDocument(next.find((item) => item.id === active.id)!);
      setSaved(false);
      setNotice("Imported into draft");
    };
    reader.readAsText(file);
    event.target.value = "";
  }

  if (!active) return null;

  return (
    <main className="app-shell">
      <header className="topbar"><div className="brand"><div className="brand-mark"><Sparkles size={17} /></div><span>papertrail</span></div><div className="topbar-center"><div className="search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search documents" /></div></div><div className="topbar-actions"><button className="icon-button" aria-label="Help"><HelpCircle size={18} /></button><div className="avatar" style={{ background: currentUser.color }}>{currentUser.initials}</div></div></header>
      <div className="body-layout"><aside className="sidebar"><button className="new-button" onClick={createDocument}><Plus size={18} /> New document</button><button className="import-button" onClick={() => fileInput.current?.click()}><Upload size={17} /> Import file</button><input ref={fileInput} type="file" accept=".txt,.md,text/plain,text/markdown" onChange={importFile} hidden /><p className="upload-hint">.txt and .md files supported</p><nav className="nav"><button className={`nav-item ${documentFilter === "all" ? "active" : ""}`} onClick={() => setDocumentFilter("all")}><FileText size={17} /> All documents <span>{documents.length}</span></button><button className={`nav-item ${documentFilter === "owned" ? "active" : ""}`} onClick={() => setDocumentFilter("owned")}><FolderOpen size={17} /> My documents <span>{owned.length}</span></button><button className={`nav-item ${documentFilter === "shared" ? "active" : ""}`} onClick={() => setDocumentFilter("shared")}><UserPlus size={17} /> Shared with me <span>{shared.length}</span></button></nav><div className="sidebar-rule" /><p className="sidebar-label">Workspace</p><div className="workspace-person"><div className="avatar small" style={{ background: currentUser.color }}>{currentUser.initials}</div><div><strong>Ajaia team</strong><small>3 members</small></div><MoreHorizontal size={16} /></div></aside>
        <section className="content-area"><div className="content-heading"><div><p className="eyebrow">Your workspace</p><h1>All documents</h1><p className="subheading">A quiet place for shared thinking.</p></div><div className="view-toggle"><button className={view === "grid" ? "selected" : ""} onClick={() => setView("grid")} aria-label="Grid view"><LayoutGrid size={17} /></button><button className={view === "list" ? "selected" : ""} onClick={() => setView("list")} aria-label="List view"><List size={18} /></button></div></div>
          <div className={`document-grid ${view}`}>{filtered.map((document) => <button className={`document-card ${document.id === activeId ? "selected" : ""}`} key={document.id} onClick={() => setActiveId(document.id)}><div className="card-preview" dangerouslySetInnerHTML={{ __html: document.content }} /><div className="card-meta"><div><strong>{document.title}</strong><small>{document.ownerId === currentUser.id ? "Owned by you" : `Shared by ${users.find((user) => user.id === document.ownerId)?.name.split(" ")[0]}`}</small></div><span>{formatDate(document.updatedAt)}</span></div></button>)}<button className="document-card add-card" onClick={createDocument}><FilePlus2 size={22} /><strong>Start a new document</strong><span>Blank canvas, clear mind</span></button></div>
          <div className="editor-panel"><div className="editor-topline"><div className="document-title"><input value={active.title} onChange={(event) => updateDocument({ title: event.target.value })} onBlur={saveDocument} /><span className={saved ? "saved" : "unsaved"}>{saved ? "Saved" : "Unsaved changes"}</span></div><div className="editor-actions"><button className="attach-button" onClick={() => draftImportInput.current?.click()}><FilePlus2 size={15} /> Insert file</button><input ref={draftImportInput} type="file" accept=".txt,.md,text/plain,text/markdown" onChange={importIntoDraft} hidden /><button className="attach-button" onClick={() => attachmentInput.current?.click()}><Upload size={15} /> Attach</button><input ref={attachmentInput} type="file" onChange={attachFile} hidden /><button className="share-button" onClick={() => setShareOpen(true)}><Share2 size={16} /> Share</button><button className="icon-button"><MoreHorizontal size={19} /></button></div></div>{active.attachments?.length ? <div className="attachments">{active.attachments.map((attachment) => <span className="attachment" key={attachment.id}><Upload size={13} /> {attachment.name}</span>)}</div> : null}<RichTextEditor content={editorContent} onChange={(content) => { setEditorContent(content); updateDocument({ content }); }} onSave={saveDocument} saved={saved} /><div className="editor-footer"><span>{notice || "Everything is up to date"}</span><span>Words {editorContent.replace(/<[^>]+>/g, " ").trim().split(/\s+/).filter(Boolean).length}</span></div></div>
        </section></div>
      {shareOpen && <div className="modal-backdrop" onMouseDown={() => setShareOpen(false)}><div className="share-modal" onMouseDown={(event) => event.stopPropagation()}><div className="modal-head"><div><p className="eyebrow">Collaborators</p><h2>Share “{active.title}”</h2></div><button className="icon-button" onClick={() => setShareOpen(false)}><X size={18} /></button></div><p className="modal-copy">Choose who can open and edit this document.</p>{users.filter((user) => user.id !== currentUser.id).map((user) => <button className="person-row" key={user.id} onClick={() => toggleShare(user.id)}><div className="avatar small" style={{ background: user.color }}>{user.initials}</div><div><strong>{user.name}</strong><small>{user.email}</small></div><span className={active.sharedWith.includes(user.id) ? "access granted" : "access"}>{active.sharedWith.includes(user.id) ? "Can edit" : "Give access"}</span></button>)}<div className="modal-note"><Share2 size={15} /> People with access can edit this document.</div></div></div>}
    </main>
  );
}

type RichTextEditorProps = {
  content: string;
  saved: boolean;
  onChange: (content: string) => void;
  onSave: () => void;
};

function RichTextEditor({ content, saved, onChange, onSave }: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [StarterKit, Underline, TextAlign.configure({ types: ["heading", "paragraph"] })],
    content,
    immediatelyRender: false,
    onUpdate: ({ editor: currentEditor }) => onChange(currentEditor.getHTML()),
    onBlur: onSave,
  });

  useEffect(() => {
    if (editor && editor.getHTML() !== content) editor.commands.setContent(content, { emitUpdate: false });
  }, [content, editor]);

  if (!editor) return null;

  return <>
    <div className="toolbar">
      <button className={editor.isActive("bold") ? "selected" : ""} onClick={() => editor.chain().focus().toggleBold().run()}><strong>B</strong></button>
      <button className={editor.isActive("italic") ? "selected" : ""} onClick={() => editor.chain().focus().toggleItalic().run()}><em>I</em></button>
      <button className={editor.isActive("underline") ? "selected" : ""} onClick={() => editor.chain().focus().toggleUnderline().run()}><u>U</u></button>
      <span className="toolbar-divider" />
      <select value={editor.isActive("heading", { level: 1 }) ? "h1" : editor.isActive("heading", { level: 2 }) ? "h2" : "p"} onChange={(event) => event.target.value === "p" ? editor.chain().focus().setParagraph().run() : editor.chain().focus().toggleHeading({ level: Number(event.target.value.slice(1)) as 1 | 2 }).run()} aria-label="Text style"><option value="p">Body text</option><option value="h1">Heading 1</option><option value="h2">Heading 2</option></select>
      <span className="toolbar-divider" />
      <button className={editor.isActive("bulletList") ? "selected" : ""} onClick={() => editor.chain().focus().toggleBulletList().run()} aria-label="Bulleted list">•</button>
      <button className={editor.isActive("orderedList") ? "selected" : ""} onClick={() => editor.chain().focus().toggleOrderedList().run()} aria-label="Numbered list">1.</button>
      <span className="toolbar-spacer" />
      <button className="save-button" onClick={onSave}>{saved ? "Save" : "Save"}</button>
    </div>
    <div className="editor-page"><EditorContent editor={editor} className="rich-editor" /></div>
  </>;
}
