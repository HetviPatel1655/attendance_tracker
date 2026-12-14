import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { createSession } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const userCount = await prisma.user.count();
  if (userCount > 0) {
    return NextResponse.json({ error: "Setup already completed" }, { status: 403 });
  }

  const { orgName, name, email, password } = await request.json();

  if (!orgName || !name || !email || !password) {
    return NextResponse.json({ error: "All fields are required" }, { status: 400 });
  }

  if (password.length < 6) {
    return NextResponse.json({ error: "Password must be at least 6 characters" }, { status: 400 });
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const org = await prisma.organization.create({
    data: { name: orgName.trim() },
  });

  // Assign any existing workers without an org to this new org
  await prisma.worker.updateMany({
    where: { orgId: null },
    data: { orgId: org.id },
  });

  const user = await prisma.user.create({
    data: {
      email: email.toLowerCase().trim(),
      passwordHash,
      name: name.trim(),
      role: "admin",
      orgId: org.id,
    },
  });

  await createSession({
    userId: user.id,
    email: user.email,
    name: user.name,
    role: "admin",
    orgId: org.id,
    orgName: org.name,
    orgLogo: "",
  });

  return NextResponse.json({ success: true });
}
