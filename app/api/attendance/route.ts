import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  const dateStr = request.nextUrl.searchParams.get("date");
  if (!dateStr) {
    return NextResponse.json({ error: "Date required" }, { status: 400 });
  }

  const date = new Date(dateStr + "T00:00:00.000Z");
  const records = await prisma.attendance.findMany({
    where: { date },
  });
  return NextResponse.json(records);
}

export async function POST(request: Request) {
  const { date: dateStr, records } = await request.json();
  const date = new Date(dateStr + "T00:00:00.000Z");

  await prisma.attendance.deleteMany({ where: { date } });

  const data = Object.entries(records as Record<string, string>).map(
    ([workerId, status]) => ({
      workerId,
      date,
      status,
    })
  );

  if (data.length > 0) {
    await prisma.attendance.createMany({ data });
  }

  return NextResponse.json({ success: true });
}
