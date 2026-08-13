import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession, requireRole, handleApiError, ApiError } from "@/lib/session";
import { courseSchema } from "@/lib/validation";

// GET /api/courses  -> published courses (admins see all)
export async function GET() {
  try {
    const session = await getSession();
    const where = session?.role === "ADMIN" ? {} : { published: true };
    const courses = await prisma.course.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: {
        createdBy: { select: { name: true } },
        _count: { select: { enrollments: true, assignments: true } },
      },
    });
    return NextResponse.json({ courses });
  } catch (err) {
    return handleApiError(err);
  }
}

// POST /api/courses  -> create a course (ADMIN only)
export async function POST(req: NextRequest) {
  try {
    const session = await requireRole("ADMIN");
    const parsed = courseSchema.safeParse(await req.json());
    if (!parsed.success) {
      throw new ApiError(400, parsed.error.issues[0]?.message ?? "Invalid input");
    }
    const { coverUrl, ...rest } = parsed.data;
    const course = await prisma.course.create({
      data: {
        ...rest,
        coverUrl: coverUrl || null,
        createdById: session.sub,
      },
    });
    return NextResponse.json({ course }, { status: 201 });
  } catch (err) {
    return handleApiError(err);
  }
}
