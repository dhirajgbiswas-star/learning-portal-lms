import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole, handleApiError, ApiError } from "@/lib/session";

// GET /api/progress -> the current student's progress across courses
export async function GET() {
  try {
    const session = await requireRole("STUDENT");
    const progress = await prisma.progress.findMany({
      where: { studentId: session.sub },
      include: { course: { select: { title: true } } },
    });
    return NextResponse.json({ progress });
  } catch (err) {
    return handleApiError(err);
  }
}

// PUT /api/progress { courseId, completion } -> update completion %
export async function PUT(req: NextRequest) {
  try {
    const session = await requireRole("STUDENT");
    const { courseId, completion } = await req.json();
    if (!courseId || typeof completion !== "number") {
      throw new ApiError(400, "courseId and numeric completion are required");
    }
    const clamped = Math.max(0, Math.min(100, completion));
    const progress = await prisma.progress.upsert({
      where: { studentId_courseId: { studentId: session.sub, courseId } },
      update: { completion: clamped },
      create: { studentId: session.sub, courseId, completion: clamped },
    });
    return NextResponse.json({ progress });
  } catch (err) {
    return handleApiError(err);
  }
}
