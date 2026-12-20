import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { contactSchema } from "./contact";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { trap, ...fields } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id,
      name: fields.name,
      email: fields.email,
      company: fields.company || null,
      country: fields.country || null,
      service: fields.service || null,
      budget: fields.budget || null,
      message: fields.message,
    });
    if (error) {
      console.error("enquiry insert failed", error.message);
      return { ok: false as const };
    }
    if (trap) return { ok: true as const };
    const text = [
      `Name: ${fields.name}`,
      `Email: ${fields.email}`,
      `Company: ${fields.company || "-"}`,
      `Country: ${fields.country || "-"}`,
      `Service: ${fields.service || "-"}`,
      `Budget: ${fields.budget || "-"}`,
      "",
      fields.message,
    ].join("\n");
    await notifyOwner(
      { subject: "New project enquiry – Ahirrao Labs", text, replyTo: fields.email },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `enquiry-${id}` },
    );
    return { ok: true as const };
  });
