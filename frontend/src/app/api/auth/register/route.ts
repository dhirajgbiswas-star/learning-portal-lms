import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/auth";
import { setSessionCookie, handleApiError, ApiError } from "@/lib/session";
import { registerSchema } from "@/lib/validation";

export async function POST(req: NextRequest) {
  try {
    const json = await req.json();
    const parsed = registerSchema.safeParse(json);
    if (!parsed.success) {
      throw new ApiError(400, parsed.error.issues[0]?.message ?? "Invalid input");
    }
    const { name, email, password, role } = parsed.data;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      throw new ApiError(409, "An account with that email already exists");
    }

    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash: await hashPassword(password),
        role,
        // Every student gets a profile so parents can be linked later.
        ...(role === "STUDENT"
          ? { studentProfile: { create: {} } }
          : {}),
      },
    });

    const res = NextResponse.json({
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
    return setSessionCookie(res, {
      sub: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });
  } catch (err) {
    return handleApiError(err);
  }
}
