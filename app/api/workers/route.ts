import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const workers = await prisma.worker.findMany({
      where: { orgId: session.orgId },
      orderBy: { createdAt: "asc" },
    });
    return NextResponse.json(workers);
  } catch (error) {
    console.error("GET /api/workers error:", error);
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { name, phone } = await request.json();
  if (!name?.trim()) {
    return NextResponse.json({ error: "Name required" }, { status: 400 });
  }
  const worker = await prisma.worker.create({
    data: { name: name.trim(), phone: phone?.trim() || "", orgId: session.orgId },
  });
  return NextResponse.json(worker);
}
