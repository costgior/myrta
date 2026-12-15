import { NextResponse } from "next/server";
import { subscribeNewsletter } from "@/lib/services/forms";

/** POST /api/newsletter — connect your email provider here. */
export async function POST(request: Request) {
  try {
    const { status, body } = subscribeNewsletter(await request.json());
    return NextResponse.json(body, { status });
  } catch {
    return NextResponse.json({ error: "Μη έγκυρο αίτημα." }, { status: 400 });
  }
}
