export const topics = [
  { value: "sales", label: "Talk to sales" },
  { value: "trial", label: "Start a free trial" },
  { value: "setup", label: "Book a setup call" },
  { value: "callback", label: "Request a call back" },
  { value: "connections", label: "Ask about connections" },
  { value: "plan-starter", label: "Ask about the Starter plan" },
  { value: "plan-growth", label: "Ask about the Growth plan" },
  { value: "plan-business", label: "Ask about the Business plan" },
] as const;

export type Topic = (typeof topics)[number]["value"];

export const isTopic = (value: string | null): value is Topic =>
  topics.some((t) => t.value === value);

export type Channel = "email" | "whatsapp";

export interface Enquiry {
  name: string;
  business: string;
  phone: string;
  email: string;
  topic: Topic;
  message: string;
  channel: Channel;
}

export type Errors = Partial<Record<keyof Enquiry, string>>;

export const emptyEnquiry: Enquiry = {
  name: "",
  business: "",
  phone: "",
  email: "",
  topic: "sales",
  message: "",
  channel: "email",
};

export function validate(v: Enquiry): Errors {
  const errors: Errors = {};
  if (v.name.trim().length < 2) errors.name = "Enter your name.";
  if (v.business.trim().length < 2) errors.business = "Enter your business name.";

  const digits = v.phone.replace(/\D/g, "");
  if (!/^\+?[\d\s()-]+$/.test(v.phone.trim()) || digits.length < 9 || digits.length > 15)
    errors.phone = "Enter a phone number with 9 to 15 digits.";

  const email = v.email.trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    errors.email = "Enter an email address like name@example.com.";
  else if (!email && v.channel === "email")
    errors.email = "Enter your email address so the team can reply.";

  if (v.message.trim().length < 10)
    errors.message = "Add a short message of at least 10 characters.";
  return errors;
}

export const topicLabel = (topic: Topic) => topics.find((t) => t.value === topic)!.label;

export function composeMessage(v: Enquiry) {
  return [
    `${topicLabel(v.topic)}`,
    "",
    v.message.trim(),
    "",
    `Name: ${v.name.trim()}`,
    `Business: ${v.business.trim()}`,
    `Phone: ${v.phone.trim()}`,
    v.email.trim() ? `Email: ${v.email.trim()}` : null,
  ]
    .filter((line) => line !== null)
    .join("\n");
}
