/** Known non-bug console errors. Match by message and optional source URL; document why. */
export type ConsoleErrorRule = {
  message: string | RegExp;
  url?: string | RegExp;
  reason: string;
};

export const knownConsoleErrors: ConsoleErrorRule[] = [
  {
    message: "status of 401",
    url: /\/api\/auth\/sign-in$/,
    reason: "Invalid credentials return 401 (SI-002)",
  },
  {
    message: "status of 400",
    url: /\/api\/auth\/sign-up$/,
    reason: "Sign up validation error returns 400 (SU-002)",
  },
  {
    message: "status of 409",
    url: /\/api\/auth\/sign-up$/,
    reason: "Duplicate email on sign up returns 409 (SU-002)",
  },
  {
    message: "status of 404",
    url: /\/api\/courses\/[\w-]+\/students$/,
    reason: "Adding unknown student email returns 404 (AC-005)",
  },
  {
    message: "status of 400",
    url: /\/api\/courses\/[\w-]+\/attachments$/,
    reason: "Rejected file extension or size returns 400 (FL-004)",
  },
  {
    message: "status of 413",
    url: /\/api\/courses\/[\w-]+\/attachments$/,
    reason: "File over upload limit returns 413 (FL-004)",
  },
  {
    message: "status of 400",
    url: /\/api\/courses\/[\w-]+\/reviews\/[\w-]+$/,
    reason: "Revision without comment returns 400 (HW-002)",
  },
  {
    message: "status of 404",
    url: /\/learn\/[\w-]+\/[\w-]+$/,
    reason: "Draft chapter is shown as not found page (CH-006)",
  },
  {
    message: "status of 404",
    url: /^https?:\/\/[^/]+\/courses\/[\w-]+$/,
    reason: "Draft course is shown as not found page (CT-005)",
  },
];

function matches(pattern: string | RegExp, value: string): boolean {
  if (typeof pattern === "string") return value.includes(pattern);

  pattern.lastIndex = 0;
  return pattern.test(value);
}

export function matchesRule(rule: ConsoleErrorRule, text: string, url: string): boolean {
  return matches(rule.message, text) && (!rule.url || matches(rule.url, url));
}
