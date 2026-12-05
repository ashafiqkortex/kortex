import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import { WorkPage, type WorkData } from "@/components/v1/work-panel";
import { Flow } from "@/components/v1/flow/flow";
import "../../home-v2.css";
import "../work.css";

// Legal case vault (WORK_INVENTORY.md section 2; SITE_V3_PLAN.md "Facts that change what we may say").
// True as built: passkey sign-in, invite-only entry, two languages, sealed read-only evidence,
// case-by-case overview, counts and emails from the sealed copies only, access log.
// 3 Dec 2026: local model + data-level encryption built and proven on sample data (Rewterz/ksa_vault_v3_*: 20/21 quality
// set, 16/16 tests, real-model screenshots). The LIVE vault still uses a hosted model until the switch-over (his yes). No client, country, domain,
// party, language or jurisdiction detail. Sample data only; the live instance holds real dispute evidence.
export const metadata: Metadata = withShare({
  title: "Legal case vault: evidence you can find, prove and control | Kortex",
  description:
    "A secure evidence vault for a legal dispute: sealed read-only evidence, case-by-case documents, passkey sign-in, invite-only access, in two languages. Built and in use on a real legal matter.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://kortexconsulting.com/work/legal-case-vault" },
});

const D: WorkData = {
  area: "Legal & documents",
  title: "Dispute evidence you can find in seconds, prove unaltered, and control who sees.",
  label: "Built and in use on a real legal matter. Names and data withheld.",
  lede:
    "A secure evidence vault for a legal dispute. Mailboxes and drives from several people are sealed into one read-only copy, organized case by case, searchable in plain language, in two languages, and open only to the people invited in.",
  friction: [
    "Our dispute evidence is spread across several people's mailboxes and drives, in two languages.",
    "The lawyers keep asking for “that email”, and nobody can find it fast, prove it is unaltered, or say who has seen it.",
  ],
  flow: <Flow spec={{
    id: "wlv",
    tag: "Workflow diagram · sample data",
    inLabel: "Sealed, read-only",
    inputs: [["mailboxes", "mail"], ["drives", "box"], "a plain-language question"],
    auto: ["Copies without changing the originals", "Fingerprints each item", "Keeps each case on its own page"],
    ai: ["Turns the question into search filters", "Suggests a description for new evidence"],
    check: { by: "a rule", cap: "Counts come from the sealed copies, not the AI" },
    ready: { pill: "found", out: "What the lawyers see is what was collected", gain: "Found in seconds, proven unaltered." },
    held: { pill: "nothing matches", out: "The page says so instead of filling the gap." },
  }} />,
  checkStep: 2,
  steps: [
    { t: "Evidence is sealed, read-only", d: "Mailboxes and drives are copied without changing the originals. Each item is fingerprinted, and the vault opens its copy read-only, so what the lawyers see is what was collected." },
    { t: "Each case has its own page", d: "Deadlines, open items to answer and attach, the case's files and its evidence sets, kept case by case rather than in one shared pile." },
    { t: "Ask the evidence in plain language", d: "AI turns the question into search filters. The counts and emails on screen come from the sealed copies, not from the AI. When nothing matches, the page says so instead of filling the gap." },
    { t: "Add new evidence the same way", d: "Upload, fingerprint, then describe it yourself or accept a suggested description." },
    { t: "Research stays labelled as research", d: "Legal research uses web search limited to a list of sources chosen for the matter, and the results are marked as research, separate from evidence." },
    { t: "Two languages, one switch", d: "The whole interface switches between the two languages the team works in." },
    { t: "Passkey sign-in, invite-only", d: "No passwords: Face ID, Touch ID, Windows Hello or a security key, tied to this site so it can't be phished. Entry is by a one-time owner invite or an access request the owner approves. Removing a person ends their sessions at once, and views and downloads are logged." },
  ],
  panel: {
    app: "Case vault",
    company: "fictional matter",
    screens: [
      {
        tab: "Sign in", title: "Sign in with your passkey", sub: "Invite-only · no passwords",
        rows: [
          { k: "Use Face ID, Touch ID or a security key", tag: "passkey", tone: "hi" },
          { k: "Invite from the matter owner", v: "valid 72 h", tag: "one-time" },
          { k: "No invite? Request access", tag: "owner approves", tone: "dim" },
        ],
      },
      {
        tab: "Case", title: "Matter 26-031 · Fenwick Tiles v. Ostrander Supply", sub: "Case overview",
        rows: [
          { k: "Witness statements due", v: "14 Jan", tag: "deadline", tone: "hi" },
          { k: "Answer: date of first delivery complaint", tag: "open item", tone: "warn" },
          { k: "Evidence set A · sales mailbox", v: "sealed" },
          { k: "Evidence set B · shared drive", v: "sealed" },
        ],
      },
      {
        tab: "Ask", title: "“Emails about cracked tiles before March”", sub: "Filters: keyword “cracked” · before 1 Mar · sets A, B",
        rows: [
          { k: "Found in the sealed copies", v: "14 emails", tone: "hi" },
          { k: "Earliest: 3 Feb · Warehouse lead to Sales", tag: "set A" },
          { k: "Attachment: inspection-photos.zip", tag: "fingerprinted" },
        ],
        note: "Counts and emails come from the sealed copies, not from the AI.",
      },
      {
        tab: "Add evidence", title: "Add evidence · delivery-log-feb.pdf", sub: "Uploaded and fingerprinted",
        rows: [
          { k: "Fingerprint", v: "9f3c…a41e", tag: "recorded", tone: "hi" },
          { k: "Suggested description", v: "February delivery log, warehouse 2" },
          { k: "Your description", tag: "optional", tone: "dim" },
        ],
        act: { ok: "Accept description", who: "You decide" },
      },
      {
        tab: "Second language", title: "Matter 26-031 · Case overview", sub: "The same screen in the team's second language",
        rows: [
          { k: "Interface language", v: "second language", tag: "one switch", tone: "hi" },
          { k: "Deadlines, open items, evidence sets", v: "same records" },
          { k: "Counts and emails", v: "from the sealed copies" },
        ],
        note: "Every screen switches language; the evidence underneath stays the same.",
      },
    ],
  },
  forYou: [
    "Evidence from many mailboxes and drives in one place, organized case by case",
    "The lawyers find “that email” by asking for it, and see where it came from",
    "What was collected stays as it was collected, and you can show it",
    "Only invited people get in, with no passwords to steal or share",
    "Both languages your team works in, in the same system",
  ],
  areas: [
    { label: "Legal & documents", slug: "legal" },
    { label: "Team knowledge", slug: "knowledge" },
  ],
  industries: [
    { label: "Legal", slug: "legal" },
    { label: "Accounting firms", slug: "accounting" },
    { label: "Business operations", slug: "operations" },
  ],
  status:
    "Built and in use on a real legal matter. Names and data withheld. The next version is built and tested on sample data: the AI runs on a model inside our own infrastructure, so documents never leave it, and every file and index is encrypted. Switching the live vault over is next; until then its AI steps use a hosted model. Counts and results always come only from the sealed copies.",
  shotsNote: "Screenshots of the system itself, filled with a fictional firm and fictional cases. No real names, matters or figures.",
  shots: [
    { src: "/work/legal-case-vault/02_overview.png", alt: "Vault overview: deadlines, open items, cases and sealed evidence", caption: "Overview: every deadline, open item and case in one place, with the evidence sealed." },
    { src: "/work/legal-case-vault/03_case_page.png", alt: "A case page with where it stands, strongest points, next moves and deadlines", caption: "One case: where it stands, the strongest points, what to ask counsel, what is missing." },
    { src: "/work/legal-case-vault/04_ask_the_evidence.png", alt: "Ask the evidence: a question turned into filters, results from the sealed copies", caption: "Ask in plain language. The AI, running on a private server in the next version, only sets the filters; every result comes from the sealed copies." },
    { src: "/work/legal-case-vault/05_protection_status.png", alt: "Protection page: local model running, every stored file and index encrypted, passkey sign-in", caption: "Protection (next version): the AI model runs on a private server, and every stored file and search index is encrypted on the data itself." },
    { src: "/work/legal-case-vault/01_login.png", alt: "Passkey sign-in", caption: "Sign in with a passkey: face, fingerprint or security key. No passwords." },
  ],
  buildable: [
    "AI that runs on a model inside your own infrastructure, so documents never leave it",
    "An encrypted vault, with keys you hold",
    "Your own list of research sources, jurisdictions and languages",
    "Matter-by-matter access so a person sees only the cases they are on",
  ],
};

export default function LegalCaseVaultWork() {
  return <WorkPage d={D} />;
}
