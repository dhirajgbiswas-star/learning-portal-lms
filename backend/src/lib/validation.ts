import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2, "Name is too short").max(80),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.enum(["STUDENT", "PARENT", "ADMIN"]).default("STUDENT"),
});

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

export const courseSchema = z.object({
  title: z.string().min(3).max(120),
  description: z.string().max(2000).optional().default(""),
  price: z.number().int().min(0).default(0),
  published: z.boolean().default(false),
  coverUrl: z.string().url().optional().or(z.literal("")),
});

export const assignmentSchema = z.object({
  courseId: z.string().min(1),
  title: z.string().min(3).max(160),
  description: z.string().max(2000).optional().default(""),
  dueDate: z.string().datetime().optional().nullable(),
  maxMarks: z.number().int().min(1).max(1000).default(100),
});

export const submissionSchema = z.object({
  assignmentId: z.string().min(1),
  text: z.string().max(5000).optional(),
  fileUrl: z.string().url().optional(),
});

export const gradeSchema = z.object({
  submissionId: z.string().min(1),
  marks: z.number().int().min(0),
  feedback: z.string().max(2000).optional(),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
