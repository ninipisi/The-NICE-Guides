export type GuestbookStatus = "pending" | "approved" | "rejected";

/** Row shape as stored in and returned from Supabase. */
export interface GuestbookEntry {
  id: string;
  display_name: string;
  subject: string | null;
  content_html: string;
  content_json: unknown;
  status: GuestbookStatus;
  consent_name_public: boolean;
  created_at: string;
  moderated_at: string | null;
}

/** Payload accepted by the public submission endpoint. */
export interface GuestbookSubmission {
  displayName: string;
  subject?: string;
  contentJson: unknown;
  consentNamePublic: boolean;
  consentRulesAccepted: boolean;
  /** Honeypot field: must stay empty. */
  website?: string;
}
