import { z } from "zod";

export const inquirySchema = z.object({
  intent: z.string().min(1, "Please select an inquiry type."),
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().email("Please enter a valid work email."),
  company: z.string().trim().optional(),
  volume: z.string().trim().optional(),
  message: z
    .string()
    .trim()
    .min(10, "Please provide a brief technical summary (at least 10 characters)."),
});

export type InquiryPayload = z.infer<typeof inquirySchema>;
