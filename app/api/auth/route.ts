import { NextResponse } from "next/server";
import { logout } from "@/lib/auth";

export async function DELETE() {
  await logout();
  return NextResponse.json({ success: true });
}
