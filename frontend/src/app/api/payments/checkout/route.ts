import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole, handleApiError, ApiError } from "@/lib/session";
import { createCheckoutSession } from "@/lib/stripe";

// POST /api/payments/checkout { courseId } -> start a paid enrollment
export async function POST(req: NextRequest) {
  try {
    const session = await requireRole("STUDENT");
    const { courseId } = await req.json();
    if (!courseId) throw new ApiError(400, "courseId is required");

    const course = await prisma.course.findUnique({ where: { id: courseId } });
    if (!course || !course.published) throw new ApiError(404, "Course not found");
    if (course.price <= 0) throw new ApiError(400, "This course is free");

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    const payment = await prisma.payment.create({
      data: {
        userId: session.sub,
        courseId,
        amount: course.price,
        currency: "usd",
        status: "PENDING",
      },
    });

    const checkout = await createCheckoutSession({
      courseId,
      courseTitle: course.title,
      amount: course.price,
      userEmail: session.email,
      successUrl: `${appUrl}/api/payments/confirm?payment=${payment.id}`,
      cancelUrl: `${appUrl}/dashboard/courses/${courseId}`,
    });

    await prisma.payment.update({
      where: { id: payment.id },
      data: { stripeSessionId: checkout.sessionId },
    });

    return NextResponse.json({ url: checkout.url, simulated: checkout.simulated });
  } catch (err) {
    return handleApiError(err);
  }
}
