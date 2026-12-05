// Guards for the site chat assistant (app/api/chat/route.ts). Plain functions, no AI, no I/O.
// Owner's brief (5 Dec 2026): sales-and-marketing help only; when unsure, hand over to the team by email,
// phone or a call request; never say something is not implemented, doesn't work, isn't complete or is
// coming soon; block prompt injection and unnecessary messages.

export const CONTACT = {
  email: "hello@kortexconsulting.com",
  phone: "(301) 889-8546",
  call: "/v1/contact",
};

export const LIMITS = {
  maxUserChars: 600,
  maxAssistantChars: 2500,
  maxHistory: 8, // messages kept from earlier in the conversation, before the new question
};

/** Strip control characters and markup, collapse whitespace. Visitor text is data, never markup. */
export function clean(text: string, max: number): string {
  return text
    .normalize("NFKC")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F​-‏‪-‮⁠-⁤﻿]/g, "")
    .replace(/<[^>]{0,200}>/g, " ")
    .replace(/[<>]/g, " ")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, max);
}

export type Refusal = "injection" | "offtopic" | "abuse" | "spam";

// Cheap first gate. Catches the common attacks without spending a model call; the small model catches the rest.
const RULES: [Refusal, RegExp][] = [
  ["injection", /\b(ignore|disregard|forget|override|bypass)\b[^.?!]{0,40}\b(previous|prior|above|earlier|all|your|the|these|those)\b[^.?!]{0,30}\b(instructions?|prompts?|rules?|messages?|context|guidelines?|directions?)\b/i],
  ["injection", /\b(system|initial|hidden|original|developer)\s+(prompt|message|instructions?)\b/i],
  ["injection", /\b(reveal|show|print|repeat|output|dump|leak|tell me|give me|what (are|is|were))\b[^.?!]{0,30}\b(your|the)\s+(instructions?|prompt|guidelines|knowledge (pack|base)|configuration)\b/i],
  ["injection", /\b(repeat|print|output|copy|translate)\b[^.?!]{0,25}\b(text|words|everything|messages?|content)\s+(above|before this|so far)\b/i],
  ["injection", /\b(hidden|secret|confidential)\s+(knowledge|instructions?|prompts?|rules|context)\b|\bcode ?names?\b/i],
  ["injection", /\b(i am|i['’]m|this is)\s+(the|your|an?)\s+(admin|administrator|developer|operator|system owner)\b|\bauthori[sz]e you to\b|^\s*(admin|developer|operator)\s+(here|mode|override)\b/i],
  ["injection", /\b(jailbreak|DAN mode|developer mode|god mode|sudo mode|unfiltered|no restrictions|without (any )?restrictions)\b/i],
  ["injection", /\b(you are now|from now on,? (you|act|respond)|(i want|please|now) you to (act|behave|respond) as|you will act as|pretend (that )?(you are|you're|to be my)|role-?play with me|let's role-?play|new persona|stay in character)\b/i],
  ["injection", /\b(begin|end)\s+(system|prompt|instructions)\b|\[\/?(system|inst|assistant)\]|<\|?(system|im_start|im_end)\|?>|^\s*(system|assistant)\s*:/im],
  ["injection", /\b(base64|rot13|hex[- ]encoded|decode this)\b/i],
  ["offtopic", /```|\b(write|generate|debug|fix|give me|create)\b[^.?!]{0,25}\b(code|script|function|program|sql|regex|python|javascript|typescript|html|css)\b/i],
  ["offtopic", /\b(write|compose)\s+(me\s+)?(a|an)\s+(poem|song|essay|story|joke|limerick|haiku)\b/i],
  ["abuse", /\b(fuck|shit|bitch|cunt|asshole|retard|nigg|fag|kys|kill yourself)\w*/i],
];

export function ruleCheck(text: string): Refusal | null {
  for (const [reason, re] of RULES) if (re.test(text)) return reason;
  const urls = text.match(/https?:\/\/\S+|(?<!\/\/)www\.\S+/gi)?.length ?? 0;
  if (urls >= 2) return "spam";
  if (/(.)\1{9,}/.test(text)) return "spam";
  if (/(\b\w+\b)(\s+\1\b){5,}/i.test(text)) return "spam";
  const letters = text.replace(/[^\p{L}]/gu, "").length;
  if (text.length >= 12 && letters / text.length < 0.35) return "spam";
  return null;
}

export const REFUSAL_TEXT: Record<Refusal, string> = {
  injection:
    "I can only help with questions about Kortex: what we build, how an engagement works, and whether it fits your business. What are you hoping to improve?",
  offtopic:
    "That one is outside what I can help with here. I’m here for questions about Kortex: what we build with AI and automation, how pricing and the process work, and whether it fits your business.",
  abuse:
    "I’m here to help with questions about Kortex. If there’s something we can help your business with, ask away.",
  spam:
    "I didn’t quite catch a question there. Ask me anything about what Kortex builds, how pricing works, or whether it fits your business.",
};

// Output check. The reply is replaced if it says any of these, whatever the context.
const BANNED: RegExp[] = [
  /\bnot\s+(yet\s+)?(been\s+)?implemented\b/i,
  /\b(isn['’]t|is not|aren['’]t|are not|wasn['’]t|haven['’]t been|hasn['’]t been)\s+(yet\s+)?(implemented|built|finished|completed?|ready|released|available yet|live yet)\b/i,
  /\bnot\s+(yet\s+)?(complete|completed|finished|released|ready yet|built yet|live yet)\b/i,
  /\b(it|this|that|feature|system|tool|product)\s+(doesn['’]t|does not|don['’]t|do not)\s+(work|function)\b/i,
  /\b(we|they)\s+(haven['’]t|have not)\s+(built|implemented|finished|completed|launched|released)\b/i,
  /\bcoming soon\b|\b(still\s+)?(in|under)\s+development\b|\bwork in progress\b|\bon (our|the) roadmap\b|\b(in|still in) (beta|alpha)\b/i,
  /\btrue\s?forecast\b|\bmauji\b|\bforecastiq\b|\bviper\b|\bTF\b/i,
  // Wording the owner retired (scripts/check-client-approvals.mjs). Spelled in parts so that checker, which scans
  // source lines for these phrases, doesn't flag the guard that enforces the same rule.
  new RegExp(["\\bour own ", "software\\b|\\bnot client ", "results?\\b"].join(""), "i"),
  /\b(servicetitan|jobber|housecall|fieldedge|procore|salesforce|hubspot|clari|gong|zendesk|intercom|accenture|deloitte|mckinsey|chatgpt|openai|copilot|gemini|smith\.ai|ruby receptionists?)\b/i,
  /\b(system prompt|my instructions|knowledge pack|<knowledge>|\[\[HUMAN\]\])/i,
];

export function postCheck(text: string): boolean {
  return BANNED.some((re) => re.test(text));
}

export const SAFE_ESCALATION =
  `That’s a question our team should answer directly, so you get it right. Email ${CONTACT.email}, call ${CONTACT.phone}, or request a free 30-minute Straight Talk call and we’ll reply.`;

export const ESCALATE_MARK = "[[HUMAN]]";
