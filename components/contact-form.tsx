"use client";
import { useActionState, useState } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { submitContact } from "@/app/contact/actions";
import { topics, type ContactState } from "@/lib/contact";

const initialState: ContactState = { status: "idle" };
const initialValues = { name: "", email: "", topic: "", message: "" };

export function ContactForm({ directDelivery }: { directDelivery: boolean }) {
  const [values, setValues] = useState(initialValues);
  const [state, formAction, pending] = useActionState(async (previous: ContactState, form: FormData) => {
    const next = await submitContact(previous, form);
    if (next.status === "sent") setValues(initialValues);
    return next;
  }, initialState);
  const errors = state.errors || {};
  const error = (name: keyof NonNullable<ContactState["errors"]>) => errors[name]?.[0];

  return <form className="contact-form" action={formAction} aria-busy={pending}>
    <h2>Send a message</h2>
    {!directDelivery && <p className="form-note">The form prepares a draft in your email app.</p>}
    <div className="form-fields">
      <label>Name <input name="name" value={values.name} onChange={(event) => setValues((current) => ({ ...current, name: event.target.value }))} required minLength={2} maxLength={100} autoComplete="name" aria-invalid={Boolean(error("name"))} aria-describedby={error("name") ? "error-name" : undefined} />{error("name") && <span className="field-error" id="error-name">{error("name")}</span>}</label>
      <label>Email <input name="email" value={values.email} onChange={(event) => setValues((current) => ({ ...current, email: event.target.value }))} type="email" required maxLength={254} autoComplete="email" aria-invalid={Boolean(error("email"))} aria-describedby={error("email") ? "error-email" : undefined}/>{error("email") && <span className="field-error" id="error-email">{error("email")}</span>}</label>
      <label className="full">Topic <select name="topic" required value={values.topic} onChange={(event) => setValues((current) => ({ ...current, topic: event.target.value }))} aria-invalid={Boolean(error("topic"))} aria-describedby={error("topic") ? "error-topic" : undefined}><option value="" disabled>Choose a topic</option>{topics.map((topic) => <option key={topic}>{topic}</option>)}</select>{error("topic") && <span className="field-error" id="error-topic">{error("topic")}</span>}</label>
      <label className="full">Message <textarea name="message" value={values.message} onChange={(event) => setValues((current) => ({ ...current, message: event.target.value }))} rows={6} required minLength={10} maxLength={2000} aria-invalid={Boolean(error("message"))} aria-describedby={error("message") ? "error-message" : undefined}/>{error("message") && <span className="field-error" id="error-message">{error("message")}</span>}</label>
    </div>
    <div className="honey" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <button className="button primary" disabled={pending}>{pending ? "Preparing…" : directDelivery ? "Send message" : "Prepare email draft"} <ArrowUpRight size={17} aria-hidden /></button>
    <div aria-live="polite" className="form-feedback">
      {state.message && <p>{state.message}</p>}
      {state.draft && <a className="text-link" href={state.draft}>Open email draft <Mail size={17} aria-hidden /></a>}
    </div>
  </form>;
}
