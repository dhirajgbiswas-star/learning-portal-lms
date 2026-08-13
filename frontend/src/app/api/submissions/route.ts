import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole, handleApiError, ApiError } from "@/lib/session";
import { submissionSchema, gradeSchema } from "@/lib/validation";
import { notify } from "@/lib/notifications";

// GET /api/submissions?assignmentId=...  (ADMIN: all; STUDENT: own)
export async function GET(req: NextRequest) {
  try {
    const session = await requireRole("STUDENT", "ADMIN");
    const assignmentId = req.nextUrl.searchParams.get("assignmentId");

    const submissions = await prisma.submission.findMany({
      where: {
        ...(assignmentId ? { assignmentId } : {}),
        ...(session.role === "STUDENT" ? { studentId: session.sub } : {}),
      },
      include: {
        student: { select: { name: true, email: true } },
        assignment: { select: { title: true, maxMarks: true } },
      },
      orderBy: { submittedAt: "desc" },
    });
    return NextResponse.json({ submissions });
  } catch (err) {
    return handleApiError(err);
  }
}

// POST /api/submissions -> student submits work
export async function POST(req: NextRequest) {
  try {
    const session = await requireRole("STUDENT");
    const parsed = submissionSchema.safeParse(await req.json());
    if (!parsed.success) {
      throw new ApiError(400, parsed.error.issues[0]?.message ?? "Invalid input");
    }
    const { assignmentId, text, fileUrl } = parsed.data;

    const assignment = await prisma.assignment.findUnique({
      where: { id: assignmentId },
    });
    if (!assignment) throw new ApiError(404, "Assignment not found");

    const submission = await prisma.submission.upsert({
      where: {
        assignmentId_studentId: { assignmentId, studentId: session.sub },
      },
      update: { text, fileUrl, submittedAt: new Date(), marks: null, gradedAt: null },
      create: { assignmentId, studentId: session.sub, text, fileUrl },
    });
    return NextResponse.json({ submission }, { status: 201 });
  } catch (err) {
    return handleApiError(err);
  }
}

// PATCH /api/submissions -> grade a submission (ADMIN)
export async function PATCH(req: NextRequest) {
  try {
    await requireRole("ADMIN");
    const parsed = gradeSchema.safeParse(await req.json());
    if (!parsed.success) {
      throw new ApiError(400, parsed.error.issues[0]?.message ?? "Invalid input");
    }
    const { submissionId, marks, feedback } = parsed.data;

    const submission = await prisma.submission.update({
      where: { id: submissionId },
      data: { marks, feedback, gradedAt: new Date() },
      include: { assignment: { select: { title: true } } },
    });

    await notify({
      userId: submission.studentId,
      type: "grade",
      title: `Graded: ${submission.assignment.title}`,
      body: `You scored ${marks}. ${feedback ?? ""}`.trim(),
      email: true,
    });

    return NextResponse.json({ submission });
  } catch (err) {
    return handleApiError(err);
  }
}
