import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const org = await prisma.organization.findUnique({
    where: { id: session.orgId },
    select: { name: true, logo: true },
  });

  return NextResponse.json({
    userId: session.userId,
    email: session.email,
    name: session.name,
    role: session.role,
    orgId: session.orgId,
    orgName: org?.name || "",
    orgLogo: org?.logo || "",
  });
}
