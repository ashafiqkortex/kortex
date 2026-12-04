import { CLIENTS, clientLabel } from "@/lib/clients";

// Status labels shared by the /v1 work, solutions and industries pages. Plain module (no
// "use client") so server and client components import the same strings; change them here only.

/** The one client label, used everywhere Hot & Cold work is labelled. */
export const CLIENT_HOT_COLD_LABEL = clientLabel(CLIENTS[0]);

/** Work built and tested in our own software. */
export const OWN_SOFTWARE_LABEL = "Built and tested in our own software. Not client results.";

/** Built and tested in our own software, not yet in a release (e.g. the support permission). */
export const NOT_RELEASED_LABEL = "Built and tested in our own software. Not yet released.";
