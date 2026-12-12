import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const dateStr = request.nextUrl.searchParams.get("date");
  if (!dateStr) {
    return NextResponse.json({ error: "Date required" }, { status: 400 });
  }

  const date = new Date(dateStr + "T00:00:00.000Z");
  const records = await prisma.attendance.findMany({
    where: {
      date,
      worker: { orgId: session.orgId },
    },
  });
  return NextResponse.json(records);
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { date: dateStr, records } = await request.json();
  const date = new Date(dateStr + "T00:00:00.000Z");

  const orgWorkerIds = (
    await prisma.worker.findMany({
      where: { orgId: session.orgId },
      select: { id: true },
    })
  ).map((w) => w.id);

  await prisma.attendance.deleteMany({
    where: { date, workerId: { in: orgWorkerIds } },
  });

  const data = Object.entries(records as Record<string, string>)
    .filter(([workerId]) => orgWorkerIds.includes(workerId))
    .map(([workerId, status]) => ({
      workerId,
      date,
      status,
    }));

  if (data.length > 0) {
    await prisma.attendance.createMany({ data });
  }

  return NextResponse.json({ success: true });
}
