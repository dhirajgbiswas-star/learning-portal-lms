import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { notify } from "@/lib/notifications";

/**
 * Confirmation endpoint hit after a (simulated or real) successful checkout.
 * In a production Stripe setup this logic lives in a webhook handler verifying
 * STRIPE_WEBHOOK_SECRET; here we finalize the payment and enroll the student.
 */
export async function GET(req: NextRequest) {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const paymentId = req.nextUrl.searchParams.get("payment");
  const session = await getSession();

  if (!paymentId) {
    return NextResponse.redirect(`${appUrl}/dashboard`);
  }

  const payment = await prisma.payment.findUnique({ where: { id: paymentId } });
  if (!payment) {
    return NextResponse.redirect(`${appUrl}/dashboard`);
  }

  // Guard: only the buyer can confirm their own pending payment.
  if (session && session.sub !== payment.userId) {
    return NextResponse.redirect(`${appUrl}/dashboard`);
  }

  if (payment.status !== "PAID") {
    await prisma.payment.update({
      where: { id: payment.id },
      data: { status: "PAID" },
    });
    await prisma.enrollment.upsert({
      where: {
        studentId_courseId: {
          studentId: payment.userId,
          courseId: payment.courseId,
        },
      },
      update: {},
      create: { studentId: payment.userId, courseId: payment.courseId },
    });
    await prisma.progress.upsert({
      where: {
        studentId_courseId: {
          studentId: payment.userId,
          courseId: payment.courseId,
        },
      },
      update: {},
      create: { studentId: payment.userId, courseId: payment.courseId, completion: 0 },
    });
    await notify({
      userId: payment.userId,
      type: "payment",
      title: "Payment successful",
      body: "You're enrolled. Enjoy the course!",
      email: true,
    });
  }

  return NextResponse.redirect(`${appUrl}/dashboard/courses/${payment.courseId}`);
}
