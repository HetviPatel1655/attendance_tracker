import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const workers = await prisma.worker.findMany({
      orderBy: { createdAt: "asc" },
    });
    return NextResponse.json(workers);
  } catch (error) {
    console.error("GET /api/workers error:", error);
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const { name } = await request.json();
  if (!name?.trim()) {
    return NextResponse.json({ error: "Name required" }, { status: 400 });
  }
  const worker = await prisma.worker.create({
    data: { name: name.trim() },
  });
  return NextResponse.json(worker);
}
