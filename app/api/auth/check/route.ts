import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  const userCount = await prisma.user.count();
  return NextResponse.json({ setupRequired: userCount === 0 });
}
