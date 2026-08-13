/**
 * Email (SMTP) and SMS (Twilio) adapters.
 * Delivery is skipped until the matching env vars and packages are configured.
 */

interface EmailArgs {
  to: string;
  subject: string;
  text?: string;
  html?: string;
}

export function emailConfigured(): boolean {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER);
}

export async function sendEmail(args: EmailArgs): Promise<void> {
  if (!emailConfigured()) {
    console.log(`[mailer] (not configured) would email ${args.to}: ${args.subject}`);
    return;
  }

  // --- Enable after `npm i nodemailer` -------------------------------------
  // const nodemailer = (await import("nodemailer")).default;
  // const transport = nodemailer.createTransport({
  //   host: process.env.SMTP_HOST,
  //   port: Number(process.env.SMTP_PORT || 587),
  //   auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  // });
  // await transport.sendMail({
  //   from: process.env.SMTP_FROM,
  //   to: args.to,
  //   subject: args.subject,
  //   text: args.text,
  //   html: args.html,
  // });
}

interface SmsArgs {
  to: string;
  body: string;
}

export function smsConfigured(): boolean {
  return Boolean(process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN);
}

export async function sendSms(args: SmsArgs): Promise<void> {
  if (!smsConfigured()) {
    console.log(`[sms] (not configured) would text ${args.to}: ${args.body}`);
    return;
  }

  // --- Enable after `npm i twilio` -----------------------------------------
  // const twilio = (await import("twilio")).default;
  // const client = twilio(
  //   process.env.TWILIO_ACCOUNT_SID,
  //   process.env.TWILIO_AUTH_TOKEN
  // );
  // await client.messages.create({
  //   from: process.env.TWILIO_FROM_NUMBER,
  //   to: args.to,
  //   body: args.body,
  // });
}
