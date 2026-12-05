import { CLIENTS, clientLabel } from "@/lib/clients";

// Status labels shared by the /v1 work, solutions and industries pages. Plain module (no
// "use client") so server and client components import the same strings; change them here only.

/** The one client label, used everywhere Hot & Cold work is labelled. */
export const CLIENT_HOT_COLD_LABEL = clientLabel(CLIENTS[0]);

/** Client work with the name withheld, built and tested on sample data (Asim 4 Dec 2026: never "our own software"). */
export const OWN_SOFTWARE_LABEL = "Client work · name withheld. Built and tested on sample data.";

/** Client work with the name withheld, built and tested, not yet in a release (e.g. the support permission). */
export const NOT_RELEASED_LABEL = "Client work · name withheld. Built and tested, not yet released.";
