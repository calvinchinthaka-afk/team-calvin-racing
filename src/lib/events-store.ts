// Where free listings are kept. Live: Supabase, once PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_KEY are set.
// `npm run dev` without them: a practice copy in this browser only, so the pages can be tried out.
import type { Listing } from './events-directory';

const URL_ = import.meta.env.PUBLIC_SUPABASE_URL as string | undefined;
const KEY = import.meta.env.PUBLIC_SUPABASE_KEY as string | undefined;
export const mode: 'live' | 'practice' | 'off' = URL_ && KEY ? 'live' : import.meta.env.DEV ? 'practice' : 'off';

export type Draft = Omit<Listing, 'id' | 'status'>;
export interface Me { email: string; admin: boolean }
export interface Store {
  me(): Promise<Me | null>;
  /** Returns true if signed in at once, false if the person must open a link in their email. */
  signIn(email: string): Promise<boolean>;
  signOut(): Promise<void>;
  mine(): Promise<Listing[]>;
  waiting(): Promise<Listing[]>;
  save(d: Draft, id?: string): Promise<void>;
  remove(id: string): Promise<void>;
  decide(id: string, status: 'approved' | 'rejected'): Promise<void>;
}

const cols = 'id,title,type,starts,ends,region,place,venue,host,free_entry,link,summary,status';

/** Approved listings, for the public page. No sign-in and no library needed. */
export async function approved(): Promise<Listing[]> {
  if (mode === 'practice') return read().filter((l) => l.status === 'approved');
  if (mode === 'off') return [];
  const r = await fetch(`${URL_}/rest/v1/event_listings?select=${cols}&status=eq.approved&order=starts`, { headers: { apikey: KEY! } });
  if (!r.ok) throw new Error('Listings could not be loaded.');
  return r.json();
}

const read = (): Listing[] => { try { return JSON.parse(localStorage.getItem('tcr-practice-events') || '[]'); } catch { return []; } };
const write = (l: Listing[]) => localStorage.setItem('tcr-practice-events', JSON.stringify(l));

function practice(): Store {
  return {
    async me() { const email = localStorage.getItem('tcr-practice-me'); return email ? { email, admin: true } : null; },
    async signIn(email) { localStorage.setItem('tcr-practice-me', email); return true; },
    async signOut() { localStorage.removeItem('tcr-practice-me'); },
    async mine() { return read(); },
    async waiting() { return read().filter((l) => l.status === 'pending'); },
    async save(d, id) { const all = read(); const row = { ...d, id: id ?? crypto.randomUUID(), status: 'pending' as const }; write(id ? all.map((l) => (l.id === id ? row : l)) : [...all, row]); },
    async remove(id) { write(read().filter((l) => l.id !== id)); },
    async decide(id, status) { write(read().map((l) => (l.id === id ? { ...l, status } : l))); },
  };
}

async function live(): Promise<Store> {
  const { createClient } = await import('@supabase/supabase-js');
  const db = createClient(URL_!, KEY!);
  const ok = <T,>({ data, error }: { data: T; error: { message: string } | null }) => { if (error) throw new Error(error.message); return data; };
  const user = async () => (await db.auth.getSession()).data.session?.user;
  return {
    async me() { const u = await user(); return u ? { email: u.email ?? '', admin: u.app_metadata?.role === 'admin' } : null; },
    async signIn(email) { ok(await db.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + location.pathname } })); return false; },
    async signOut() { await db.auth.signOut(); },
    async mine() { const u = await user(); return u ? (ok(await db.from('event_listings').select(cols).eq('owner', u.id).order('starts')) as Listing[]) : []; },
    async waiting() { return ok(await db.from('event_listings').select(cols).eq('status', 'pending').order('starts')) as Listing[]; },
    async save(d, id) { const t = db.from('event_listings'); ok(await (id ? t.update(d).eq('id', id) : t.insert(d))); },
    async remove(id) { ok(await db.from('event_listings').delete().eq('id', id)); },
    async decide(id, status) { ok(await db.from('event_listings').update({ status }).eq('id', id)); },
  };
}

export const openStore = async (): Promise<Store> => (mode === 'live' ? live() : practice());
