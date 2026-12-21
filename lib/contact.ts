import { z } from "zod";

export const topics = ["Job opportunity", "Cloud or DevOps project", "Other"] as const;
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(100, "Use 100 characters or fewer.").regex(/^[^\r\n]*$/, "Enter your name on one line."),
  email: z.string().trim().max(254).pipe(z.email("Enter a valid email address.")),
  topic: z.enum(topics, { error: "Select a topic." }),
  message: z.string().trim().min(10, "Write at least 10 characters.").max(2000, "Use 2,000 characters or fewer."),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactState = {
  status: "idle" | "invalid" | "draft" | "sent" | "error";
  message?: string;
  draft?: string;
  errors?: Partial<Record<keyof ContactInput, string[]>>;
};

export function draftLink(to: string, input: ContactInput) {
  const body = `${input.message}\n\n${input.name}\n${input.email}`;
  return `mailto:${to}?subject=${encodeURIComponent(input.topic)}&body=${encodeURIComponent(body)}`;
}

export function contactConfiguration() {
  const { RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL, UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN } = process.env;
  return RESEND_API_KEY && CONTACT_FROM_EMAIL && CONTACT_TO_EMAIL && UPSTASH_REDIS_REST_URL && UPSTASH_REDIS_REST_TOKEN
    ? { apiKey: RESEND_API_KEY, from: CONTACT_FROM_EMAIL, to: CONTACT_TO_EMAIL, redisUrl: UPSTASH_REDIS_REST_URL, redisToken: UPSTASH_REDIS_REST_TOKEN }
    : undefined;
}
