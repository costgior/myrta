import { NextResponse } from "next/server";
import { sendContactMessage } from "@/lib/services/forms";

/** POST /api/contact — connect an email/ticketing service here. */
export async function POST(request: Request) {
  try {
    const { status, body } = sendContactMessage(await request.json());
    return NextResponse.json(body, { status });
  } catch {
    return NextResponse.json({ error: "Μη έγκυρο αίτημα." }, { status: 400 });
  }
}
