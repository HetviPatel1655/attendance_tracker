import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const { id } = await params;
  const body = await request.json();

  const user = await prisma.user.findUnique({ where: { id } });
  if (!user || user.orgId !== session.orgId) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  if (user.id === session.userId && body.active === false) {
    return NextResponse.json({ error: "Cannot deactivate yourself" }, { status: 400 });
  }

  const updateData: Record<string, unknown> = {};
  if (body.role && (body.role === "admin" || body.role === "manager")) {
    updateData.role = body.role;
  }
  if (typeof body.active === "boolean") {
    updateData.active = body.active;
  }
  if (body.name) {
    updateData.name = body.name.trim();
  }

  const updated = await prisma.user.update({
    where: { id },
    data: updateData,
    select: { id: true, email: true, name: true, role: true, active: true, createdAt: true },
  });

  return NextResponse.json(updated);
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const { id } = await params;

  if (id === session.userId) {
    return NextResponse.json({ error: "Cannot delete yourself" }, { status: 400 });
  }

  const user = await prisma.user.findUnique({ where: { id } });
  if (!user || user.orgId !== session.orgId) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  await prisma.user.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
