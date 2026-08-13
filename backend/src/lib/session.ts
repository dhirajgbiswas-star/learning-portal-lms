import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  SESSION_COOKIE,
  signSession,
  verifySession,
  type Role,
  type SessionPayload,
} from "./auth";

const SEVEN_DAYS = 60 * 60 * 24 * 7;

/** Read and verify the current session from the request cookies. */
export async function getSession(): Promise<SessionPayload | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  return verifySession(token);
}

/** Attach a signed session cookie to a NextResponse (used on login/register). */
export async function setSessionCookie(
  res: NextResponse,
  payload: SessionPayload
): Promise<NextResponse> {
  const token = await signSession(payload);
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SEVEN_DAYS,
  });
  return res;
}

export function clearSessionCookie(res: NextResponse): NextResponse {
  res.cookies.set(SESSION_COOKIE, "", { path: "/", maxAge: 0 });
  return res;
}

/** RBAC guard for API routes. Returns the session or throws an ApiError. */
export async function requireRole(...roles: Role[]): Promise<SessionPayload> {
  const session = await getSession();
  if (!session) {
    throw new ApiError(401, "Authentication required");
  }
  if (roles.length > 0 && !roles.includes(session.role)) {
    throw new ApiError(403, "You do not have permission to do that");
  }
  return session;
}

/** Lightweight typed error used by API route handlers. */
export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = "ApiError";
  }
}

/** Wrap a route handler so thrown ApiErrors become clean JSON responses. */
export function handleApiError(err: unknown): NextResponse {
  if (err instanceof ApiError) {
    return NextResponse.json({ error: err.message }, { status: err.status });
  }
  console.error("[api] unexpected error:", err);
  return NextResponse.json(
    { error: "Internal server error" },
    { status: 500 }
  );
}
