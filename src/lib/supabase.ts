import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { BleacherComment, BleacherReactionType } from "./types";

export interface PersistenceOutcome {
  persisted: boolean;
  storage: "supabase" | "memory";
  error?: string;
}

export interface SubmissionRecord {
  queue_id: string;
  project_name: string;
  builder_name: string;
  live_url: string;
  category: string;
  division?: string | null;
  conference?: string | null;
  hometown?: string | null;
  tagline?: string | null;
  funding_status: string;
  outside_capital_raised: string;
  open_to: string[];
  stack_tools: string[];
  team_size: number;
  days_to_ship: number;
  hours_logged: number;
  burn_usd: number;
  seo_score: number | null;
  geo_score: number | null;
  estimated_overall: number;
  estimated_farm_tier: string;
}

export interface PickEmRecord {
  ticket_id: string;
  predictor_name: string;
  pick_first: string;
  pick_second: string;
  pick_third: string;
  real_money_wagering: boolean;
}

export interface DerbyWaitlistRecord {
  pass_number: string;
  name: string;
  email: string;
  role: string;
  stack?: string | null;
  tier?: string | null;
}

export interface BirdDogRecord {
  nomination_id: string;
  bird_dog_handle: string;
  project_name: string;
  live_url: string;
  division: string;
  why_sleeper: string;
  status: string;
}

export interface CoachApplicationRecord {
  application_id: string;
  name: string;
  email: string;
  role: string;
  proof_url?: string | null;
  bio: string;
  status: string;
}

export interface OwnersBoxLeadRecord {
  application_id: string;
  franchise_name: string;
  principal_name: string;
  email: string;
  focus_division: string;
  grant_tier: string;
  thesis: string;
  status: string;
}

interface MemoryStore {
  submissions: SubmissionRecord[];
  reactions: Array<{ card_slug: string; reaction: BleacherReactionType }>;
  comments: BleacherComment[];
  pickEm: PickEmRecord[];
  derbyWaitlist: DerbyWaitlistRecord[];
  birdDogs: BirdDogRecord[];
  coaches: CoachApplicationRecord[];
  ownersBox: OwnersBoxLeadRecord[];
}

const globalForStore = globalThis as unknown as {
  __buntlessMemoryStore?: MemoryStore;
  __buntlessSupabaseClient?: SupabaseClient | null;
  __buntlessSupabaseTestClient?: SupabaseClient | null;
};

function getMemoryStore(): MemoryStore {
  if (!globalForStore.__buntlessMemoryStore) {
    globalForStore.__buntlessMemoryStore = {
      submissions: [],
      reactions: [],
      comments: [],
      pickEm: [],
      derbyWaitlist: [],
      birdDogs: [],
      coaches: [],
      ownersBox: [],
    };
  }
  return globalForStore.__buntlessMemoryStore;
}

export function resetMemoryStoreForTests(): void {
  globalForStore.__buntlessMemoryStore = undefined;
}

export function setSupabaseClientForTests(client: SupabaseClient | null): void {
  globalForStore.__buntlessSupabaseTestClient = client;
}

function isVitestRuntime(): boolean {
  return process.env.VITEST === "true" || process.env.NODE_ENV === "test";
}

export function getSupabaseAdminClient(): SupabaseClient | null {
  if (globalForStore.__buntlessSupabaseTestClient) {
    return globalForStore.__buntlessSupabaseTestClient;
  }
  if (isVitestRuntime()) {
    return null;
  }
  if (globalForStore.__buntlessSupabaseClient !== undefined) {
    return globalForStore.__buntlessSupabaseClient;
  }

  const url =
    process.env.SUPABASE_URL?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
    process.env.SUPABASE_SECRET_KEY?.trim();

  if (!url || !serviceKey) {
    globalForStore.__buntlessSupabaseClient = null;
    return null;
  }

  globalForStore.__buntlessSupabaseClient = createClient(url, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
  return globalForStore.__buntlessSupabaseClient;
}

export async function persistBuildSubmission(
  record: SubmissionRecord
): Promise<PersistenceOutcome> {
  const client = getSupabaseAdminClient();
  if (!client) {
    getMemoryStore().submissions.push(record);
    return { persisted: true, storage: "memory" };
  }

  const { error } = await client.from("buntless_submissions").insert(record);
  if (error) {
    return { persisted: false, storage: "supabase", error: error.message };
  }
  return { persisted: true, storage: "supabase" };
}

export async function persistBleacherReaction(
  cardSlug: string,
  reaction: BleacherReactionType
): Promise<PersistenceOutcome> {
  const client = getSupabaseAdminClient();
  if (!client) {
    getMemoryStore().reactions.push({ card_slug: cardSlug, reaction });
    return { persisted: true, storage: "memory" };
  }

  const { error } = await client
    .from("buntless_bleachers_reactions")
    .insert({ card_slug: cardSlug, reaction });
  if (error) {
    return { persisted: false, storage: "supabase", error: error.message };
  }
  return { persisted: true, storage: "supabase" };
}

export async function persistBleacherComment(
  comment: BleacherComment
): Promise<PersistenceOutcome> {
  const client = getSupabaseAdminClient();
  if (!client) {
    getMemoryStore().comments.unshift(comment);
    return { persisted: true, storage: "memory" };
  }

  const { error } = await client.from("buntless_bleachers_comments").insert({
    card_slug: comment.cardSlug,
    author: comment.author,
    handle: comment.handle,
    reaction: comment.reaction,
    body: comment.body,
    is_official_note: Boolean(comment.isOfficialNote),
  });
  if (error) {
    return { persisted: false, storage: "supabase", error: error.message };
  }
  return { persisted: true, storage: "supabase" };
}

export async function loadPersistedBleachers(cardSlug: string): Promise<{
  storage: "supabase" | "memory";
  reactionDeltas: Record<BleacherReactionType, number>;
  comments: BleacherComment[];
}> {
  const reactionDeltas: Record<BleacherReactionType, number> = {
    moonshot: 0,
    heat: 0,
    gold_glove: 0,
    error: 0,
  };

  const client = getSupabaseAdminClient();
  if (!client) {
    const store = getMemoryStore();
    for (const r of store.reactions) {
      if (r.card_slug === cardSlug && r.reaction in reactionDeltas) {
        reactionDeltas[r.reaction] += 1;
      }
    }
    const comments = store.comments.filter((c) => c.cardSlug === cardSlug);
    return { storage: "memory", reactionDeltas, comments };
  }

  const [reactionsRes, commentsRes] = await Promise.all([
    client
      .from("buntless_bleachers_reactions")
      .select("reaction")
      .eq("card_slug", cardSlug),
    client
      .from("buntless_bleachers_comments")
      .select("id, card_slug, author, handle, reaction, body, is_official_note, created_at")
      .eq("card_slug", cardSlug)
      .order("created_at", { ascending: false })
      .limit(50),
  ]);

  if (!reactionsRes.error && Array.isArray(reactionsRes.data)) {
    for (const row of reactionsRes.data as Array<{ reaction: string }>) {
      if (row.reaction in reactionDeltas) {
        reactionDeltas[row.reaction as BleacherReactionType] += 1;
      }
    }
  }

  const comments: BleacherComment[] =
    !commentsRes.error && Array.isArray(commentsRes.data)
      ? (
          commentsRes.data as Array<{
            id: string;
            card_slug: string;
            author: string;
            handle: string;
            reaction: BleacherReactionType;
            body: string;
            is_official_note: boolean;
            created_at: string;
          }>
        ).map((row) => ({
          id: row.id,
          cardSlug: row.card_slug,
          author: row.author,
          handle: row.handle,
          reaction: row.reaction,
          body: row.body,
          createdAt: row.created_at,
          isOfficialNote: row.is_official_note,
        }))
      : [];

  return { storage: "supabase", reactionDeltas, comments };
}

export async function persistPickEmBracket(
  record: PickEmRecord
): Promise<PersistenceOutcome> {
  const client = getSupabaseAdminClient();
  if (!client) {
    getMemoryStore().pickEm.push(record);
    return { persisted: true, storage: "memory" };
  }

  const { error } = await client
    .from("buntless_pick_em_brackets")
    .insert(record);
  if (error) {
    return { persisted: false, storage: "supabase", error: error.message };
  }
  return { persisted: true, storage: "supabase" };
}

export async function persistDerbyWaitlist(
  record: DerbyWaitlistRecord
): Promise<PersistenceOutcome> {
  const client = getSupabaseAdminClient();
  if (!client) {
    getMemoryStore().derbyWaitlist.push(record);
    return { persisted: true, storage: "memory" };
  }

  const { error } = await client.from("buntless_derby_waitlist").insert(record);
  if (error) {
    return { persisted: false, storage: "supabase", error: error.message };
  }
  return { persisted: true, storage: "supabase" };
}

export async function persistBirdDogNomination(
  record: BirdDogRecord
): Promise<PersistenceOutcome> {
  const client = getSupabaseAdminClient();
  if (!client) {
    getMemoryStore().birdDogs.push(record);
    return { persisted: true, storage: "memory" };
  }

  const { error } = await client
    .from("buntless_bird_dog_nominations")
    .insert(record);
  if (error) {
    return { persisted: false, storage: "supabase", error: error.message };
  }
  return { persisted: true, storage: "supabase" };
}

export async function persistCoachApplication(
  record: CoachApplicationRecord
): Promise<PersistenceOutcome> {
  const client = getSupabaseAdminClient();
  if (!client) {
    getMemoryStore().coaches.push(record);
    return { persisted: true, storage: "memory" };
  }

  const { error } = await client
    .from("buntless_coach_applications")
    .insert(record);
  if (error) {
    return { persisted: false, storage: "supabase", error: error.message };
  }
  return { persisted: true, storage: "supabase" };
}

export async function persistOwnersBoxLead(
  record: OwnersBoxLeadRecord
): Promise<PersistenceOutcome> {
  const client = getSupabaseAdminClient();
  if (!client) {
    getMemoryStore().ownersBox.push(record);
    return { persisted: true, storage: "memory" };
  }

  const { error } = await client
    .from("buntless_owners_box_leads")
    .insert(record);
  if (error) {
    return { persisted: false, storage: "supabase", error: error.message };
  }
  return { persisted: true, storage: "supabase" };
}
