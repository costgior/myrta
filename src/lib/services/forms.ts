import { validateEmail } from "@/lib/checkout";
import type { ServiceResult } from "./orders";

export type MessageResponse = { message?: string; error?: string; errors?: Record<string, string> };

/**
 * Newsletter subscription (validation only). No email provider is connected,
 * so the address is NOT stored — connect Mailchimp/Brevo/etc. in /api/newsletter.
 */
export function subscribeNewsletter(body: { email?: string; consent?: boolean }): ServiceResult<MessageResponse> {
  const err = validateEmail(body.email ?? "");
  if (err) return { status: 422, body: { error: err } };
  if (!body.consent) return { status: 422, body: { error: "Απαιτείται η συγκατάθεσή σας." } };
  return { status: 200, body: { message: "Ευχαριστούμε! (Δοκιμαστική λειτουργία: η εγγραφή δεν αποθηκεύεται ακόμη.)" } };
}

/**
 * Contact form (validation only). No mail service is connected, so the
 * message is NOT delivered — connect an email provider in /api/contact.
 */
export function sendContactMessage(body: { name?: string; email?: string; subject?: string; message?: string }): ServiceResult<MessageResponse> {
  const errors: Record<string, string> = {};
  if (!body.name?.trim()) errors.name = "Συμπληρώστε το όνομά σας.";
  const e = validateEmail(body.email ?? "");
  if (e) errors.email = e;
  if (!body.message?.trim() || body.message.trim().length < 10) errors.message = "Γράψτε ένα μήνυμα τουλάχιστον 10 χαρακτήρων.";
  if (Object.keys(errors).length) return { status: 422, body: { errors } };
  return {
    status: 200,
    body: { message: "Το μήνυμα ελέγχθηκε επιτυχώς. Δοκιμαστική λειτουργία: δεν έχει συνδεθεί ακόμη υπηρεσία αποστολής email, οπότε δεν παραδόθηκε." },
  };
}
