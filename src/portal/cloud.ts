/* Shared database: Firebase Auth + Firestore over REST (no SDK).
   Layout: one document per client at clients/{uid}; each holds that client's
   slice of the system (client, project, payments, photos, docs, msgs, notes).
   Rules keep a client to their own document; the admin account reads all. */
import type { Client, DB, Doc, Msg, Note, Payment, Photo, Project } from './db';

export type CloudCfg = { apiKey: string; projectId: string };

declare global {
    interface Window {
        KEBT_FIREBASE?: { apiKey?: string; projectId?: string } | null;
    }
}

export const GOOGLE_CLIENT_ID = '504300045993-2v874dt4ino93gi1nn55ajjit9cufchn.apps.googleusercontent.com';

export const ADMIN_UID = 'ZvTRRHHavOeZU746FppzlmUmef22';
export const ADMIN_EMAIL = 'kebt4business@gmail.com';

const CFG_LS = 'kebt.firebase.v1';
const SES_LS = 'kebt.auth.v2';

const DEFAULT_CFG: CloudCfg = { apiKey: 'AIzaSyAXaneLnB7Pq-EjcgLYaqjEA432dH1dnII', projectId: 'kebt-app' };

export function readCloudCfg(): CloudCfg | null {
    const g = typeof window !== 'undefined' ? window.KEBT_FIREBASE : null;
    if (g && g.apiKey && g.projectId) return { apiKey: String(g.apiKey), projectId: String(g.projectId) };
    try {
        const raw = localStorage.getItem(CFG_LS);
        if (raw) {
            const c = JSON.parse(raw) as Partial<CloudCfg>;
            if (c.apiKey && c.projectId) return { apiKey: String(c.apiKey), projectId: String(c.projectId) };
        }
    } catch {
        /* ignore */
    }
    return DEFAULT_CFG;
}

export function saveCloudCfg(raw: string): CloudCfg | null {
    const txt = raw.trim();
    if (!txt) {
        localStorage.removeItem(CFG_LS);
        return null;
    }
    let parsed: Record<string, unknown>;
    try {
        parsed = JSON.parse(txt) as Record<string, unknown>;
    } catch {
        throw new Error('النص مش JSON صحيح');
    }
    const apiKey = String(parsed.apiKey || '');
    const projectId = String(parsed.projectId || '');
    if (!apiKey || !projectId) throw new Error('لازم apiKey و projectId');
    localStorage.setItem(CFG_LS, JSON.stringify({ apiKey, projectId }));
    return { apiKey, projectId };
}

/* ---------- auth ---------- */

export type AuthSession = {
    uid: string;
    email: string;
    idToken: string;
    refreshToken: string;
    exp: number;
    role: 'client' | 'admin';
    clientId?: string;
};

export function readAuth(): AuthSession | null {
    try {
        const raw = localStorage.getItem(SES_LS);
        if (raw) return JSON.parse(raw) as AuthSession;
    } catch {
        /* ignore */
    }
    return null;
}

export function writeAuth(s: AuthSession | null) {
    try {
        if (s) localStorage.setItem(SES_LS, JSON.stringify(s));
        else localStorage.removeItem(SES_LS);
    } catch {
        /* ignore */
    }
}

const idUrl = (c: CloudCfg, path: string) => `https://identitytoolkit.googleapis.com/v1/accounts:${path}?key=${c.apiKey}`;

type IdResp = { localId?: string; email?: string; idToken?: string; refreshToken?: string; expiresIn?: string; error?: { message?: string } };

async function idCall(url: string, body: unknown): Promise<IdResp> {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const j = (await r.json()) as IdResp;
    if (!r.ok) throw new Error(j.error?.message || 'auth ' + r.status);
    return j;
}

export const emailForPhone = (phone: string) => phone.replace(/\D/g, '') + '@kebt.app';

export async function signUp(cfg: CloudCfg, phone: string, password: string): Promise<AuthSession> {
    const j = await idCall(idUrl(cfg, 'signUp'), { email: emailForPhone(phone), password, returnSecureToken: true });
    return {
        uid: String(j.localId), email: String(j.email), idToken: String(j.idToken), refreshToken: String(j.refreshToken),
        exp: Date.now() + Number(j.expiresIn || 3600) * 1000, role: 'client',
    };
}

export async function signIn(cfg: CloudCfg, email: string, password: string): Promise<AuthSession> {
    const j = await idCall(idUrl(cfg, 'signInWithPassword'), { email, password, returnSecureToken: true });
    const uid = String(j.localId);
    return {
        uid, email: String(j.email), idToken: String(j.idToken), refreshToken: String(j.refreshToken),
        exp: Date.now() + Number(j.expiresIn || 3600) * 1000, role: uid === ADMIN_UID ? 'admin' : 'client',
    };
}

export type GoogleProfile = { name: string; email: string; photo?: string };

export async function signInWithGoogle(cfg: CloudCfg, googleIdToken: string): Promise<{ session: AuthSession; profile: GoogleProfile }> {
    const j = await idCall(idUrl(cfg, 'signInWithIdp'), {
        postBody: 'id_token=' + encodeURIComponent(googleIdToken) + '&providerId=google.com',
        requestUri: typeof location !== 'undefined' ? location.origin : '',
        returnSecureToken: true,
    });
    const uid = String(j.localId);
    const session: AuthSession = {
        uid, email: String(j.email || ''), idToken: String(j.idToken), refreshToken: String(j.refreshToken),
        exp: Date.now() + Number(j.expiresIn || 3600) * 1000, role: uid === ADMIN_UID ? 'admin' : 'client',
    };
    return { session, profile: { name: String(j.displayName || ''), email: String(j.email || ''), photo: j.photoUrl ? String(j.photoUrl) : undefined } };
}

export async function signInWithGoogleToken(cfg: CloudCfg, accessToken: string): Promise<{ session: AuthSession; profile: GoogleProfile }> {
    const j = await idCall(idUrl(cfg, 'signInWithIdp'), {
        postBody: 'access_token=' + encodeURIComponent(accessToken) + '&providerId=google.com',
        requestUri: typeof location !== 'undefined' ? location.origin : '',
        returnSecureToken: true,
    });
    const uid = String(j.localId);
    const session: AuthSession = {
        uid, email: String(j.email || ''), idToken: String(j.idToken), refreshToken: String(j.refreshToken),
        exp: Date.now() + Number(j.expiresIn || 3600) * 1000, role: uid === ADMIN_UID ? 'admin' : 'client',
    };
    return { session, profile: { name: String(j.displayName || ''), email: String(j.email || '') } };
}

export async function refresh(cfg: CloudCfg, s: AuthSession): Promise<AuthSession> {
    const r = await fetch(`https://securetoken.googleapis.com/v1/token?key=${cfg.apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `grant_type=refresh_token&refresh_token=${encodeURIComponent(s.refreshToken)}`,
    });
    const j = (await r.json()) as { id_token?: string; refresh_token?: string; expires_in?: string; user_id?: string };
    if (!r.ok || !j.id_token) throw new Error('refresh failed');
    const next: AuthSession = {
        ...s, idToken: j.id_token, refreshToken: j.refresh_token || s.refreshToken,
        exp: Date.now() + Number(j.expires_in || 3600) * 1000, uid: j.user_id || s.uid,
    };
    writeAuth(next);
    return next;
}

export async function fresh(cfg: CloudCfg, s: AuthSession): Promise<AuthSession> {
    if (s.exp - Date.now() > 60_000) return s;
    return refresh(cfg, s);
}

export async function sendReset(cfg: CloudCfg, email: string): Promise<void> {
    await idCall(idUrl(cfg, 'sendOobCode'), { requestType: 'PASSWORD_RESET', email });
}

export async function changePassword(cfg: CloudCfg, s: AuthSession, newPass: string): Promise<void> {
    const t = await fresh(cfg, s);
    await idCall(idUrl(cfg, 'update'), { idToken: t.idToken, password: newPass, returnSecureToken: true });
}

/* ---------- firestore ---------- */

export type Bundle = {
    client: Client;
    project?: Project;
    payments: Payment[];
    photos: Photo[];
    docs: Doc[];
    msgs: Msg[];
    notes: Note[];
};

const docsUrl = (c: CloudCfg) => `https://firestore.googleapis.com/v1/projects/${c.projectId}/databases/(default)/documents`;

type FsDoc = { name?: string; fields?: { json?: { stringValue?: string }; lead?: { booleanValue?: boolean }; phone?: { stringValue?: string } } };

export async function putBundle(cfg: CloudCfg, s: AuthSession, id: string, b: Bundle, lead = false): Promise<void> {
    const t = await fresh(cfg, s);
    const r = await fetch(`${docsUrl(cfg)}/clients/${id}?key=${cfg.apiKey}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t.idToken },
        body: JSON.stringify({
            fields: {
                json: { stringValue: JSON.stringify(b) },
                phone: { stringValue: b.client.phone || '' },
                lead: { booleanValue: !!lead },
            },
        }),
    });
    if (!r.ok) throw new Error('save ' + r.status);
}

export async function getBundle(cfg: CloudCfg, s: AuthSession, id: string): Promise<Bundle | null> {
    const t = await fresh(cfg, s);
    const r = await fetch(`${docsUrl(cfg)}/clients/${id}?key=${cfg.apiKey}`, { headers: { Authorization: 'Bearer ' + t.idToken } });
    if (r.status === 404) return null;
    if (!r.ok) throw new Error('read ' + r.status);
    const j = (await r.json()) as FsDoc;
    const raw = j.fields?.json?.stringValue;
    return raw ? (JSON.parse(raw) as Bundle) : null;
}

export async function listBundles(cfg: CloudCfg, s: AuthSession): Promise<Bundle[]> {
    const t = await fresh(cfg, s);
    const out: Bundle[] = [];
    let pageToken = '';
    for (let i = 0; i < 10; i++) {
        const url = `${docsUrl(cfg)}/clients?pageSize=100&key=${cfg.apiKey}${pageToken ? '&pageToken=' + encodeURIComponent(pageToken) : ''}`;
        const r = await fetch(url, { headers: { Authorization: 'Bearer ' + t.idToken } });
        if (!r.ok) throw new Error('list ' + r.status);
        const j = (await r.json()) as { documents?: FsDoc[]; nextPageToken?: string };
        for (const d of j.documents || []) {
            const raw = d.fields?.json?.stringValue;
            if (!raw) continue;
            // a request its owner already took over is no longer a lead
            const docId0 = (d.name || '').split('/').pop() || '';
            if (docId0.startsWith('push-')) continue; // push subscriptions live here too, not clients
            if (docId0.startsWith('lead-') && d.fields?.lead?.booleanValue === false) continue;
            const b = JSON.parse(raw) as Bundle;
            const docId = (d.name || '').split('/').pop();
            if (docId) b.client.id = docId;
            out.push(b);
        }
        pageToken = j.nextPageToken || '';
        if (!pageToken) break;
    }
    return out;
}

/* ---------- DB <-> bundles ---------- */

export function splitBundle(db: DB, clientId: string): Bundle | null {
    const client = db.clients.find((c) => c.id === clientId);
    if (!client) return null;
    return {
        client,
        project: db.projects.find((p) => p.clientId === clientId),
        payments: db.payments.filter((x) => x.clientId === clientId),
        photos: db.photos.filter((x) => x.clientId === clientId),
        docs: db.docs.filter((x) => x.clientId === clientId),
        msgs: db.msgs.filter((x) => x.clientId === clientId),
        notes: db.notes.filter((x) => x.clientId === clientId),
    };
}

export function mergeBundles(base: DB, bundles: Bundle[]): DB {
    const db: DB = { ...base, clients: [], projects: [], payments: [], photos: [], docs: [], msgs: [], notes: [] };
    for (const b of bundles) {
        db.clients.push(b.client);
        if (b.project) db.projects.push(b.project);
        db.payments.push(...(b.payments || []));
        db.photos.push(...(b.photos || []));
        db.docs.push(...(b.docs || []));
        db.msgs.push(...(b.msgs || []));
        db.notes.push(...(b.notes || []));
    }
    return db;
}

/* ---------- leads: a request that has not become an account yet ---------- */

/** Save a request without any account (allowed by the public create rule). */
export async function postLead(cfg: CloudCfg, id: string, b: Bundle): Promise<boolean> {
    const r = await fetch(`${docsUrl(cfg)}/clients/${id}?key=${cfg.apiKey}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            fields: {
                json: { stringValue: JSON.stringify(b) },
                phone: { stringValue: b.client.phone || '' },
                lead: { booleanValue: true },
            },
        }),
    });
    return r.ok;
}

/** The signed-in person's own un-converted request (one per phone, so it is a plain read). */
export async function getLead(cfg: CloudCfg, s: AuthSession, phone: string): Promise<Bundle | null> {
    return getBundle(cfg, s, 'lead-' + phone);
}

/** Mark a request as taken over by the account, so it stops showing as a new lead. */
export async function markLeadTaken(cfg: CloudCfg, s: AuthSession, phone: string): Promise<void> {
    const t = await fresh(cfg, s);
    await fetch(`${docsUrl(cfg)}/clients/lead-${phone}?updateMask.fieldPaths=lead&key=${cfg.apiKey}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t.idToken },
        body: JSON.stringify({ fields: { lead: { booleanValue: false } } }),
    });
}
