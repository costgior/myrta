import { NextResponse } from "next/server";
import { createDemoOrder } from "@/lib/services/orders";

/** POST /api/orders — demo checkout. See src/lib/services/orders.ts. */
export async function POST(request: Request) {
  try {
    const { status, body } = await createDemoOrder(await request.json());
    return NextResponse.json(body, { status });
  } catch {
    return NextResponse.json({ error: "Μη έγκυρο αίτημα." }, { status: 400 });
  }
}
