import { NextResponse } from "next/server";
import { validateEmail } from "@/lib/checkout";

/**
 * POST /api/contact
 * Validates the message. No mail service is connected yet, so the message is
 * NOT delivered — connect an email provider or ticketing system here.
 */
export async function POST(request: Request) {
  let body: { name?: string; email?: string; subject?: string; message?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Μη έγκυρο αίτημα." }, { status: 400 });
  }
  const errors: Record<string, string> = {};
  if (!body.name?.trim()) errors.name = "Συμπληρώστε το όνομά σας.";
  const e = validateEmail(body.email ?? "");
  if (e) errors.email = e;
  if (!body.message?.trim() || body.message.trim().length < 10) errors.message = "Γράψτε ένα μήνυμα τουλάχιστον 10 χαρακτήρων.";
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });

  return NextResponse.json({
    message: "Το μήνυμα ελέγχθηκε επιτυχώς. Δοκιμαστική λειτουργία: δεν έχει συνδεθεί ακόμη υπηρεσία αποστολής email, οπότε δεν παραδόθηκε.",
    delivered: false,
  });
}
