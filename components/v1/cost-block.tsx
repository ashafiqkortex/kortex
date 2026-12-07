import Link from "next/link";
import { HOME } from "./home-v2-links";
import { COST, HOW_LONG, type QA } from "./answers";

// "What does it cost?" and "How long?" where a buyer asks them (interactive plan, 6 Dec 2026): the home's two free
// ways block and each problem page before its last button. Ends in the calculator or the call, not a dead end.
export function CostBlock({ extra = [], chat }: { extra?: QA[]; chat?: React.ReactNode }) {
  return (
    <div className="ct-qa">
      <p className="kx-eyebrow" style={{ marginBottom: 18 }}>Cost, timing and your part</p>
      <dl className="hw-qa">
        {[COST, HOW_LONG, ...extra].map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}
      </dl>
      <div className="ct-acts">
        <Link className="btn" href="/tools/rent-vs-own">Rent vs own calculator</Link>
        <Link className="t" href={HOME.book}>Request a Straight Talk call →</Link>
        {chat}
      </div>
    </div>
  );
}
