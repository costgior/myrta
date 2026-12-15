import { NextResponse } from "next/server";
import { validateEmail } from "@/lib/checkout";

/**
 * POST /api/newsletter
 * Validates the subscription. No email provider is connected yet, so the
 * address is NOT stored — connect Mailchimp/Brevo/etc. in this handler.
 */
export async function POST(request: Request) {
  let body: { email?: string; consent?: boolean };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Μη έγκυρο αίτημα." }, { status: 400 });
  }
  const err = validateEmail(body.email ?? "");
  if (err) return NextResponse.json({ error: err }, { status: 422 });
  if (!body.consent) return NextResponse.json({ error: "Απαιτείται η συγκατάθεσή σας." }, { status: 422 });

  return NextResponse.json({
    message: "Ευχαριστούμε! (Δοκιμαστική λειτουργία: η εγγραφή δεν αποθηκεύεται ακόμη.)",
    stored: false,
  });
}
