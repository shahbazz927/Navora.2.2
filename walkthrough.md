# Security Summary

During the full-stack audit and hardening pass of NAVORA, security controls were reviewed across Supabase RLS policies, the Edge Function AI proxy, client storage/session isolation, external URL handling, and dependency hygiene:

1. **External Link & Scheme Sanitization (`src/lib/text.ts`, `src/pages/StudyAbroad.tsx`, `src/pages/UniversityDetail.tsx`)**
   - Added `safeExternalUrl(url?: string | null): string | null` validating parsed URLs with an explicit `https:` / `http:` allowlist before rendering anchor tags for university websites, source links, country government portals, and scholarship portals.
   - Blocks `javascript:`, `data:`, and `vbscript:` URI injection vectors.

2. **Edge Function Quota Integrity & Origin Policy (`supabase/functions/ai-mentor/index.ts`)**
   - Deferred `ai_usage` row insertion until after Gemini returns a non-empty `200 OK` answer, preventing upstream failures from exhausting daily user/guest quotas.
   - Aligned `AI_DAILY_FREE_LIMIT` default to `10` (matching client expectations) and added configurable `ALLOWED_ORIGIN` CORS header support (`Deno.env.get("ALLOWED_ORIGIN") ?? "*"`).

3. **AI Quota Client Persistence (`src/context/AppContext.tsx`, `src/components/AIChatModal.tsx`, `supabase/migrations/0004_ai_usage_and_indexes.sql`)**
   - Removed quota burn before `askMentor()` completes and prevented `signOut()` from resetting the guest AI message counter back to 10.
   - Added read-only RLS policy `"ai_usage owner read"` (`auth.uid() = user_id`) and composite indexes on `ai_usage` and `profiles(email)` so authenticated clients can reconcile usage accurately without client write access to `ai_usage`.

4. **Database Persistence Error Surfacing & Input Validation (`src/context/AppContext.tsx`, `src/components/MentorBookingModal.tsx`, `src/pages/Mentor.tsx`, `src/components/dashboard/NavoraProModal.tsx`)**
   - Converted `addMentorRequest` to an async transaction checking `{ error }` and returning explicit persistence status rather than assuming silent success.
   - Enforced email/WhatsApp and full-name input validation before submission.

5. **Unused Server Dependency Removal (`package.json`)**
   - Removed unused `@google/genai`, `express`, `dotenv`, and `@types/express` from client package manifests to minimize supply-chain surface.

## PoC Verification

- **URL Scheme Injection Guard (`safeExternalUrl`)**: Verified via runtime Node ESM assertion that `javascript:alert(1)` and `data:text/html,<script>alert(1)</script>` resolve to `null` while `https://mit.edu` and `http://example.edu/path` resolve safely.
- **Engine & Role Eligibility Isolation (`npm run check:engines`)**: Passed all assertions covering 22 Engineering roles, 15 final-year eligible roles, Class 11 Commerce Marketing vs. Finance split, BBA progression, undecided calibration (`<= 20`), MBBS vs. B.Pharm medical license isolation, B.Ed duration order, and all 12 degree families + 4 parent sections.
- **TypeScript & Production Bundle Verification**: `tsc --noEmit` (`npm run lint`) and Vite build (`npm run build`) succeeded with zero errors.
