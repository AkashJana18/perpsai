import { MemoryStore } from "@/lib/db/memory";
import { SupabaseStore } from "@/lib/db/supabase";
import type { Storage } from "@/types/db";

let instance: Storage | null = null;

export function getStorage(): Storage {
  if (instance) return instance;

  const url = process.env.SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY;

  if (url && anonKey) {
    instance = new SupabaseStore(url, anonKey);
  } else {
    console.warn(
      "SUPABASE_URL not set: using in-memory storage (data resets on restart)",
    );
    instance = new MemoryStore();
  }

  return instance;
}
