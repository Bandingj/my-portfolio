import test from "node:test";
import assert from "node:assert/strict";
import { contactSchema, draftLink } from "../lib/contact.ts";

const valid = { name: "Example Sender", email: "sender@example.com", topic: "Job opportunity" as const, message: "Let’s talk about an AWS role." };

test("valid submissions are trimmed and retained", () => {
  assert.deepEqual(contactSchema.parse({ ...valid, name: "  Example Sender " }), valid);
});

test("invalid addresses, topics, oversized submissions and injected headers are rejected", () => {
  for (const change of [
    { email: "invalid" }, { topic: "Undeclared" }, { message: "x".repeat(2001) }, { name: "Example\r\nBcc: other@example.com" },
  ]) assert.equal(contactSchema.safeParse({ ...valid, ...change }).success, false);
});

test("email drafts encode all user-controlled values", () => {
  const draft = draftLink("owner@example.com", { ...valid, message: "AWS & Terraform? #1" });
  const result = new URL(draft);
  assert.equal(result.pathname, "owner@example.com");
  assert.equal(result.searchParams.get("subject"), valid.topic);
  assert.equal(result.searchParams.get("body"), "AWS & Terraform? #1\n\nExample Sender\nsender@example.com");
});
