import type { ReactNode } from "react";
import Link from "next/link";

type S = {
  id: string;
  tab: string;
  label: string;
  title: string;
  problem: string;
  steps: [string, string][];
  proof: string;
  link?: [string, string];
};

const SCEN: S[] = [
  {
    id: "smb",
    tab: "Small business",
    label: "CLIENT RESULT · HOT & COLD, UNION MECHANICAL CONTRACTOR",
    title: "From spreadsheets to one system for the field, payroll and the books.",
    problem: "The owner was the point of contact and the point of failure. Tickets stacked up after every trip, union wage classes were sorted out weeks later in payroll, and the office re-typed timesheets into QuickBooks.",
    steps: [
      ["Find", "We rode along with the crews and sat with the office to see where each ticket stalled."],
      ["Decide", "Plain automation for wage classes and the books. AI only to turn spoken notes and photos into clean entries."],
      ["Build", "Phone tickets that work offline, wage class set as hours go in, invoices to QuickBooks without re-typing."],
      ["Guard", "The office reviews every ticket before it becomes an invoice. Original values are kept through every change."],
    ],
    proof: "Live today. Fleet and fuel tracking: rolling out.",
    link: ["/case-studies/hot-and-cold", "Read the Hot & Cold story →"],
  },
  {
    id: "mid",
    tab: "Mid-market",
    label: "SCENARIO · SAMPLE DATA · A 200-PERSON SERVICES COMPANY",
    title: "One set of facts for finance, sales and operations, with a view for each role.",
    problem: "A 200-person services company. Receivables, the pipeline and project status live in different tools. The forecast says one thing and the buyers’ emails say another. Month-end takes two weeks.",
    steps: [
      ["Find", "We trace three decisions the leadership team makes every week, and where each one waits for data."],
      ["Decide", "Automation joins the systems. AI reads the emails and contracts. People approve anything that touches money or customers."],
      ["Build", "One platform: every figure opens its source document; each deal shows what the buyer actually said; slipping projects show up early."],
      ["Guard", "Each role sees only its own view. The AI drafts; anything it posts to the books waits for a person to approve it."],
    ],
    proof: "The parts this scenario uses are measured on systems we built and run, names withheld, May to November 2026: 19,547 financial figures each linked to its source, and 1,297 date slips in nearly 5 years of task history; in 137 of 272 repeatedly delayed projects, the first move came before the original due date. Client work, names withheld; built and tested.",
  },
  {
    id: "ent",
    tab: "Enterprise",
    label: "SCENARIO · SAMPLE DATA · A MULTI-BRAND HOTEL GROUP",
    title: "Many brands, many teams, one platform, without losing what makes each brand its own.",
    problem: "A hotel group with several brands and hundreds of properties. Each brand has its own team and its own custom-built site. Booking sites take 15 to 25% of every booking they refer, and changing anything means changing it hundreds of times.",
    steps: [
      ["Find", "We map how each brand team publishes content and how a guest gets from curiosity to a confirmed booking."],
      ["Decide", "One shared set of building blocks that each brand styles its own way. Automation for publishing. AI drafts content and guest answers in each language, from content the brand team has approved."],
      ["Build", "A target of three clicks from curiosity to confirmation, with no booking-site detour. Brand teams keep their own look."],
      ["Guard", "Each brand team approves new AI-written content before it goes live. Rollout in batches, starting with 50 properties and two brands, with a per-property rollback in minutes."],
    ],
    proof: "Each batch is measured against the brand’s own baseline before the next one starts.",
  },
];

/** One walk-through, rendered as an ordinary section body (build-menu plan, 6 Dec 2026: the size tabs became
 *  sections a link can land on). The copy is unchanged from the tabs; `flow` is its server-rendered diagram. */
export function Scenario({ id, flow }: { id: "smb" | "mid" | "ent"; flow?: ReactNode }) {
  const s = SCEN.find((x) => x.id === id)!;
  return (
    <div className="hw">
      <p className="mono hw-size">Walk-through · {s.tab}</p>
      <div className="hw-body">
        <div className="hw-main">
          <p className="mono" style={{ color: "var(--teal)", margin: 0 }}>{s.label}</p>
          <h3>{s.title}</h3>
          <p className="sub">{s.problem}</p>
          <ol className="hw-steps">
            {s.steps.map(([k, t]) => (
              <li key={k}><b>{k}</b><span>{t}</span></li>
            ))}
          </ol>
        </div>
        <aside className="hw-side">
          <p className="hw-proof"><span className="mono">PROOF</span>{s.proof}</p>
          {s.link && <Link className="more" href={s.link[0]}>{s.link[1]}</Link>}
        </aside>
      </div>
      {flow}
    </div>
  );
}
