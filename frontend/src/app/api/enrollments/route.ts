import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole, handleApiError, ApiError } from "@/lib/session";
import { notify } from "@/lib/notifications";

// GET /api/enrollments -> the current student's enrollments
export async function GET() {
  try {
    const session = await requireRole("STUDENT");
    const enrollments = await prisma.enrollment.findMany({
      where: { studentId: session.sub },
      include: {
        course: {
          include: { _count: { select: { assignments: true } } },
        },
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ enrollments });
  } catch (err) {
    return handleApiError(err);
  }
}

// POST /api/enrollments { courseId } -> enroll in a FREE course
export async function POST(req: NextRequest) {
  try {
    const session = await requireRole("STUDENT");
    const { courseId } = await req.json();
    if (!courseId) throw new ApiError(400, "courseId is required");

    const course = await prisma.course.findUnique({ where: { id: courseId } });
    if (!course || !course.published) throw new ApiError(404, "Course not found");

    if (course.price > 0) {
      throw new ApiError(
        402,
        "This is a paid course. Use the checkout flow to enroll."
      );
    }

    const enrollment = await prisma.enrollment.upsert({
      where: { studentId_courseId: { studentId: session.sub, courseId } },
      update: {},
      create: { studentId: session.sub, courseId },
    });
    await prisma.progress.upsert({
      where: { studentId_courseId: { studentId: session.sub, courseId } },
      update: {},
      create: { studentId: session.sub, courseId, completion: 0 },
    });

    await notify({
      userId: session.sub,
      type: "info",
      title: `Enrolled in ${course.title}`,
      body: "You can now access lessons and assignments.",
    });

    return NextResponse.json({ enrollment }, { status: 201 });
  } catch (err) {
    return handleApiError(err);
  }
}
