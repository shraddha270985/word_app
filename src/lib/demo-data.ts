import { DocumentRecord, User } from "./types";

export const users: User[] = [
  { id: "maya", name: "Maya Chen", email: "maya@ajaia.demo", initials: "MC", color: "#f07b61" },
  { id: "noah", name: "Noah Williams", email: "noah@ajaia.demo", initials: "NW", color: "#4f8f8b" },
  { id: "sofia", name: "Sofia Patel", email: "sofia@ajaia.demo", initials: "SP", color: "#d19a47" },
];

export const starterDocuments: DocumentRecord[] = [
  { id: "launch-brief", title: "Q3 launch brief", ownerId: "maya", sharedWith: ["noah"], updatedAt: "2026-08-19T14:12:00.000Z", content: `<h1>Q3 launch brief</h1><p>We are building a calmer way for teams to move shared work forward. This brief holds the decisions, narrative, and next steps for launch.</p><h2>What matters now</h2><ul><li>Make the first document feel immediate and welcoming.</li><li>Keep sharing simple enough to explain in one sentence.</li><li>Show the work, not the machinery behind it.</li></ul><p><strong>Next checkpoint:</strong> Friday, 30 August</p>` },
  { id: "research-notes", title: "Research notes", ownerId: "maya", sharedWith: [], updatedAt: "2026-08-17T09:30:00.000Z", content: `<h1>Research notes</h1><p>People want fewer places to check, but they still need a lightweight way to make ownership visible.</p><h2>Signals</h2><ol><li>Documents are often the first shared artifact.</li><li>A clear owner reduces follow-up messages.</li></ol>` },
  { id: "weekly-sync", title: "Weekly sync / Aug 18", ownerId: "noah", sharedWith: ["maya"], updatedAt: "2026-08-18T16:45:00.000Z", content: `<h1>Weekly sync / Aug 18</h1><p>Three good things happened this week:</p><ul><li>Prototype feedback is getting more specific.</li><li>The onboarding flow is down to two steps.</li><li>We have a clear test group for the next round.</li></ul>` },
];
