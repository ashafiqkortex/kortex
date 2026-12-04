// One approval record per real client. Every client mention on the site must be covered here.
// scripts/check-client-approvals.mjs fails if a page names, quotes or shows a client beyond what is approved.
// Anything not approved is described instead as `withheld` (industry, region · name withheld).

export type ClientApproval = {
  name: string;          // exactly as written on the site
  withheld: string;      // wording to use where the name is not approved
  approved: { name: boolean; quotes: boolean; photos: boolean; screens: boolean; figures: boolean };
  /** Strings that must never appear on the site (web addresses, staff names, customers). */
  never: string[];
  /** Folders under public/ holding this client's screenshots. */
  screenFolders: string[];
  decided: string;       // who decided what, and when
};

export const CLIENTS: ClientApproval[] = [
  {
    name: "Hot & Cold",
    withheld: "A commercial mechanical contractor in Maryland · name withheld",
    approved: { name: true, quotes: true, photos: false, screens: true, figures: true },
    never: ["hotcoldcorporation", "app.hotcold", "hotandcoldcorp"],
    screenFolders: ["work/field-operations"],
    decided: "Name + quotes approved by the client (quotes 24 Aug 2026). Screens with their logo approved by Asim 4 Dec 2026; their web address never shown. Photos not yet supplied.",
  },
];

export const clientLabel = (c: ClientApproval) => (c.approved.name ? `Client work · ${c.name}` : `Client work · ${c.withheld}`);
