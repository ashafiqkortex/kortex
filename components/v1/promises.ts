// The four promises (build-menu FINAL_PLAN, 6 Dec 2026): the thread a buyer carries from the home hero into the
// "How we build" menu, the role paths on /how-we-work and the sections of /how-we-build. One list, used by all of
// them, so the names never drift. `id` is the section anchor on /how-we-build. Plain module (no "use client").
export type Promise4 = { id: string; name: string; short: string };

export const PROMISES: Promise4[] = [
  { id: "answers", name: "Answers you can check", short: "Answers show the source they came from." },
  { id: "approvals", name: "Your rules and approvals", short: "Access by role; risky steps wait for a person's sign-off." },
  { id: "ai-use", name: "AI use you can see and limit", short: "Model use runs against an allowance only the owner can raise." },
  { id: "releases", name: "Checked before release, with a way back", short: "Higher-risk releases need test evidence, and can be rolled back." },
];

export const promiseHref = (id: string) => `/how-we-build#${id}`;
