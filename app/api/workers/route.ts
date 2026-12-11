import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  const workers = await prisma.worker.findMany({
    orderBy: { createdAt: "asc" },
  });
  return NextResponse.json(workers);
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
