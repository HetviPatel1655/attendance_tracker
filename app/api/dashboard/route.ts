import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const totalWorkers = await prisma.worker.count({ where: { active: true } });
    const todayPresent = await prisma.attendance.count({
      where: { date: today, status: "present" },
    });
    const todayHalfDay = await prisma.attendance.count({
      where: { date: today, status: "half-day" },
    });

    return NextResponse.json({ totalWorkers, todayPresent, todayHalfDay });
  } catch (error) {
    console.error("GET /api/dashboard error:", error);
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
