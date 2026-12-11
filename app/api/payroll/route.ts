import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  const monthStr = request.nextUrl.searchParams.get("month");
  const yearStr = request.nextUrl.searchParams.get("year");

  if (!monthStr || !yearStr) {
    return NextResponse.json({ error: "Month and year required" }, { status: 400 });
  }

  const month = parseInt(monthStr);
  const year = parseInt(yearStr);
  const startDate = new Date(Date.UTC(year, month - 1, 1));
  const endDate = new Date(Date.UTC(year, month, 0));

  const workers = await prisma.worker.findMany({
    where: { active: true },
    orderBy: { name: "asc" },
  });

  const attendance = await prisma.attendance.findMany({
    where: {
      date: { gte: startDate, lte: endDate },
    },
  });

  const existingPayroll = await prisma.payroll.findMany({
    where: { month, year },
  });

  const rateMap: Record<string, number> = {};
  existingPayroll.forEach((p) => {
    rateMap[p.workerId] = p.ratePerDay;
  });

  const entries = workers.map((w) => {
    const records = attendance.filter((a) => a.workerId === w.id);
    const presentDays = records.filter((r) => r.status === "present").length;
    const halfDays = records.filter((r) => r.status === "half-day").length;
    const totalDays = presentDays + halfDays * 0.5;
    const ratePerDay = rateMap[w.id] || 0;

    return {
      workerId: w.id,
      workerName: w.name,
      presentDays,
      halfDays,
      totalDays,
      ratePerDay,
      totalPay: totalDays * ratePerDay,
    };
  });

  return NextResponse.json(entries.filter((e) => e.presentDays > 0 || e.halfDays > 0));
}

export async function POST(request: Request) {
  const { month, year, entries } = await request.json();

  for (const entry of entries) {
    await prisma.payroll.upsert({
      where: {
        workerId_month_year: {
          workerId: entry.workerId,
          month,
          year,
        },
      },
      update: {
        ratePerDay: entry.ratePerDay,
        totalDays: entry.totalDays,
        totalPay: entry.totalPay,
      },
      create: {
        workerId: entry.workerId,
        month,
        year,
        ratePerDay: entry.ratePerDay,
        totalDays: entry.totalDays,
        totalPay: entry.totalPay,
      },
    });
  }

  return NextResponse.json({ success: true });
}
