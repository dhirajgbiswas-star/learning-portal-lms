import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole, handleApiError } from "@/lib/session";

// GET /api/notifications -> current user's notifications
export async function GET() {
  try {
    const session = await requireRole("STUDENT", "PARENT", "ADMIN");
    const notifications = await prisma.notification.findMany({
      where: { userId: session.sub },
      orderBy: { createdAt: "desc" },
      take: 50,
    });
    const unread = notifications.filter((n) => !n.read).length;
    return NextResponse.json({ notifications, unread });
  } catch (err) {
    return handleApiError(err);
  }
}

// PATCH /api/notifications { id? } -> mark one (or all) as read
export async function PATCH(req: NextRequest) {
  try {
    const session = await requireRole("STUDENT", "PARENT", "ADMIN");
    const { id } = await req.json().catch(() => ({ id: undefined }));
    await prisma.notification.updateMany({
      where: { userId: session.sub, ...(id ? { id } : {}) },
      data: { read: true },
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleApiError(err);
  }
}
