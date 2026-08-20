export type User = {
  id: string;
  name: string;
  email: string;
  initials: string;
  color: string;
};

export type DocumentRecord = {
  id: string;
  title: string;
  content: string;
  ownerId: string;
  sharedWith: string[];
  updatedAt: string;
  attachments?: Attachment[];
};

export type Attachment = {
  id: string;
  name: string;
  size: number;
  type: string;
};
