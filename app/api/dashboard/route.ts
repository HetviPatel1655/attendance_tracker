import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const orgWorkerIds = (
      await prisma.worker.findMany({
        where: { orgId: session.orgId, active: true },
        select: { id: true },
      })
    ).map((w) => w.id);

    const totalWorkers = orgWorkerIds.length;

    const todayPresent = await prisma.attendance.count({
      where: { date: today, status: "present", workerId: { in: orgWorkerIds } },
    });
    const todayHalfDay = await prisma.attendance.count({
      where: { date: today, status: "half-day", workerId: { in: orgWorkerIds } },
    });

    return NextResponse.json({ totalWorkers, todayPresent, todayHalfDay });
  } catch (error) {
    console.error("GET /api/dashboard error:", error);
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
