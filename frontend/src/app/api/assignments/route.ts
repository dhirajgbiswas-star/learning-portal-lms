import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole, handleApiError, ApiError } from "@/lib/session";
import { assignmentSchema } from "@/lib/validation";
import { notify } from "@/lib/notifications";

// GET /api/assignments?courseId=... -> assignments for a course
export async function GET(req: NextRequest) {
  try {
    const courseId = req.nextUrl.searchParams.get("courseId");
    if (!courseId) throw new ApiError(400, "courseId is required");
    const assignments = await prisma.assignment.findMany({
      where: { courseId },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ assignments });
  } catch (err) {
    return handleApiError(err);
  }
}

// POST /api/assignments -> create assignment (ADMIN); notifies enrolled students
export async function POST(req: NextRequest) {
  try {
    await requireRole("ADMIN");
    const parsed = assignmentSchema.safeParse(await req.json());
    if (!parsed.success) {
      throw new ApiError(400, parsed.error.issues[0]?.message ?? "Invalid input");
    }
    const { courseId, dueDate, ...rest } = parsed.data;

    const assignment = await prisma.assignment.create({
      data: {
        courseId,
        dueDate: dueDate ? new Date(dueDate) : null,
        ...rest,
      },
    });

    // Notify enrolled students.
    const enrollments = await prisma.enrollment.findMany({
      where: { courseId },
      select: { studentId: true },
    });
    await Promise.all(
      enrollments.map((e) =>
        notify({
          userId: e.studentId,
          type: "assignment",
          title: `New assignment: ${assignment.title}`,
          body: assignment.description,
          email: true,
        })
      )
    );

    return NextResponse.json({ assignment }, { status: 201 });
  } catch (err) {
    return handleApiError(err);
  }
}
