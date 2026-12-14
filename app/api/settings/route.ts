import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSession, createSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const org = await prisma.organization.findUnique({
    where: { id: session.orgId },
    select: { id: true, name: true, logo: true, address: true, phone: true, email: true },
  });

  if (!org) return NextResponse.json({ error: "Organization not found" }, { status: 404 });
  return NextResponse.json(org);
}

export async function PATCH(request: NextRequest) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }

  const body = await request.json();
  const updateData: Record<string, string> = {};

  if (typeof body.name === "string" && body.name.trim()) {
    updateData.name = body.name.trim();
  }
  if (typeof body.logo === "string") {
    updateData.logo = body.logo;
  }
  if (typeof body.address === "string") {
    updateData.address = body.address.trim();
  }
  if (typeof body.phone === "string") {
    updateData.phone = body.phone.trim();
  }
  if (typeof body.email === "string") {
    updateData.email = body.email.trim();
  }

  const org = await prisma.organization.update({
    where: { id: session.orgId },
    data: updateData,
    select: { id: true, name: true, logo: true, address: true, phone: true, email: true },
  });

  await createSession({
    ...session,
    orgName: org.name,
    orgLogo: org.logo,
  });

  return NextResponse.json(org);
}
