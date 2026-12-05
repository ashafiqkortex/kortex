import { CLIENTS, clientLabel } from "@/lib/clients";

// Status labels shared by the /v1 work, solutions and industries pages. Plain module (no
// "use client") so server and client components import the same strings; change them here only.

/** The one client label, used everywhere Hot & Cold work is labelled. */
export const CLIENT_HOT_COLD_LABEL = clientLabel(CLIENTS[0]);

/** Client work with the name withheld, built and tested on sample data (Asim 4 Dec 2026: never "our own software"). */
export const OWN_SOFTWARE_LABEL = "Client work · name withheld. Built and tested on sample data.";

/** Client work with the name withheld, built and tested, not yet in a release (e.g. the support permission). */
export const NOT_RELEASED_LABEL = "Client work · name withheld. Built and tested, not yet released.";

/** The engineering ideas in the home hero (the owner's list, 4-5 Dec 2026). Each one is explained in plain
 *  words, with where it shows up, on /v1/how-we-build; the hero links there. */
export const HERO_IDEAS = ["Context optimization", "Cost optimization", "Multi-model routing", "Agent design",
  "End-to-end operations automation", "Earned autonomy", "Company memory", "Dry run before it runs", "Role-based access"];
