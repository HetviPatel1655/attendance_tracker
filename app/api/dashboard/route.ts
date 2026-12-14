import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [workers, todayAttendance, org] = await Promise.all([
      prisma.worker.count({ where: { orgId: session.orgId, active: true } }),
      prisma.attendance.groupBy({
        by: ["status"],
        where: {
          date: today,
          worker: { orgId: session.orgId, active: true },
        },
        _count: true,
      }),
      prisma.organization.findUnique({
        where: { id: session.orgId },
        select: { name: true, logo: true },
      }),
    ]);

    const statusCounts = Object.fromEntries(
      todayAttendance.map((g) => [g.status, g._count])
    );

    return NextResponse.json({
      totalWorkers: workers,
      todayPresent: statusCounts["present"] || 0,
      todayHalfDay: statusCounts["half-day"] || 0,
      user: {
        name: session.name,
        role: session.role,
        orgName: org?.name || "",
        orgLogo: org?.logo || "",
      },
    });
  } catch (error) {
    console.error("GET /api/dashboard error:", error);
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
