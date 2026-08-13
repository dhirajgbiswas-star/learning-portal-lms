import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole, handleApiError, ApiError } from "@/lib/session";

/**
 * REST chat endpoint. Works on its own via polling, and also acts as the
 * persistence layer for the optional Socket.IO realtime server
 * (see server/socket-server.ts). Access is limited to enrolled students,
 * the course creator, and admins.
 */

async function assertCourseAccess(userId: string, role: string, courseId: string) {
  if (role === "ADMIN") return;
  const course = await prisma.course.findUnique({ where: { id: courseId } });
  if (!course) throw new ApiError(404, "Course not found");
  if (course.createdById === userId) return;
  const enrollment = await prisma.enrollment.findUnique({
    where: { studentId_courseId: { studentId: userId, courseId } },
  });
  if (!enrollment) throw new ApiError(403, "You are not part of this course");
}

// GET /api/chat?courseId=...&after=ISO -> recent messages
export async function GET(req: NextRequest) {
  try {
    const session = await requireRole("STUDENT", "PARENT", "ADMIN");
    const courseId = req.nextUrl.searchParams.get("courseId");
    if (!courseId) throw new ApiError(400, "courseId is required");
    await assertCourseAccess(session.sub, session.role, courseId);

    const after = req.nextUrl.searchParams.get("after");
    const messages = await prisma.message.findMany({
      where: {
        courseId,
        ...(after ? { createdAt: { gt: new Date(after) } } : {}),
      },
      include: { sender: { select: { id: true, name: true, role: true } } },
      orderBy: { createdAt: "asc" },
      take: 100,
    });
    return NextResponse.json({ messages });
  } catch (err) {
    return handleApiError(err);
  }
}

// POST /api/chat { courseId, body } -> post a message
export async function POST(req: NextRequest) {
  try {
    const session = await requireRole("STUDENT", "PARENT", "ADMIN");
    const { courseId, body } = await req.json();
    if (!courseId || !body?.trim()) {
      throw new ApiError(400, "courseId and body are required");
    }
    await assertCourseAccess(session.sub, session.role, courseId);

    const message = await prisma.message.create({
      data: { courseId, senderId: session.sub, body: body.trim() },
      include: { sender: { select: { id: true, name: true, role: true } } },
    });
    return NextResponse.json({ message }, { status: 201 });
  } catch (err) {
    return handleApiError(err);
  }
}
