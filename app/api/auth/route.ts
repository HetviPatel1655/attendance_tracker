import { NextRequest, NextResponse } from "next/server";
import { verifyPin, createSession, logout } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const { pin } = await request.json();
  const valid = await verifyPin(pin);

  if (!valid) {
    return NextResponse.json({ error: "Invalid PIN" }, { status: 401 });
  }

  await createSession();
  return NextResponse.json({ success: true });
}

export async function DELETE() {
  await logout();
  return NextResponse.json({ success: true });
}
