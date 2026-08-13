import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession, requireRole, handleApiError, ApiError } from "@/lib/session";

type Params = { params: Promise<{ id: string }> };

// GET /api/courses/:id -> full course detail with modules/lessons/assignments
export async function GET(_req: NextRequest, { params }: Params) {
  try {
    const { id } = await params;
    const session = await getSession();

    const course = await prisma.course.findUnique({
      where: { id },
      include: {
        createdBy: { select: { name: true } },
        modules: {
          orderBy: { order: "asc" },
          include: { lessons: { orderBy: { order: "asc" } } },
        },
        assignments: { orderBy: { createdAt: "desc" } },
        _count: { select: { enrollments: true } },
      },
    });
    if (!course) throw new ApiError(404, "Course not found");

    let enrolled = false;
    if (session) {
      const e = await prisma.enrollment.findUnique({
        where: {
          studentId_courseId: { studentId: session.sub, courseId: id },
        },
      });
      enrolled = Boolean(e);
    }

    return NextResponse.json({ course, enrolled });
  } catch (err) {
    return handleApiError(err);
  }
}

// PATCH /api/courses/:id -> update (ADMIN only)
export async function PATCH(req: NextRequest, { params }: Params) {
  try {
    await requireRole("ADMIN");
    const { id } = await params;
    const data = await req.json();
    const course = await prisma.course.update({
      where: { id },
      data: {
        title: data.title,
        description: data.description,
        price: data.price,
        published: data.published,
        coverUrl: data.coverUrl || null,
      },
    });
    return NextResponse.json({ course });
  } catch (err) {
    return handleApiError(err);
  }
}

// DELETE /api/courses/:id -> delete (ADMIN only)
export async function DELETE(_req: NextRequest, { params }: Params) {
  try {
    await requireRole("ADMIN");
    const { id } = await params;
    await prisma.course.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleApiError(err);
  }
}
