import { z } from "zod";

export const DISPLAY_NAME_MAX = 60;
export const SUBJECT_MAX = 120;
export const MESSAGE_MAX = 3000;

export const guestbookSubmissionSchema = z.object({
  displayName: z.string().trim().min(1).max(DISPLAY_NAME_MAX),
  subject: z.string().trim().max(SUBJECT_MAX).optional().or(z.literal("")),
  contentHtml: z.string().min(1).max(20000), // raw editor HTML; re-sanitized and re-measured server-side
  contentJson: z.unknown(),
  consentNamePublic: z.boolean(),
  consentRulesAccepted: z.literal(true),
  // Honeypot: real visitors never fill this in.
  website: z.string().max(200).optional().or(z.literal("")),
});

export type GuestbookSubmissionInput = z.infer<typeof guestbookSubmissionSchema>;
