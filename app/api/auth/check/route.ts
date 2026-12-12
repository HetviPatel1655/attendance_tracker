import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  const userCount = await prisma.user.count();
  if (userCount === 0) {
    return NextResponse.json({ setupRequired: true });
  }

  const org = await prisma.organization.findFirst({
    select: { name: true, logo: true },
  });

  return NextResponse.json({
    setupRequired: false,
    orgName: org?.name || "",
    orgLogo: org?.logo || "",
  });
}
