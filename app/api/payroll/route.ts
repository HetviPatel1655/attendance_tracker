import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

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
    where: { active: true, orgId: session.orgId },
    orderBy: { name: "asc" },
  });

  const workerIds = workers.map((w) => w.id);

  const [attendance, existingPayroll] = await Promise.all([
    prisma.attendance.findMany({
      where: {
        date: { gte: startDate, lte: endDate },
        workerId: { in: workerIds },
      },
    }),
    prisma.payroll.findMany({
      where: { month, year, workerId: { in: workerIds } },
    }),
  ]);

  const rateMap: Record<string, number> = {};
  existingPayroll.forEach((p) => {
    rateMap[p.workerId] = p.ratePerDay;
  });

  const entries = workers.map((w) => {
    const records = attendance.filter((a) => a.workerId === w.id);
    const presentDays = records.filter((r) => r.status === "present").length;
    const halfDays = records.filter((r) => r.status === "half-day").length;
    const overtimeDays = records.filter((r) => r.overtime).length;
    const totalDays = presentDays + halfDays * 0.5 + overtimeDays;
    const ratePerDay = rateMap[w.id] || 0;

    return {
      workerId: w.id,
      workerName: w.name,
      presentDays,
      halfDays,
      overtimeDays,
      totalDays,
      ratePerDay,
      totalPay: totalDays * ratePerDay,
    };
  });

  return NextResponse.json(entries.filter((e) => e.presentDays > 0 || e.halfDays > 0));
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { month, year, entries } = await request.json();

  const orgWorkerIds = new Set(
    (await prisma.worker.findMany({
      where: { orgId: session.orgId },
      select: { id: true },
    })).map((w) => w.id)
  );

  const upserts = entries
    .filter((entry: { workerId: string }) => orgWorkerIds.has(entry.workerId))
    .map((entry: { workerId: string; ratePerDay: number; totalDays: number; totalPay: number }) =>
      prisma.payroll.upsert({
        where: {
          workerId_month_year: { workerId: entry.workerId, month, year },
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
      })
    );

  await prisma.$transaction(upserts);

  return NextResponse.json({ success: true });
}
