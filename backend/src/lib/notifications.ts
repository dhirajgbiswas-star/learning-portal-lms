import { prisma } from "./prisma";
import { sendEmail } from "./mailer";

interface NotifyArgs {
  userId: string;
  type?: "info" | "assignment" | "grade" | "payment" | "chat";
  title: string;
  body?: string;
  email?: boolean; // also send an email if SMTP is configured
}

/**
 * Create an in-app notification and optionally fan out to email.
 * Email/SMS providers are optional: if not configured they no-op.
 */
export async function notify({
  userId,
  type = "info",
  title,
  body = "",
  email = false,
}: NotifyArgs) {
  const notification = await prisma.notification.create({
    data: { userId, type, title, body },
  });

  if (email) {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (user?.email) {
      await sendEmail({ to: user.email, subject: title, text: body });
    }
  }

  return notification;
}
