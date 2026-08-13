import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole, handleApiError } from "@/lib/session";

// GET /api/children -> a parent's linked students with progress + grades
export async function GET() {
  try {
    const session = await requireRole("PARENT");

    const profiles = await prisma.studentProfile.findMany({
      where: { parentId: session.sub },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            enrollments: {
              include: { course: { select: { id: true, title: true } } },
            },
            progress: {
              include: { course: { select: { title: true } } },
            },
            submissions: {
              where: { marks: { not: null } },
              include: { assignment: { select: { title: true, maxMarks: true } } },
              orderBy: { gradedAt: "desc" },
            },
          },
        },
      },
    });

    const children = profiles.map((p) => ({
      id: p.user.id,
      name: p.user.name,
      email: p.user.email,
      grade: p.grade,
      enrollments: p.user.enrollments.map((e) => e.course),
      progress: p.user.progress.map((pr) => ({
        course: pr.course.title,
        completion: pr.completion,
      })),
      grades: p.user.submissions.map((s) => ({
        assignment: s.assignment.title,
        marks: s.marks,
        maxMarks: s.assignment.maxMarks,
        feedback: s.feedback,
      })),
    }));

    return NextResponse.json({ children });
  } catch (err) {
    return handleApiError(err);
  }
}
