import type { AssessmentProfile } from "../types";
import { isSupabaseConfigured, supabase } from "../lib/supabase";

export const AI_MENTOR_SETUP_MESSAGE =
  "The AI mentor needs the Supabase edge function and a server-side Gemini key before it can answer. Nothing was sent.";

export interface MentorMessage {
  role: "user" | "assistant";
  content: string;
}

export type MentorProfileSummary = Pick<
  AssessmentProfile,
  "stage" | "streamLabel" | "degreeName" | "yearStage" | "goals" | "specialization"
>;

export interface MentorContext {
  profile?: MentorProfileSummary;
  topRoles?: { role: string; score: number }[];
  skillGaps?: string[];
}

export type MentorResponse = { ok: true; text: string } | { ok: false; error: string };

export async function askMentor(
  messages: MentorMessage[],
  context: MentorContext = {},
): Promise<MentorResponse> {
  if (!isSupabaseConfigured || !supabase) {
    return { ok: false, error: AI_MENTOR_SETUP_MESSAGE };
  }

  try {
    const { data, error } = await supabase.functions.invoke("ai-mentor", {
      body: {
        messages: messages.slice(-12),
        context: {
          stage: context.profile?.stage,
          stream: context.profile?.streamLabel,
          degree: context.profile?.degreeName,
          yearStage: context.profile?.yearStage,
          goals: context.profile?.goals,
          specialization: context.profile?.specialization,
          topRoles: context.topRoles,
          skillGaps: context.skillGaps,
        },
      },
    });

    if (error) {
      let message = error.message || "The mentor could not answer right now.";
      const context = (error as { context?: Response }).context;
      if (context) {
        try {
          const body = (await context.json()) as { error?: unknown };
          if (typeof body?.error === "string" && body.error.trim()) message = body.error;
        } catch {
          // Keep the SDK message when the function returned a non-JSON body.
        }
      }
      return { ok: false, error: message };
    }

    const text = typeof data?.text === "string" ? data.text : "";
    if (!text.trim()) {
      return { ok: false, error: "The mentor returned an empty answer. Try rephrasing." };
    }
    return { ok: true, text };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "The mentor could not answer right now.",
    };
  }
}
