import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import {
  createAiMentorHandler,
  type SupabaseAdminLike,
} from "./handler.ts";

const handler = createAiMentorHandler({
  env: { get: (name) => Deno.env.get(name) },
  fetchImpl: fetch,
  createAdmin: (url, key) =>
    createClient(url, key, { auth: { persistSession: false } }) as unknown as SupabaseAdminLike,
});

Deno.serve(handler);
