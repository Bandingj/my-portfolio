"use server";

import { headers } from "next/headers";
import { createHash } from "node:crypto";
import { contactConfiguration, contactSchema, draftLink, type ContactState } from "@/lib/contact";
import { person } from "@/lib/portfolio";

const rateScript = "local n = redis.call('INCR', KEYS[1]); if n == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]) end; return n";

export async function submitContact(_previous: ContactState, form: FormData): Promise<ContactState> {
  const parsed = contactSchema.safeParse({
    name: form.get("name"), email: form.get("email"), topic: form.get("topic"), message: form.get("message"),
  });
  if (!parsed.success) return { status: "invalid", errors: parsed.error.flatten().fieldErrors, message: "Check the highlighted fields." };

  const configuration = contactConfiguration();
  const draft = draftLink(person.email, parsed.data);
  if (!configuration) return { status: "draft", draft, message: "Your email draft is ready." };
  if (form.get("website")) return { status: "error", draft, message: "Use the email link to contact me directly." };

  try {
    const requestHeaders = await headers();
    const clientIp = process.env.VERCEL ? requestHeaders.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() : undefined;
    const clientKey = clientIp ? createHash("sha256").update(clientIp).digest("hex") : "shared";
    const rate = await fetch(configuration.redisUrl, {
      method: "POST",
      headers: { Authorization: `Bearer ${configuration.redisToken}`, "Content-Type": "application/json" },
      body: JSON.stringify(["EVAL", rateScript, 1, `portfolio:contact:${clientKey}`, 600]),
      signal: AbortSignal.timeout(6000),
    });
    if (!rate.ok) throw new Error("Rate service unavailable");
    const { result } = await rate.json();
    if (typeof result !== "number") throw new Error("Invalid rate response");
    if (result > (clientIp ? 5 : 20)) return { status: "error", draft, message: "Too many messages. Try again in a few minutes or open an email draft." };

    const { topic, name, email, message } = parsed.data;
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${configuration.apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: configuration.from, to: [configuration.to], reply_to: email, subject: `Portfolio inquiry: ${topic}`, text: `${name} <${email}>\n\n${message}` }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error("Delivery service unavailable");
    return { status: "sent", message: "Your message was sent." };
  } catch {
    return { status: "error", draft, message: "The message could not be sent. You can open an email draft instead." };
  }
}
