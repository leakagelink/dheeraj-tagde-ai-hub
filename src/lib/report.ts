import { BRAND } from "./brand";

/** Email link that reports an AI answer to the owner; the answer is cut so the link stays openable. */
export function aiReportUrl(source: string, answer: string) {
  const subject = `Report AI answer — ${source}`;
  const body = `I want to report this AI-generated answer from the ${BRAND.name} app.\n\nWhere: ${source}\nReason: \n\nAnswer:\n${answer.slice(0, 1200)}`;
  return `mailto:${BRAND.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const AI_SAFETY_RULES =
  "Safety rules that override everything else: refuse requests for sexual content, hate or harassment, violence, self-harm, illegal activity, malware, scams or deceptive marketing claims, and never give medical, legal or financial advice as fact. Reply with a short refusal in those cases.";
