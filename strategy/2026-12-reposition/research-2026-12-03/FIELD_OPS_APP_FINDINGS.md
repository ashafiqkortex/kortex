# Field-operations app (client work, union mechanical contractor): what it does today (read 3 Dec 2026)

Read-only walk of the live app plus its own in-app User Guide and the Aug 2026 roadmap
(use-cases/hot-and-cold/ROADMAP.md). No web address, no employee names, wages or customer names recorded here.

## Screens (office web portal)
Overview (revenue, receivables, margin, top jobs, expense breakdown; tabs Revenue / Operations / Customers / Employees),
Service Calls (board Open > Assigned > In Progress > Completed > Paid), Projects, Customers (with Equipment tab),
Timesheets (week view, "on behalf of"), Service Tickets (list + pipeline), Invoices, Employees, Fleet & Fuel (map, fuel
usage), Union Fringe Reports, Roles (permissions), Settings, User Guide (kept current in the app).

## Field phone app
Jobs (today's jobs), Hours (weekly timesheet), Team + Projects (supervisors only), Me. Email/phone code then 4-digit PIN.

## The flow, end to end (LIVE)
1. Office logs a service call: customer picked from the QuickBooks list (client then job, so the right contract is billed),
   problem in the customer's words, address picked from suggestions (correct job site), priority + source.
2. Assign one or more people; the job appears at once on each phone; ONE service ticket is created automatically
   (office and field edit the same ticket, never two copies).
3. Technician opens the job as the familiar paper ticket. Picks the machine from the customer's equipment list: type,
   model, serial fill themselves, and what was done last time shows before work starts. Unknown machine typed in is
   added to the customer's list automatically. Matching by serial ignores dashes/spaces/case; a vague "chiller" is
   left alone rather than guessed (a wrong guess would merge two machines' histories).
4. Fill by Voice: speak on any descriptive field, in any language; it writes the field in English. Model and serial
   numbers stay typed (one wrong character matters).
5. Photos and receipts as they go (receipts filed apart, never reach the customer). Customer signs on the phone;
   date/time stamped. Save any time.
6. Forward to office answering three questions (fully complete? anything left? ready to invoice?), to a NAMED person,
   or hand off to another technician with all work intact. Office can send back with a note; it reappears on the phone.
7. Office reviews: Draft > Submitted > Reviewed > Entered in QuickBooks > Invoiced > Paid. Edits are logged (who, when).
   Customer rate is typed per labour line; the system REFUSES to mark invoiced while any line has no rate (before
   this, an untouched ticket billed the customer exactly what the job cost). A deliberate 0 is allowed.
8. PO coverage per ticket: covered / billed extra / not decided (kept separate so unreviewed work is never silently
   billed as extra); the project shows the totals and an amber count of undecided tickets.
9. Weekly hours on the phone (deadline Monday 7:00 shown with time left), approved in the portal for payroll.
10. Union fringe: monthly fringeable hours and fringe owed per employee, reconciled against the QuickBooks figure,
    with the difference and likely reasons listed (vacation hours, mid-month rate change, unapproved entries).
    Export as CSV or for the union portal. Hours are classified by contract, shift window, holiday calendar and the
    week's hours at the moment they are logged.
11. Roles: six roles, tick-boxes enforced everywhere (untick invoices and the figures vanish from every page).
    A supervisor sees crew hours, never pay; no customer page shows what a technician is paid. Owner always has access.

## QuickBooks (IMPORTANT for site claims)
Reads customers and jobs from QuickBooks (one way). Writes NOTHING to QuickBooks, at the client's request; invoices
are raised in QuickBooks by the office from the reviewed ticket. Invoice read-back not built yet.
=> Asim 3 Dec: two-way sync is in development, launch upcoming; "two-way" / "both directions" may be claimed.

## Built, running on representative data until the client supplies accounts
Fleet live positions (telematics), fuel-card anomaly detection, sending from the client's own mailbox.

## Designed / proposed, not live (may only appear as "what we can build")
AI intake that reads an incoming call or email and fills the service call; paper timesheet and receipt reading
(photo becomes data the tech confirms); certified payroll report (WH-347) from approved hours; multi-union contract
selection; fringe variance explained to the employee, entry and rule; retroactive rate-change replay with back-pay;
offline proof indicator; one-click full data export; payment status read-back; maintenance forecasting from
equipment history; customer portal.
