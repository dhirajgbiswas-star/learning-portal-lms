import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole, handleApiError, ApiError } from "@/lib/session";

// POST /api/users/link { studentId, parentId } -> link a parent to a student (ADMIN)
export async function POST(req: NextRequest) {
  try {
    await requireRole("ADMIN");
    const { studentId, parentId } = await req.json();
    if (!studentId) throw new ApiError(400, "studentId is required");

    if (parentId) {
      const parent = await prisma.user.findUnique({ where: { id: parentId } });
      if (!parent || parent.role !== "PARENT") {
        throw new ApiError(400, "parentId must reference a PARENT user");
      }
    }

    const profile = await prisma.studentProfile.upsert({
      where: { userId: studentId },
      update: { parentId: parentId || null },
      create: { userId: studentId, parentId: parentId || null },
    });
    return NextResponse.json({ profile });
  } catch (err) {
    return handleApiError(err);
  }
}
