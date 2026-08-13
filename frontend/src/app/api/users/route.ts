import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/auth";
import { requireRole, handleApiError, ApiError } from "@/lib/session";
import { registerSchema } from "@/lib/validation";

// GET /api/users?role=STUDENT -> list users (ADMIN)
export async function GET(req: NextRequest) {
  try {
    await requireRole("ADMIN");
    const role = req.nextUrl.searchParams.get("role") as
      | "STUDENT"
      | "PARENT"
      | "ADMIN"
      | null;
    const users = await prisma.user.findMany({
      where: role ? { role } : {},
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        _count: { select: { enrollments: true, children: true } },
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ users });
  } catch (err) {
    return handleApiError(err);
  }
}

// POST /api/users -> create a user (ADMIN)
export async function POST(req: NextRequest) {
  try {
    await requireRole("ADMIN");
    const parsed = registerSchema.safeParse(await req.json());
    if (!parsed.success) {
      throw new ApiError(400, parsed.error.issues[0]?.message ?? "Invalid input");
    }
    const { name, email, password, role } = parsed.data;
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) throw new ApiError(409, "Email already in use");

    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash: await hashPassword(password),
        role,
        ...(role === "STUDENT" ? { studentProfile: { create: {} } } : {}),
      },
      select: { id: true, name: true, email: true, role: true },
    });
    return NextResponse.json({ user }, { status: 201 });
  } catch (err) {
    return handleApiError(err);
  }
}
