import type { Metadata } from "next";
import { withShare } from "@/lib/v1-share";
import { SolutionArea, type SolutionAreaProps } from "@/components/v1/solution-area";
import "../../home-v2.css";
import "../solutions.css";

// Solutions · Legal & documents (SITE_V3_PLAN.md, 3 Dec 2026). Claims come only from
// research-2026-12-03/WORK_INVENTORY.md §1 and §2 and MAUJI_FOR_CUSTOMERS.md #5, #6 and #23. The case vault
// is labelled "In use on a real legal matter. Names and data withheld." NOT claimed: local AI or
// "data never leaves" (the vault's AI steps call a hosted model) and encryption at rest (no code found);
// both are offered only as what we can build. Sign-in is described as passkeys, not "two-step". No client,
// country, language pair or domain is named.
// #built (6 Dec 2026): the old /work/legal-case-vault page, merged here. Its status carries the next version (local
// model + data-level encryption, built and proven on sample data); the LIVE vault still uses a hosted model until the
// switch-over. Lines already said in the pains are not repeated: those steps keep only their title.
export const metadata: Metadata = withShare({
  title: "Legal and Documents | What We Solve and What We Built | Kortex",
  description:
    "Case documents copied read-only and searchable in plain language, contract answers that quote the clause, and access you control, with the evidence vault we built. In use on a real legal matter.",
  alternates: { canonical: "https://kortexconsulting.com/solutions/legal" },
});

const DATA: SolutionAreaProps = {
  area: "Legal & documents",
  title: "Find the evidence in seconds.",
  accent: "Know who has seen it.",
  lede:
    "We build AI + Automation for confidential work: case documents copied read-only and searchable in plain language, contract answers that quote the clause, and sign-in and access that you control.",
  screen: { shot: "/work/legal-case-vault/04_ask_the_evidence.png", alt: "A plain question turned into filters over sealed evidence copies" },
  flow: {
    id: "legal",
    tag: "Workflow diagram · sample data",
    inLabel: "Where the evidence is",
    inputs: [["mailboxes", "mail"], ["drives", "box"], "a plain-language question"],
    auto: ["Copies mailboxes and drives read-only", "Fingerprints each document", "Shows counts and emails from the copies, not from the AI"],
    ai: ["Turns a plain-language question into search filters"],
    check: { by: "you", cap: "You decide what goes in" },
    ready: { pill: "found", out: "The email the lawyers asked for", gain: "You can show it is the one that was collected." },
    held: { pill: "nothing matches", out: "The page says so." },
  },
  pains: [
    {
      h: "Our evidence is spread across mailboxes and drives.",
      ctx: "The lawyers ask for that email, and nobody can find it fast or show it hasn't changed.",
      auto: "Mailboxes and drives are copied read-only and fingerprinted, so you can show a document is the one that was collected.",
      ai: "Turns a plain-language question into search filters. The counts and emails you see come from the read-only copies, not from the AI. If nothing matches, the page says so.",
      you: "You decide what goes in. New evidence is fingerprinted on upload, and you describe it or accept a suggested description.",
    },
    {
      h: "Nobody can find what we agreed to in that contract.",
      ctx: "Obligations, deadlines and renewal terms live in PDFs nobody reopens.",
      auto: "Deadlines and open items kept per matter, next to its files and evidence.",
      ai: "Answers about a contract quote the clause they came from, and say so when the document can't back an answer.",
      you: "A lawyer reads the clause before anything is relied on.",
    },
    {
      h: "We can't have client files going into someone's personal AI.",
      ctx: "Staff will use AI anyway. The question is whether it is yours, under your rules.",
      auto: "Invite-only entry, sessions that expire, access removed at once when someone leaves, and a log of each view and download.",
      ai: "Runs on the model you approve, under your rules.",
      you: "The owner approves who gets in and decides which work AI may touch at all.",
    },
    {
      h: "Research takes hours, and half the sources aren't ones we would cite.",
      ctx: "General AI search mixes official sources with blogs and forums.",
      auto: "Searches limited to an allowlist of official government and legal sources.",
      ai: "Summarizes what it finds, labeled as research, with the links.",
      you: "Lawyers decide what gets cited.",
    },
  ],
  built: {
    title: "Dispute evidence you can find in seconds, prove unaltered, and control who sees.",
    label: "Built and in use on a real legal matter. Names and data withheld.",
    lede:
      "A secure evidence vault for a legal dispute. Mailboxes and drives from several people are sealed into one read-only copy, organized case by case, searchable in plain language, in two languages, and open only to the people invited in.",
    steps: [
      { t: "Evidence is sealed, read-only" },
      { t: "Each case has its own page" },
      { t: "Ask the evidence in plain language" },
      { t: "Add new evidence the same way" },
      { t: "Research stays labeled as research" },
      { t: "Two languages, one switch", d: "The whole interface switches between the two languages the team works in." },
      { t: "Passkey sign-in, invite-only", d: "No passwords: Face ID, Touch ID, Windows Hello or a security key, tied to this site so it can't be phished. Entry is by a one-time owner invite or an access request the owner approves." },
    ],
    forYou: [
      "Evidence from many mailboxes and drives in one place, organized case by case",
      "The lawyers find “that email” by asking for it, and see where it came from",
      "What was collected stays as it was collected, and you can show it",
      "Only invited people get in, with no passwords to steal or share",
      "Both languages your team works in, in the same system",
    ],
    status:
      "The next version is built and tested on sample data: the AI runs on a model inside our own infrastructure, so documents never leave it, and every file and index is encrypted. Switching the live vault over is next; until then its AI steps use a hosted model.",
    buildable: [
      "Your own list of research sources, jurisdictions and languages",
      "Matter-by-matter access so a person sees only the cases they are on",
    ],
    shotsNote: "Screenshots of the system itself, filled with a fictional firm and fictional cases. No real names, matters or figures.",
    shots: [
      { src: "/work/legal-case-vault/02_overview.png", alt: "Vault overview: deadlines, open items, cases and sealed evidence", caption: "Overview: every deadline, open item and case in one place, with the evidence sealed." },
      { src: "/work/legal-case-vault/03_case_page.png", alt: "A case page with where it stands, strongest points, next moves and deadlines", caption: "One case: where it stands, the strongest points, what to ask counsel, what is missing." },
      { src: "/work/legal-case-vault/04_ask_the_evidence.png", alt: "Ask the evidence: a question turned into filters, results from the sealed copies", caption: "Ask in plain language. The AI, running on a private server in the next version, only sets the filters; every result comes from the sealed copies." },
      { src: "/work/legal-case-vault/05_protection_status.png", alt: "Protection page: local model running, every stored file and index encrypted, passkey sign-in", caption: "Protection (next version): the AI model runs on a private server, and every stored file and search index is encrypted on the data itself." },
      { src: "/work/legal-case-vault/01_login.png", alt: "Passkey sign-in", caption: "Sign in with a passkey: face, fingerprint or security key. No passwords." },
    ],
  },
  caps: [
    { name: "Shared rooms with members-only files", what: "Answers run under each person's own access; outside guests get a named sponsor and an end date.", st: "tested" },
    { name: "Each client's information kept apart", what: "Work in one client's space doesn't inform another's, and an answer shows which spaces it drew on.", st: "running" },
  ],
  statusKey: [
    "Client work, name withheld: built and tested on copies with sample companies.",
    "Client work, name withheld: in use.",
  ],
  // Later items: NEW frictions from research-2026-12-03/industries/SYNTHESIS.md, not built yet.
  build: [
    ["AI that runs on your own servers", "A model hosted on your infrastructure, so case documents don't leave it."],
    ["An encrypted vault", "Evidence and documents kept in an encrypted vault, with keys you hold."],
    ["Contract obligations with the clause", "Deadlines, renewals and obligations pulled from contracts, each with its source clause and a confidence."],
    ["Deadlines from the document to the calendar", "Due dates taken from the source document, confirmed by a lawyer, with a named owner and a backup."],
    ["Records requests tracked to complete", "What was requested, what came back and what is still missing, with follow-ups drafted for a person to send."],
    ["Matter updates, approved before they go", "Status updates drafted from the work actually done on the matter, sent only after a person approves them."],
    ["Your client inside the matter room", "A client or co-counsel invited into a room with their own limited assistant."],
  ],
  work: [
    ["/solutions/knowledge#built", "Team rooms", "Need-to-know rooms where answers respect each person's access."],
  ],
  parts: [
    ["/ai-agent-development", "Custom AI + Automation", "How we build a system around your data."],
    ["/ai-employee", "What AI can safely handle", "And what should stay with a lawyer."],
    ["/ai-receptionist", "Calls and bookings", "So a new client reaches a person or a booking."],
  ],
  industries: [
    ["/industries/legal", "Legal"],
    ["/industries/accounting", "Accounting firms"],
    ["/industries/operations", "Business operations"],
  ],
  extra: (
    <section className="sec" style={{ paddingBottom: 0 }}>
      <div className="wrap">
        <p className="kx-eyebrow">Straight about confidentiality</p>
        <h2>Where your documents go, in plain words.</h2>
        <p className="sub">In the case vault we built, AI can be switched off entirely. If your documents must not leave your own servers, we build the system to run its AI there, and we encrypt stored files when your matter calls for it. Where your data lives, and whether any model may learn from it, is agreed in writing before we start.</p>
      </div>
    </section>
  ),
};

export default function LegalPage() {
  return <SolutionArea {...DATA} />;
}
