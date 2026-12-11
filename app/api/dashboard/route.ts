import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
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
}
