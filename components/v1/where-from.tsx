"use client";

import { useId, useState } from "react";
import Link from "next/link";

export type WhereFrom = { rows: [string, string][]; more?: [string, string] };

// "Where this comes from" under a proof figure (interactive plan, 6 Dec 2026): date, status and limit inline,
// then the related page. Closed by default; a plain disclosure button.
export function WhereFromToggle({ w }: { w: WhereFrom }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  return (
    <div className="wtc">
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <span aria-hidden="true">{open ? "−" : "+"}</span> Where this comes from
      </button>
      <div id={id} hidden={!open}>
        <dl>{w.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        {w.more && <Link className="wtc-more" href={w.more[0]}>{w.more[1]} →</Link>}
      </div>
    </div>
  );
}
