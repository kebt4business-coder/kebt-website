import React, { useEffect, useRef, useState } from 'react';
import './style.css';
import {
    AuthSession, emailForPhone, fresh, getBundle, listBundles, mergeBundles, putBundle,
    getLead, markLeadTaken, readAuth, readCloudCfg, signIn, signInWithGoogle, signInWithGoogleToken, signUp, splitBundle, writeAuth,
    GOOGLE_CLIENT_ID, ADMIN_EMAIL,
} from './cloud';
import { Btn, Chip, Tick } from './ui';
import {
    AREAS, DB, PACKAGES, Session, STAGES, STAGE_INDEX, STATUS_LABEL, UNITS, ATT_MAX_KB,
    dayLabel, fileToDataUrl, fmt, hashPass, imageToDataUrl, loadDB, makeSalt, pkgOf, readSession, saveDB, seedDB, storageMode,
    timeLabel, uid, writeSession, SEED_ADMIN, SEED_CLIENT,
} from './db';
import type { Client, Msg, MsgAtt, Payment } from './db';
import type { Bundle } from './cloud';

/* ---------------- app shell ---------------- */
const CLOUD = readCloudCfg();

/* الباقة بقت من غير افتراضي: لو الحساب لسه من غير باقة، بنقول «لم يحدد» بدل ما نفترض واحدة */
const hasPkg = (id?: string) => !!id && PACKAGES.some((p) => p.id === id);
const pkgName = (id?: string) => (hasPkg(id) ? pkgOf(id as string).name : 'لم يحدد');
const pkgPrice = (id?: string) => (hasPkg(id) ? pkgOf(id as string).price : 0);

/* a request that reached the «كلمة السر» step but was never finished: it lives only
   in this browser until the password is set, so nothing lands on the board meanwhile */
/* رقم الطلب بيتحسب من رقم الحساب نفسه، فمش بيتكرر بين عميلين ومش بيتغير */
const reqNoOf = (c: { id: string }) => {
    let h = 7;
    for (let i = 0; i < c.id.length; i++) h = (h * 131 + c.id.charCodeAt(i)) % 900000;
    return 100000 + h;
};
const PENDING_LS = 'kb-sup-pending';
const PENDING_DAYS = 30;
type PendingReq = { name: string; phone: string; size: string; region: string; need: string; items: string[]; no?: number; at: number };
const readPending = (): PendingReq | null => {
    try {
        const p = JSON.parse(localStorage.getItem(PENDING_LS) || 'null') as PendingReq | null;
        if (!p || !p.name || !p.phone) return null;
        if (p.at && Date.now() - p.at > PENDING_DAYS * 86400000) { localStorage.removeItem(PENDING_LS); return null; }
        return p;
    } catch { return null; }
};
const writePending = (p: PendingReq | null) => {
    try {
        if (p) localStorage.setItem(PENDING_LS, JSON.stringify(p));
        else localStorage.removeItem(PENDING_LS);
    } catch { /* ignore */ }
};

const digits = (v: string) => v.replace(/\D/g, '');
const phoneOk = (v: string) => /^01\d{9}$/.test(digits(v));

const emptyDB = (): DB => ({ v: 1, requestNo: 1042, users: [], clients: [], projects: [], payments: [], photos: [], docs: [], msgs: [], notes: [] });

/* keep the last loaded bundle in memory for this page session so coming back
   to «حسابي» paints instantly instead of re-booting and re-fetching */
let CACHED_DB: DB | null = null;
let CACHED_AUTH: AuthSession | null = null;

export function App() {
    const [db, setDb] = useState<DB | null>(null);
    const [session, setSession] = useState<Session | null>(readSession());
    const [toast, setToast] = useState<string>('');
    const [ready, setReady] = useState(false);
    const [loadErr, setLoadErr] = useState(false);

    const [auth, setAuth] = useState<AuthSession | null>(readAuth());
    const authRef = useRef<AuthSession | null>(auth);
    authRef.current = auth;
    /* الجلسة ممكن تضيع لوحدها (تنضيف تخزين، تحديث المتصفح، إعادة تثبيت)،
       فتوكن الدخول هو الأصل: منه بنعيد بناء الجلسة بدل ما نرجع لشاشة الدخول */
    const sessionFromAuth = (a: AuthSession): Session => ({
        userId: a.uid,
        role: a.role,
        clientId: a.role === 'client' ? a.uid : undefined,
    });

    const adoptLead = async (a: AuthSession, mine: Bundle | null): Promise<Bundle | null> => {
        if (!CLOUD || !mine || !mine.client.phone) return mine;
        try {
            const lead = await getLead(CLOUD, a, mine.client.phone);
            if (!lead || lead.client.id === a.uid) return mine;
            const merged: Bundle = {
                client: { ...mine.client, ...lead.client, id: a.uid, userId: a.uid },
                project: lead.project || mine.project,
                payments: lead.payments && lead.payments.length ? lead.payments : mine.payments,
                photos: lead.photos && lead.photos.length ? lead.photos : mine.photos,
                docs: lead.docs && lead.docs.length ? lead.docs : mine.docs,
                msgs: lead.msgs && lead.msgs.length ? lead.msgs : mine.msgs,
                notes: lead.notes && lead.notes.length ? lead.notes : mine.notes,
            };
            await putBundle(CLOUD, a, a.uid, merged);
            await markLeadTaken(CLOUD, a, mine.client.phone);
            return merged;
        } catch {
            return mine;
        }
    };

    const loadFor = async (a: AuthSession): Promise<DB> => {
        if (!CLOUD) return emptyDB();
        if (a.role === 'admin') return mergeBundles(emptyDB(), await listBundles(CLOUD, a));
        const mine = await getBundle(CLOUD, a, a.uid);
        const adopted = await adoptLead(a, mine);
        return mergeBundles(emptyDB(), adopted ? [adopted] : []);
    };

    useEffect(() => {
        let alive = true;
        (async () => {
            let next: DB | null = null;
            if (CLOUD && CACHED_DB && CACHED_AUTH) {
                /* paint from memory first, refresh in the background */
                setAuth(CACHED_AUTH);
                setSession({ userId: CACHED_AUTH.uid, role: CACHED_AUTH.role, clientId: CACHED_AUTH.role === 'client' ? CACHED_AUTH.uid : undefined });
                setDb(CACHED_DB);
                setReady(true);
            }
            if (CLOUD) {
                const a = readAuth();
                if (a) {
                    /* الجلسة محفوظة على الجهاز: بنرجّعها فورًا قبل أي شبكة،
                       ومفيش خروج تلقائي — الخروج بس لما العميل يدوس «خروج» */
                    writeSession(sessionFromAuth(a));
                    setAuth(a);
                    CACHED_AUTH = a;
                    setSession({ userId: a.uid, role: a.role, clientId: a.role === 'client' ? a.uid : undefined });
                    let failed = true;
                    for (let attempt = 0; attempt < 3; attempt++) {
                        try {
                            const fa = await fresh(CLOUD, a);
                            next = await loadFor(fa);
                            if (!alive) return;
                            setAuth(fa);
                            CACHED_AUTH = fa;
                            setSession({ userId: fa.uid, role: fa.role, clientId: fa.role === 'client' ? fa.uid : undefined });
                            failed = false;
                            break;
                        } catch {
                            if (attempt < 2) await new Promise((r) => window.setTimeout(r, 700 * (attempt + 1)));
                        }
                    }
                    if (failed) {
                        next = CACHED_DB || emptyDB();
                        if (alive) setLoadErr(true);
                    }
                } else {
                    next = emptyDB();
                }
            } else {
                const loaded = (await loadDB()) || seedDB();
                for (const u of loaded.users) {
                    if (!u.pass) {
                        const seed = u.login === SEED_ADMIN.login ? SEED_ADMIN.pass : u.login === SEED_CLIENT.login ? SEED_CLIENT.pass : '';
                        if (seed) u.pass = await hashPass(seed, u.salt);
                    }
                }
                if (!(await loadDB())) await saveDB(loaded);
                next = loaded;
            }
            if (!alive || !next) return;
            CACHED_DB = next;
            setDb(next);
            setReady(true);
        })();
        return () => {
            alive = false;
        };
    }, []);

    const say = (m: string) => {
        setToast(m);
        window.setTimeout(() => setToast(''), 2600);
    };

    const writeAt = useRef(0);

    /* live sync: pull the shared database every few seconds so messages,
       receipts and stage changes show up on the other side without a reload */
    useEffect(() => {
        if (!CLOUD || !ready) return;
        let alive = true;
        let prevMsgs = '';
        const tick = async () => {
            const a = authRef.current;
            if (!a || Date.now() - writeAt.current < 5000) return;
            try {
                const next = await loadFor(a);
                if (!alive) return;
                const sig = next.msgs.map((m) => m.id).join(',');
                if (sig !== prevMsgs) {
                    const fresh_ = next.msgs.filter((m) => m.from !== (a.role === 'admin' ? 'admin' : 'client'));
                    if (prevMsgs && fresh_.length) {
                        const last = fresh_[fresh_.length - 1];
                        if (Date.now() - last.at < 60000) {
                            setToast(a.role === 'admin' ? 'رسالة جديدة من العميل' : 'رسالة جديدة من كارما');
                            window.setTimeout(() => setToast(''), 2600);
                        }
                    }
                    prevMsgs = sig;
                }
                setDb(next);
            } catch {
                /* offline or token hiccup: try again on the next tick */
            }
        };
        const id = window.setInterval(tick, 5000);
        return () => {
            alive = false;
            window.clearInterval(id);
        };
    }, [ready]);

    const update = (fn: (d: DB) => void) => {
        writeAt.current = Date.now();
        setDb((prev) => {
            if (!prev) return prev;
            const next = JSON.parse(JSON.stringify(prev)) as DB;
            fn(next);
            void saveDB(next);
            const a = authRef.current;
            if (CLOUD && a) {
                if (a.role === 'admin') {
                    for (const c of next.clients) {
                        const b = splitBundle(next, c.id);
                        if (b) void putBundle(CLOUD, a, c.id, b).catch(() => undefined);
                    }
                } else {
                    const b = splitBundle(next, a.uid);
                    if (b) void putBundle(CLOUD, a, a.uid, b).catch(() => undefined);
                }
            }
            return next;
        });
    };

    const login = (s: Session) => {
        writeSession(s);
        try { localStorage.removeItem('kb-tab'); } catch { /* ignore */ }
        setSession(s);
    };
    const logout = () => {
        writeSession(null);
        setSession(null);
        writeAuth(null);
        setAuth(null);
        if (CLOUD) setDb(emptyDB());
    };
    const cloudAuth = async (a: AuthSession) => {
        writeAuth(a);
        /* الجلسة لازم تتحفظ كمان، مش تفضل في الذاكرة بس — ده اللي كان بيرجّع
           شاشة الدخول بعد ما التطبيق يتقفل ويتفتح تاني */
        writeSession(sessionFromAuth(a));
        setAuth(a);
        authRef.current = a;
        /* الجهاز ده بقى يعرف عميل — المداخل بعد كده توديه على الدخول مش على التسجيل */
        try { localStorage.setItem('kb-known', a.uid); } catch { /* ignore */ }
        /* a fresh sign-in starts on «تواصل مع المسؤول» */
        try { localStorage.removeItem('kb-tab'); } catch { /* ignore */ }
        const d = await loadFor(a);
        setDb(d);
        setSession({ userId: a.uid, role: a.role, clientId: a.role === 'client' ? a.uid : undefined });
    };

    const refreshAll = async () => {
        if (!CLOUD) {
            const loaded = await loadDB();
            if (loaded) setDb(loaded);
            return;
        }
        const a = authRef.current;
        if (!a) return;
        const fa = await fresh(CLOUD, a);
        const next = await loadFor(fa);
        CACHED_DB = next;
        CACHED_AUTH = fa;
        setAuth(fa);
        writeSession(sessionFromAuth(fa));
        setSession(sessionFromAuth(fa));
        setDb(next);
    };

    const retryLoad = async () => {
        const a = authRef.current || readAuth();
        if (!a || !CLOUD) return;
        try {
            const fa = await fresh(CLOUD, a);
            const d = await loadFor(fa);
            setAuth(fa);
            CACHED_AUTH = fa;
            setDb(d);
            CACHED_DB = d;
            writeSession(sessionFromAuth(fa));
            setSession(sessionFromAuth(fa));
            setLoadErr(false);
        } catch {
            setLoadErr(true);
        }
    };

    /* رجوع التطبيق من الخلفية أو رجوع النت: بنحاول تاني بدل ما نسيب العميل على شاشة مقفولة */
    useEffect(() => {
        if (!CLOUD) return;
        const onBack = () => {
            if (document.visibilityState !== 'visible') return;
            const a = authRef.current || readAuth();
            if (!a) return;
            void retryLoad();
        };
        document.addEventListener('visibilitychange', onBack);
        window.addEventListener('online', onBack);
        window.addEventListener('focus', onBack);
        return () => {
            document.removeEventListener('visibilitychange', onBack);
            window.removeEventListener('online', onBack);
            window.removeEventListener('focus', onBack);
        };
    }, []);

    if (!ready || !db) return (
        <div className="kb-skel" dir="rtl" aria-busy="true" aria-label="بحمّل بياناتك">
            <div className="kb-skelhead">
                <div className="kb-skelbar w40" />
                <div className="kb-skelbar w25" />
                <div className="kb-skelcirc" />
            </div>
            <div className="kb-skelrow" />
            <div className="kb-skelcard">
                <div className="kb-skelbar w60" />
                <div className="kb-skelbar w80" />
                <div className="kb-skelbar w50" />
            </div>
            <div className="kb-skelcard">
                <div className="kb-skelbar w70" />
                <div className="kb-skelbar w45" />
            </div>
        </div>
    );

    const client = session?.role === 'client' ? db.clients.find((c) => c.id === session.clientId) : undefined;
    /* لو في توكن أو جلسة عميل محفوظة، ممنوع تظهر شاشة الدخول — بنفضل على التحميل
       أو على شاشة «جرّب تاني»، والخروج بيحصل بس بضغطة العميل */
    const savedClient = session?.role === 'client' || auth?.role === 'client';

    if (savedClient && !client) {
        return (
            <div dir="rtl" className="kb-app">
                <div className="kb-gate">
                    <h2 className="kb-h2">مش قادر أحمّل بياناتك دلوقتي</h2>
                    <p className="kb-micro">{loadErr ? 'النت فصل أو السيرفر مش راد. حسابك لسه متسجل على الجهاز — جرّب تاني.' : 'بنجهّز بياناتك…'}</p>
                    <div className="kb-gatecard">
                        <button className="kb-btn kb-btnprimary" onClick={() => { setLoadErr(false); void retryLoad(); }}>جرّب تاني</button>
                        <button className="kb-btn kb-btnghost" style={{ marginTop: 8 }} onClick={logout}>خروج من الحساب</button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div dir="rtl" className="kb-app">
            {session?.role === 'client' && client ? (
                <ClientHome db={db} client={client} update={update} onLogout={logout} say={say} onRefresh={refreshAll} />
            ) : (
                <Public db={db} update={update} onLogin={login} onCloudAuth={cloudAuth} say={say} />
            )}
            {toast ? <div className="kb-toast">{toast}</div> : null}
        </div>
    );
}


/* روابط جوه نص الرسالة: بتفتح في نفس التاب لو اللينك بتاعنا */
const linkify = (t: string) => t.split(/(https?:\/\/\S+)/g).map((part, i) =>
    /^https?:\/\//.test(part)
        ? <a key={i} className="kb-link" href={part}>{part}</a>
        : <span key={i}>{part}</span>
);

/* ---------------- public site ---------------- */

function Public(props: { db: DB; update: (fn: (d: DB) => void) => void; onLogin: (s: Session) => void; onCloudAuth: (a: AuthSession) => Promise<void>; say: (m: string) => void }) {
    const [view, setView] = useState<'home' | 'login' | 'signup' | 'admin'>(() => {
        try {
            if (sessionStorage.getItem('kb-want-signup') === '1') { sessionStorage.removeItem('kb-want-signup'); return 'signup'; }
        } catch { /* ignore */ }
        return 'login';
    });
    const [done, setDone] = useState<{ clientId: string; no: number } | null>(null);
    const [form, setForm] = useState({ name: '', phone: '', area: AREAS[0], unit: UNITS[0], size: '', packageId: '', notes: '', payment: 'cash' as 'cash' | 'installment', contractType: 'package' as 'package' | 'supervision' });
    const [err, setErr] = useState('');
    const [pass, setPass] = useState('');
    const [login, setLogin] = useState({ login: '', pass: '' });
    const [loginErr, setLoginErr] = useState('');
    const [google, setGoogle] = useState(false);
    const [resetSent, setResetSent] = useState(false);
    const [gstep, setGstep] = useState<{ name: string; email: string; phone: string } | null>(null);
    const [gErr, setGErr] = useState('');
    const gsess = useRef<AuthSession | null>(null);

    const gclient = useRef<any>(null);
    const [gBusy, setGBusy] = useState(false);
    const [gCode, setGCode] = useState('');

    const tokenFallback = () => {
        const cl = gclient.current;
        if (!cl) {
            setGBusy(false);
            const g = (window as unknown as { google?: any }).google;
            setGErr(g ? 'جوجل لسه بيحمّل — استنى ثانية وجرّب تاني' : 'سكربت جوجل مفتحش — اتأكد من النت وجرّب تاني');
            return;
        }
        try {
            cl.requestAccessToken();
        } catch {
            setGBusy(false);
            setGErr('مش قادر أفتح جوجل — جرّب تاني');
        }
    };

    const startGoogle = () => {
        if (!CLOUD) return;
        setGErr('');
        setGBusy(true);
        const g = (window as unknown as { google?: any }).google;
        let settled = false;
        if (g?.accounts?.id) {
            try {
                g.accounts.id.prompt((n: any) => {
                    if (settled) return;
                    const skip = n && (n.isNotDisplayed?.() || n.isSkippedMoment?.() || n.isDismissedMoment?.());
                    if (skip && !gsess.current) {
                        settled = true;
                        tokenFallback();
                    }
                });
            } catch {
                /* fall through to token client */
            }
            window.setTimeout(() => {
                if (!settled && !gsess.current && !gstep) {
                    settled = true;
                    tokenFallback();
                }
            }, 2500);
            return;
        }
        settled = true;
        tokenFallback();
    };

    const finishSignIn = async (session: AuthSession, name: string, email: string) => {
        const mine = await getBundle(CLOUD!, session, session.uid).catch(() => null);
        if (mine && mine.client && mine.client.phone) {
            await props.onCloudAuth(session);
            return;
        }
        gsess.current = session;
        setGstep({ name: name || (mine?.client?.name ?? ''), email: email || session.email, phone: mine?.client?.phone || '' });
    };

    const onGoogleToken = async (accessToken: string) => {
        if (!CLOUD) return;
        try {
            setGErr('');
            const { session, profile } = await signInWithGoogleToken(CLOUD, accessToken);
            await finishSignIn(session, profile.name, profile.email);
        } catch (e) {
            setGErr('الدخول بجوجل ماقدرش يكمل دلوقتي — جرّب تاني أو استخدم رقمك وكلمة السر');
            setGCode(String((e as Error)?.message || '').slice(0, 160));
        } finally {
            setGBusy(false);
        }
    };

    const onGoogleCred = async (credential: string) => {
        if (!CLOUD) return;
        try {
            setGErr('');
            const { session, profile } = await signInWithGoogle(CLOUD, credential);
            await finishSignIn(session, profile.name, profile.email);
        } catch (e) {
            setGErr('الدخول بجوجل ماقدرش يكمل دلوقتي — جرّب تاني أو استخدم رقمك وكلمة السر');
            setGCode(String((e as Error)?.message || '').slice(0, 160));
        } finally {
            setGBusy(false);
        }
    };

    const finishGoogle = async () => {
        const s = gsess.current;
        if (!s || !CLOUD || !gstep) return;
        const phone = digits(gstep.phone);
        if (gstep.name.trim().length < 3) return setGErr('اكتب اسمك بالكامل');
        if (!phoneOk(gstep.phone)) return setGErr('رقم الموبايل لازم 11 رقم بالظبط ويبدأ بـ 01 — مثال: 01012345678');
        setGErr('');
        const b: Bundle = {
            client: {
                id: s.uid, userId: s.uid, name: gstep.name.trim(), phone, area: AREAS[0], unit: UNITS[0],
                size: 0, packageId: '', notes: '', status: 'new', createdAt: Date.now(),
            },
            payments: [], photos: [], docs: [], msgs: [], notes: [],
        };
        try {
            await putBundle(CLOUD, s, s.uid, b);
        } catch {
            return setGErr('مش قادر أحفظ بياناتك — جرّب تاني');
        }
        setGstep(null);
        await props.onCloudAuth(s);
    };

    useEffect(() => {
        if (!CLOUD || view !== 'login' || gstep) return;
        let dead = false;
        const boot = () => {
            const g = (window as unknown as { google?: any }).google;
            if (dead || !g?.accounts?.oauth2) return;
            try {
                g.accounts.id.initialize({
                    client_id: GOOGLE_CLIENT_ID,
                    callback: (r: { credential?: string }) => {
                        if (r?.credential) void onGoogleCred(r.credential);
                    },
                    auto_select: false,
                    cancel_on_tap_outside: true,
                });
            } catch {
                /* ignore */
            }
            try {
                gclient.current = g.accounts.oauth2.initTokenClient({
                    client_id: GOOGLE_CLIENT_ID,
                    scope: 'openid email profile',
                    callback: (r: { access_token?: string; error?: string }) => {
                        if (r?.access_token) void onGoogleToken(r.access_token);
                        else {
                            setGBusy(false);
                            if (r?.error && r.error !== 'access_denied') setGErr('الدخول بجوجل اتوقف — جرّب تاني');
                        }
                    },
                });
            } catch {
                /* ignore */
            }
        };
        const g0 = (window as unknown as { google?: any }).google;
        if (g0?.accounts?.oauth2) boot();
        else {
            const sc = document.createElement('script');
            sc.src = 'https://accounts.google.com/gsi/client';
            sc.async = true;
            sc.defer = true;
            sc.onload = boot;
            document.head.appendChild(sc);
        }
        return () => {
            dead = true;
        };
    }, [view, gstep]);

    const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

    /* the supervision form on the site hands its request over here: prefill and submit it,
       so the visitor lands straight on the «كلمة السر بتاعتك» step. A request that was left
       at that step comes back from this browser, so it is never silently lost. */
    const supFrom = (r: PendingReq) => ({
        name: String(r.name), phone: String(r.phone).replace(/\D/g, ''), area: r.region || AREAS[0],
        unit: 'شقة', size: String(r.size), packageId: '', notes: String(r.need || ''),
        payment: 'cash' as const, contractType: 'supervision' as const,
        unitState: (r.items || []).map((x) => String(x).trim()).filter(Boolean),
    });
    useEffect(() => {
        let raw: { name?: string; phone?: string; area?: string; region?: string; need?: string; items?: string[] } | null = null;
        try { raw = JSON.parse(localStorage.getItem('kb-sup-req') || 'null'); } catch { /* ignore */ }
        if (raw && raw.name && raw.phone) {
            localStorage.removeItem('kb-sup-req');
            const phone = String(raw.phone).replace(/\D/g, '');
            if (!/^01\d{9}$/.test(phone) || !raw.area) {
                setErr('الاسم والموبايل والمساحة مطلوبة — كمّل بياناتك هنا');
                return;
            }
            const p: PendingReq = {
                name: String(raw.name), phone, size: String(raw.area), region: raw.region || AREAS[0],
                need: String(raw.need || ''), items: (raw.items || []).map((x) => String(x).trim()).filter(Boolean),
                at: Date.now(),
            };
            writePending(p);
            submit(supFrom(p));
            return;
        }
        const pend = readPending();
        if (!pend) return;
        if (props.db.clients.some((c) => c.phone === digits(pend.phone))) { writePending(null); return; }
        submit(supFrom(pend), pend.no);
    }, []);

    const submit = (src?: { name: string; phone: string; area: string; unit: string; size: string; packageId: string; notes: string; payment: 'cash' | 'installment'; contractType: 'package' | 'supervision'; unitState?: string[] }, keepNo?: number) => {
        const f = src || { ...form, unitState: undefined as string[] | undefined };
        const phone = digits(f.phone);
        if (f.name.trim().length < 3) return setErr('اكتب اسمك بالكامل');
        if (!phoneOk(f.phone)) return setErr('رقم الموبايل لازم 11 رقم بالظبط ويبدأ بـ 01 — مثال: 01012345678');
        if (!f.size || Number(f.size) < 20) return setErr('اكتب مساحة الوحدة بالمتر');
        if (props.db.clients.some((c) => c.phone === phone)) {
            setErr('الرقم ده عنده حساب بالفعل — اضغط «عندي حساب» تحت');
            return;
        }
        setErr('');
        const clientId = uid('c-');
        const no = keepNo || props.db.requestNo + 1;
        props.update((d) => {
            d.requestNo = no;
            d.clients.push({
                id: clientId, name: f.name.trim(), phone, area: f.area, unit: f.unit,
                size: Number(f.size), packageId: f.packageId, notes: f.notes.trim(),
                status: 'new', createdAt: Date.now(), payment: f.payment, contractType: f.contractType, unitState: f.unitState,
            });
        });
        /* nothing goes to the server before the password step: the request waits here,
           in this browser, so a visitor who closes the page leaves no half-made client */
        writePending({
            name: f.name.trim(), phone, size: String(f.size), region: f.area,
            need: f.notes.trim(), items: (f.unitState || []).filter(Boolean), no, at: Date.now(),
        });
        setDone({ clientId, no });
    };

    const saveAccount = async () => {
        if (!done) return;
        if (pass.trim().length < 4) return setErr('كلمة السر 4 حروف على الأقل');
        if (CLOUD) {
            const client = props.db.clients.find((c) => c.id === done.clientId);
            const phone = client?.phone || '';
            try {
                const a = await signUp(CLOUD, phone, pass);
                const bundle = { client: { ...(client as Client), id: a.uid, userId: a.uid }, payments: [], photos: [], docs: [], msgs: [], notes: [] };
                await putBundle(CLOUD, a, a.uid, bundle);
                writePending(null);
                await props.onCloudAuth(a);
                return;
            } catch (e) {
                setErr(e instanceof Error && e.message.includes('EMAIL_EXISTS') ? 'الرقم ده عمل حساب قبل كده — استخدم «عندي حساب»' : 'مش قادر أعمل الحساب دلوقتي');
                return;
            }
        }
        const salt = makeSalt();
        const hash = await hashPass(pass, salt);
        const clientId = done.clientId;
        const name = props.db.clients.find((c) => c.id === clientId)?.name || '';
        const phone = props.db.clients.find((c) => c.id === clientId)?.phone || '';
        const userId = uid('u-');
        props.update((d) => {
            d.users.push({ id: userId, login: phone, name, pass: hash, salt, role: 'client', clientId, createdAt: Date.now() });
            const c = d.clients.find((x) => x.id === clientId);
            if (c) c.userId = userId;
        });
        writePending(null);
        props.onLogin({ userId, role: 'client', clientId });
    };

    const doLogin = async () => {
        setLoginErr('');
        if (CLOUD) {
            try {
                const a = await signIn(CLOUD, emailForPhone(login.login.trim()), login.pass);
                await props.onCloudAuth(a);
            } catch {
                setLoginErr('الرقم أو كلمة السر غلط');
            }
            return;
        }
        const key = login.login.trim().toLowerCase();
        const u = props.db.users.find((x) => x.login.toLowerCase() === key && x.role === 'client');
        if (!u) return setLoginErr('الرقم ده مش مسجل عندنا');
        const hash = await hashPass(login.pass, u.salt);
        if (hash !== u.pass) return setLoginErr('كلمة السر غلط');
        props.onLogin({ userId: u.id, role: 'client', clientId: u.clientId });
    };

    /* تسجيل مباشر: اسم + موبايل + كلمة سر، من غير أي فورم طلب قبله.
       بعد كده العميل بيهبط على الشات على طول */
    const [su, setSu] = useState({ name: '', phone: '', pass: '' });
    const [suErr, setSuErr] = useState('');
    const [suBusy, setSuBusy] = useState(false);
    const doSignup = async () => {
        const name = su.name.trim();
        const phone = su.phone.replace(/\D/g, '');
        setSuErr('');
        if (name.length < 3) return setSuErr('اكتب اسمك بالكامل');
        if (!/^01\d{9}$/.test(phone)) return setSuErr('رقم الموبايل لازم 11 رقم ويبدأ بـ 01');
        if (su.pass.trim().length < 4) return setSuErr('كلمة السر 4 حروف على الأقل');
        if (!CLOUD) { setSuErr('التسجيل محتاج الاتصال بالسحابة'); return; }
        setSuBusy(true);
        try {
            const a = await signUp(CLOUD, phone, su.pass);
            const now = Date.now();
            const bundle: Bundle = {
                client: {
                    id: a.uid, userId: a.uid, name, phone, area: '', unit: '', size: 0,
                    packageId: '', notes: '', status: 'new', createdAt: now,
                    payment: 'cash', contractType: 'package',
                } as Client,
                payments: [], photos: [], docs: [], msgs: [], notes: [],
            };
            await putBundle(CLOUD, a, a.uid, bundle);
            await props.onCloudAuth(a);
        } catch (e) {
            setSuErr(e instanceof Error && e.message.includes('EMAIL_EXISTS')
                ? 'الرقم ده عمل حساب قبل كده — استخدم «عندي حساب»'
                : 'مش قادر أفتح الحساب دلوقتي، جرب تاني');
        } finally {
            setSuBusy(false);
        }
    };

    /* الإدارة ليها لوحة واحدة بس — /management — فمفيش دخول إدارة جوه تطبيق العملاء */
    const doAdmin = async () => {
        window.location.replace('/management/');
    };
    useEffect(() => {
        if (view === 'admin') window.location.replace('/management/');
    }, [view]);

    if (done) {
        return (
            <Shell>
                <div className="kb-done">
                    <div className="kb-doneicon">
                        <Tick />
                    </div>
                    <h1 className="kb-donetitle">باقي خطوة واحدة</h1>
                    <p className="kb-donesub">
                        بياناتك جاهزة — حدد كلمة سر دلوقتي وطلبك يتسجل عند فريق كارما في نفس اللحظة، وتقدر تتابعه من حسابك في أي وقت.
                    </p>
                    <div className="kb-ref">رقم طلبك هيظهر في حسابك بعد الخطوة دي</div>
                    <p className="kb-micro" style={{ marginTop: 2 }}>طلبك لسه مش متسجل — محتاج كلمة السر. لو قفلت الصفحة قبل كده، بياناتك محفوظة هنا وهتلاقي الخطوة دي مستنياك.</p>
                    <div className="kb-passcard">
                        <label className="kb-label">كلمة السر بتاعتك (لازم تكملها عشان الطلب يتسجل)</label>
                        <input className="kb-input" type="password" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="4 حروف على الأقل" />
                        <p className="kb-micro">هتستخدم رقم موبايلك مع كلمة السر دي للدخول بعد كده — ومفيش خطوة تخطي، الطلب بيتبعت بكلمة السر.</p>
                        {err ? <div className="kb-err">{err}</div> : null}
                        <Btn variant="primary" onClick={saveAccount}>
                            افتح حسابي
                        </Btn>
                        <button className="kb-linkbtn" style={{ marginTop: 8 }} onClick={() => { writePending(null); setDone(null); setPass(''); setErr(''); }}>
                            مش دلوقتي — امسح الطلب وابدأ من جديد
                        </button>
                    </div>
                </div>
            </Shell>
        );
    }

    if (gstep) {
        return (
            <Shell>
                <div className="kb-gate">
                    <div className="kb-gatecard">
                        <h2 className="kb-h2">آخر خطوة</h2>
                        <p className="kb-micro">دخلت بحساب جوجل. محتاجين رقم موبايلك عشان نربط حسابك بطلبك عند كارما.</p>
                        <label className="kb-label">الاسم</label>
                        <input className="kb-input" value={gstep.name} onChange={(e) => setGstep({ ...gstep, name: e.target.value })} />
                        <label className="kb-label">الإيميل</label>
                        <input className="kb-input" value={gstep.email} readOnly />
                        <label className="kb-label">رقم الموبايل</label>
                        <input className="kb-input" inputMode="numeric" maxLength={14} placeholder="01xxxxxxxxx" value={gstep.phone} onChange={(e) => setGstep({ ...gstep, phone: e.target.value })} />
                        {gErr ? <div className="kb-err">{gErr}</div> : null}
                        <Btn variant="primary" onClick={finishGoogle}>
                            متابعة
                        </Btn>
                        <button className="kb-linkbtn kb-mt" onClick={() => { setGstep(null); gsess.current = null; }}>
                            إلغاء
                        </button>
                    </div>
                </div>
            </Shell>
        );
    }

    if (view === 'signup') {
        return (
            <Shell>
                <div className="kb-gate">
                    <div className="kb-gatecard">
                        <h2 className="kb-h2">افتح حسابك</h2>
                        <p className="kb-micro">اسمك ورقمك وكلمة سر — وبعدها تكلم المسؤول على طول من الشات.</p>
                        <label className="kb-label">الاسم</label>
                        <input className="kb-input" value={su.name} onChange={(e) => setSu({ ...su, name: e.target.value })} placeholder="اسمك بالكامل" />
                        <label className="kb-label">رقم الموبايل</label>
                        <input className="kb-input" inputMode="numeric" maxLength={14} value={su.phone} onChange={(e) => setSu({ ...su, phone: e.target.value })} placeholder="01xxxxxxxxx" />
                        <label className="kb-label">كلمة السر</label>
                        <input className="kb-input" type="password" value={su.pass} onChange={(e) => setSu({ ...su, pass: e.target.value })} placeholder="4 حروف على الأقل" />
                        {suErr ? <div className="kb-err">{suErr}</div> : null}
                        <Btn variant="primary" onClick={doSignup}>
                            {suBusy ? 'لحظة…' : 'افتح حسابي'}
                        </Btn>
                        <button className="kb-linkbtn kb-mt" onClick={() => setView('login')}>
                            عندي حساب — دخول
                        </button>
                    </div>
                </div>
            </Shell>
        );
    }

    if (view === 'login' || view === 'admin') {
        return (
            <Shell>
                <div className="kb-gate">
                    <div className="kb-gatecard">
                        <h2 className="kb-h2">دخول العملاء</h2>
                        <p className="kb-micro">رقم موبايلك وكلمة السر اللي اخترتها مع طلبك</p>
                        <input className="kb-input" placeholder="رقم الموبايل" value={login.login} onChange={(e) => setLogin({ ...login, login: e.target.value })} />
                        <input className="kb-input" type="password" placeholder="كلمة السر" value={login.pass} onChange={(e) => setLogin({ ...login, pass: e.target.value })} />
                        {loginErr ? <div className="kb-err">{loginErr}</div> : null}
                        <Btn variant="primary" onClick={doLogin}>
                            دخول
                        </Btn>
                        {view === 'login' ? (
                            <div className="kb-orwrap">
                                <div className="kb-orline"><span>أو</span></div>
                                <button type="button" className="kb-googlebtn" onClick={startGoogle} disabled={gBusy}>
                                    <svg className="kb-gicon" viewBox="0 0 48 48" aria-hidden="true">
                                        <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.5 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.8 6.1C12.3 13.2 17.7 9.5 24 9.5z" />
                                        <path fill="#4285F4" d="M46.1 24.6c0-1.6-.1-3.1-.4-4.6H24v9h12.4c-.5 2.9-2.1 5.3-4.5 6.9l7.1 5.5c4.1-3.8 6.6-9.4 6.6-16.3z" />
                                        <path fill="#FBBC05" d="M10.4 28.7c-.5-1.5-.8-3-.8-4.7s.3-3.2.8-4.7l-7.8-6.1C1 16.1 0 19.9 0 24s1 7.9 2.6 10.8l7.8-6.1z" />
                                        <path fill="#34A853" d="M24 48c6.2 0 11.5-2 15.4-5.5l-7.1-5.5c-2 1.4-4.6 2.2-8.3 2.2-6.3 0-11.7-3.7-13.6-9.8l-7.8 6.1C6.5 42.6 14.6 48 24 48z" />
                                    </svg>
                                    <span>{gBusy ? 'لحظة…' : 'الدخول بحساب جوجل'}</span>
                                </button>
                                {gCode ? <div className="kb-gcode">كود الخطأ: {gCode}</div> : null}
                                {gErr ? <div className="kb-err">{gErr}</div> : null}
                            </div>
                        ) : null}
                        {view === 'login' ? (
                            <button className="kb-linkbtn kb-mt" onClick={() => setView('signup')}>
                                عميل جديد — افتح حساب
                            </button>
                        ) : null}
                    </div>
                    {google ? (
                        <div className="kb-sheet" onClick={() => setGoogle(false)}>
                            <div className="kb-sheetcard" onClick={(e) => e.stopPropagation()}>
                                <h3>دخول جوجل لسه مش مفعّل</h3>
                                <p>الدخول بجوجل بيتفعّل لما نربط حساب جوجل (Firebase) بالموقع. دلوقتي استخدم رقم موبايلك وكلمة السر — أو اعمل طلب جديد وفيه هتختار كلمة سرك.</p>
                                <Btn variant="primary" onClick={() => setGoogle(false)}>
                                    تمام
                                </Btn>
                            </div>
                        </div>
                    ) : null}
                </div>
            </Shell>
        );
    }

    return (
        <Shell>
            <div className="kb-form">
                <div className="kb-formhead2">
                    <button className="kb-linkbtn" onClick={() => setView('login')}>
                        عندي حساب — رجوع للدخول
                    </button>
                </div>
                <div className="kb-formcard">
                    <div className="kb-formhead">
                        <h2>طلب معاينة</h2>
                        <span className="kb-micro">بيوصل لفريق كارما في نفس اللحظة</span>
                    </div>
                    <label className="kb-label">الاسم</label>
                    <input className="kb-input" value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="اسمك بالكامل" />
                    <label className="kb-label">رقم الموبايل</label>
                    <input className="kb-input" inputMode="numeric" maxLength={14} value={form.phone} onChange={(e) => set('phone', e.target.value)} placeholder="01xxxxxxxxx" />
                    <div className="kb-row2">
                        <div>
                            <label className="kb-label">المنطقة</label>
                            <select className="kb-input" value={form.area} onChange={(e) => set('area', e.target.value)}>
                                {AREAS.map((a) => (
                                    <option key={a}>{a}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="kb-label">المساحة (م²)</label>
                            <input className="kb-input" inputMode="numeric" value={form.size} onChange={(e) => set('size', e.target.value)} placeholder="140" />
                        </div>
                    </div>
                    <label className="kb-label">نوع الوحدة</label>
                    <div className="kb-chips">
                        {UNITS.map((u) => (
                            <Chip key={u} on={form.unit === u} onClick={() => set('unit', u)}>
                                {u}
                            </Chip>
                        ))}
                    </div>
                    <label className="kb-label">الباكدج</label>
                    <div className="kb-pkgs">
                        {PACKAGES.map((p) => (
                            <button key={p.id} className={'kb-pkg' + (form.packageId === p.id ? ' on' : '')} onClick={() => set('packageId', p.id)}>
                                <b>{p.name}</b>
                                <span>{fmt(p.price)} ج/م²</span>
                            </button>
                        ))}
                    </div>
                    <label className="kb-label">نوع التعاقد</label>
                    <div className="kb-chips">
                        <Chip on={form.contractType === 'package'} onClick={() => set('contractType', 'package')}>باقة كاملة</Chip>
                        <Chip on={form.contractType === 'supervision'} onClick={() => set('contractType', 'supervision')}>إشراف فقط</Chip>
                    </div>
                    <label className="kb-label">طريقة الدفع</label>
                    <div className="kb-chips">
                        <Chip on={form.payment === 'cash'} onClick={() => set('payment', 'cash')}>كاش</Chip>
                        <Chip on={form.payment === 'installment'} onClick={() => set('payment', 'installment')}>تقسيط</Chip>
                    </div>
                    <label className="kb-label">ملاحظات</label>
                    <textarea className="kb-input" rows={3} value={form.notes} onChange={(e) => set('notes', e.target.value)} placeholder="أي تفاصيل تحب تقولها (اختياري)" />
                    {err ? <div className="kb-err">{err}</div> : null}
                    <Btn variant="primary" onClick={submit}>
                        ابعت الطلب
                    </Btn>
                    <p className="kb-micro kb-center">مفيش تسجيل مطلوب — بتسجل بعد ما تبعت.</p>
                </div>
            </div>
            <p className="kb-demo-note">
                نسخة شغالة على المتصفح — البيانات محفوظة على الجهاز ده (mode: {storageMode}). ربط قاعدة بيانات سحابية هو الخطوة اللي بعدها.
            </p>
        </Shell>
    );
}

function Shell(props: { children: React.ReactNode }) {
    return (
        <div className="kb-stage">
            <header className="kb-top">
                <div className="kb-brand">
                    <span className="kb-logo">كارما</span>
                    <span className="kb-brandsub">للتشطيبات</span>
                </div>
                <span className="kb-brandsub">حساب العملاء</span>
            </header>
            {props.children}
        </div>
    );
}

/* ---------------- client dashboard ---------------- */

const pullHint = (d: number) => (d >= 40 ? 'سيب عشان تحدّث' : 'اسحب لتحت للتحديث');

const JOURNEY_ENABLED = false;
/* إبراهيم (٩:١١م): حساب العميل شاشة واحدة بس — «تواصل مع المسؤول».
   كل الشاشات التانية لسه في الكود؛ flip the flag back to false to show them again */
const ONLY_CHAT = true;

type Tab = 'overview' | 'contract' | 'project' | 'items' | 'payments' | 'photos' | 'docs' | 'chat' | 'me';

function ClientHome(props: { db: DB; client: Client; update: (fn: (d: DB) => void) => void; onLogout: () => void; say: (m: string) => void; onRefresh: () => Promise<void> }) {
    const { db, client, update, onLogout, say, onRefresh } = props;
    const TABS_ALL: Tab[] = ['overview', 'contract', 'project', 'items', 'payments', 'photos', 'docs', 'chat', 'me'];
    const [tab, setTabState] = useState<Tab>(() => {
        if (ONLY_CHAT) return 'chat';
        try {
            const saved = localStorage.getItem('kb-tab') as Tab | null;
            if (saved && TABS_ALL.includes(saved)) return saved;
        } catch { /* ignore */ }
        return 'chat';
    });
    const setTab = (t: Tab) => {
        setTabState(t);
        try { localStorage.setItem('kb-tab', t); localStorage.setItem('kb-scroll-' + t, '0'); } catch { /* ignore */ }
    };
    /* restore the scroll position of the tab we come back to */
    useEffect(() => {
        const sc = document.querySelector('.kapp-accountbody') as HTMLElement | null;
        if (!sc) return;
        let saved = 0;
        try { saved = Number(localStorage.getItem('kb-scroll-' + tab) || 0) || 0; } catch { /* ignore */ }
        sc.scrollTop = saved;
        const onScroll = () => {
            try { localStorage.setItem('kb-scroll-' + tab, String(Math.round(sc.scrollTop))); } catch { /* ignore */ }
        };
        sc.addEventListener('scroll', onScroll, { passive: true });
        return () => sc.removeEventListener('scroll', onScroll);
    }, [tab]);
    /* pull to refresh */
    const [ptr, setPtr] = useState(0);
    const [ptrBusy, setPtrBusy] = useState(false);
    const ptrStart = useRef<number | null>(null);
    const scrollerEl = () => document.querySelector('.kapp-accountbody') as HTMLElement | null;
    const onTouchStart = (e: React.TouchEvent) => {
        const sc = scrollerEl();
        ptrStart.current = (sc ? sc.scrollTop <= 0 : true) ? e.touches[0].clientY : null;
    };
    const onTouchMove = (e: React.TouchEvent) => {
        if (ptrStart.current == null) return;
        const d = e.touches[0].clientY - ptrStart.current;
        setPtr(d > 0 ? Math.min(64, Math.round(d * 0.5)) : 0);
    };
    const onTouchEnd = async () => {
        const pull = ptr;
        ptrStart.current = null;
        if (pull < 40) { setPtr(0); return; }
        setPtrBusy(true);
        setPtr(38);
        try { await onRefresh(); } catch { /* offline: keep what we have */ }
        setPtrBusy(false);
        setPtr(0);
    };
    const [msg, setMsg] = useState('');
    const hasRequest = client.size > 0;
    const [showReq, setShowReq] = useState(false);
    const [rq, setRq] = useState({ area: client.area || AREAS[0], unit: client.unit || UNITS[0], size: '', packageId: client.packageId || '', notes: '' });
    const [rqErr, setRqErr] = useState('');
    const [rqItems, setRqItems] = useState<string[]>(['']);

    const sendRequest = () => {
        if (!rq.size || Number(rq.size) < 20) return setRqErr('اكتب مساحة الوحدة بالمتر (20 على الأقل)');
        setRqErr('');
        update((d) => {
            const row = d.clients.find((c) => c.id === client.id);
            if (row) {
                row.area = rq.area;
                row.unit = rq.unit;
                row.size = Number(rq.size);
                row.packageId = rq.packageId;
                row.notes = rq.notes.trim();
                row.unitState = rqItems.map((x) => x.trim()).filter(Boolean);
                row.status = 'new';
            }
        });
        setShowReq(false);
        setTab('overview');
        say('الطلب وصل فريق كارما — هنكلمك في أقرب وقت');
    };

    const project = db.projects.find((p) => p.clientId === client.id);
    const payments = db.payments.filter((p) => p.clientId === client.id).sort((a, b) => b.requestedAt - a.requestedAt);
    const photos = db.photos.filter((p) => p.clientId === client.id).sort((a, b) => b.at - a.at);
    const docs = db.docs.filter((p) => p.clientId === client.id).sort((a, b) => b.at - a.at);
    const msgs = db.msgs.filter((m) => m.clientId === client.id).sort((a, b) => a.at - b.at);

    const paid = payments.filter((p) => p.status === 'paid').reduce((s, p) => s + p.amount, 0);
    const due = payments.filter((p) => p.status !== 'paid').reduce((s, p) => s + p.amount, 0);
    const waiting = payments.find((p) => p.status === 'requested');

    const unitTab = client.unit === 'فيلا' ? 'فيلتي' : client.unit === 'شقة' ? 'شقتي' : client.unit.indexOf('تجاري') === 0 ? 'محلي' : 'مشروعي';
    /* two journeys, each with its own strip: contracting first, then execution */
    const contracted = ['deal', 'working'].includes(client.status);
    const execStarted = !!project || client.status === 'working';
    const stageDone = (id: string) => !!project?.stages.find((x) => x.id === id)?.done;

    const contractSteps = [
        { label: 'الطلب وصل', done: true },
        { label: 'تم التواصل', done: ['contacted', 'visit', 'deal', 'working'].includes(client.status) },
        { label: 'المعاينة', done: ['visit', 'deal', 'working'].includes(client.status) },
        { label: 'المقايسة', done: contracted },
        { label: 'الموافقة', done: contracted },
        { label: 'مقدم التعاقد', done: contracted || paid > 0 },
        { label: 'التعاقد', done: contracted },
    ];
    const execSteps = [
        { label: 'بداية المشروع', done: !!project },
        { label: 'التصميم', done: stageDone('design') },
        { label: 'بنود الشغل', done: stageDone('exec') },
        { label: 'دفعات المراحل', done: !!project && due === 0 && paid > 0 },
        { label: 'التسليم', done: stageDone('delivery') },
        { label: 'الاستلام', done: project?.stage === 'done' },
    ];
    /* journeys are on hold until Ibrahim approves the contracting chart:
       flip JOURNEY_ENABLED back to true to bring the strips and the stage line back */
    const showJourney = JOURNEY_ENABLED && hasRequest && (client.payment ?? 'cash') === 'cash';
    const cSteps = [
        { label: 'طلب التشطيب والمقاييس', who: 'العميل', done: hasRequest },
        { label: 'تم التواصل وتأكيد الميعاد', who: 'الإدارة', done: ['contacted', 'visit', 'deal', 'working'].includes(client.status) },
        { label: 'المعاينة على الأرض', who: 'الإدارة + العميل', done: ['visit', 'deal', 'working'].includes(client.status) },
        { label: 'المقايسة / عرض السعر', who: 'الإدارة', done: contracted },
        { label: 'الموافقة على العرض', who: 'العميل', done: contracted },
        { label: 'مقدم التعاقد', who: 'العميل', done: contracted || paid > 0 },
        { label: 'التوقيع على العقد', who: 'الإدارة + العميل', done: contracted },
    ];
    const cNowIdx = cSteps.findIndex((x) => !x.done);
    const STATUS_COPY = [
        { title: 'طلبك وصل كارما', sub: 'فريق كارما بيراجع الطلب وهيتواصل معاك في أقرب وقت.' },
        { title: 'تم التواصل', sub: 'بنتفق معاك على ميعاد المعاينة.' },
        { title: 'في المعاينة', sub: 'فريق كارما بيتواصل معاك لتحديد ميعاد المعاينة على الأرض.' },
        { title: 'في المقايسة', sub: 'بنجهز عرض السعر بالبنود، وهتلاقيه في مستنداتك أول ما يخلص.' },
        { title: 'مستنيين موافقتك', sub: 'راجع عرض السعر، وأول ما توافق عليه بنكمل للتعاقد.' },
        { title: 'مستنيين مقدم التعاقد', sub: 'حوّل مقدم التعاقد وارفع صورة الإيصال من تاب المدفوعات.' },
        { title: 'مستنيين التوقيع', sub: 'العقد جاهز — بنرتب معاك التوقيع.' },
    ];
    const nextStepLabel = cNowIdx === -1
        ? 'بداية التنفيذ'
        : cSteps[cNowIdx + 1]?.label ?? 'بداية التنفيذ';
    /* شريط رحلة العميل: 7 خطوات، الأخضر بيتحرك مع حالة العميل من اللوحة */
    const JOURNEY_STEPS = ['الطلب وصل', 'تم التواصل', 'المعاينة', 'المقايسة', 'التعاقد'];
    const JOURNEY_AT: Record<string, number> = { new: 1, contacted: 2, visit: 3, deal: 4, working: 5, lost: 1 };
    const journeyNow = JOURNEY_AT[client.status] ?? 1;

    const statusNow = cNowIdx === -1 ? { title: 'التعاقد خلص', sub: 'مبروك — المشروع بدأ وهتلاقي مراحله في تاب مراحل التنفيذ.' } : STATUS_COPY[cNowIdx];
    const cNow = cNowIdx === -1 ? cSteps[cSteps.length - 1].label : cSteps[cNowIdx].label;
    const journeyName = execStarted ? 'رحلة التنفيذ' : 'رحلة التعاقد';
    const steps = execStarted ? execSteps : contractSteps;
    const nowStep = steps.find((x) => !x.done)?.label || steps[steps.length - 1].label;

    /* an existing client who sent the supervision form from the site: attach it to their account */
    useEffect(() => {
        let raw: { phone?: string; area?: string; region?: string; need?: string; items?: string[] } | null = null;
        try { raw = JSON.parse(localStorage.getItem('kb-sup-req') || 'null'); } catch { /* ignore */ }
        if (!raw || String(raw.phone || '').replace(/\D/g, '') !== client.phone) return;
        localStorage.removeItem('kb-sup-req');
        writePending(null);
        update((d) => {
            const row = d.clients.find((c) => c.id === client.id);
            if (!row) return;
            row.contractType = 'supervision';
            if (raw.area) row.size = Number(raw.area) || row.size;
            if (raw.region) row.area = raw.region;
            if (raw.need) row.notes = raw.need;
            const items = (raw.items || []).map((x) => String(x).trim()).filter(Boolean);
            if (items.length) row.unitState = items;
            row.status = 'new';
        });
    }, [client.id, client.phone]);

    /* a style picked on the «الطرز» screen is stored locally until the client
       signs in — attach it to their request once, then it lives on the bundle */
    useEffect(() => {
        let picked: { name?: string } | null = null;
        try { picked = JSON.parse(localStorage.getItem('kb-style') || 'null'); } catch { /* ignore */ }
        const name = picked?.name;
        if (!name || client.styleChoice === name) return;
        update((d) => {
            const row = d.clients.find((c) => c.id === client.id);
            if (row) row.styleChoice = name;
        });
    }, [client.id, client.styleChoice]);

    /* the chat keeps itself at the newest message */
    const threadRef = useRef<HTMLDivElement | null>(null);
    useEffect(() => {
        const el = threadRef.current;
        if (el) el.scrollTop = el.scrollHeight;
    }, [tab, msgs.length]);

    const [att, setAtt] = useState<MsgAtt | null>(null);
    const imgRef = useRef<HTMLInputElement | null>(null);
    const fileRef = useRef<HTMLInputElement | null>(null);
    const [pickOpen, setPickOpen] = useState(false);
    const [attBusy, setAttBusy] = useState(false);
    const readAtt = async (f: File | undefined, kind: 'image' | 'file') => {
        if (!f) return;
        setPickOpen(false);
        if (f.size > ATT_MAX_KB * 1024 && kind === 'file') { say('الملف أكبر من ' + ATT_MAX_KB + ' كيلوبايت'); return; }
        setAttBusy(true);
        try {
            const url = kind === 'image' ? await imageToDataUrl(f, 1000, 0.7) : await fileToDataUrl(f);
            if (url.length > ATT_MAX_KB * 1024 * 1.6) { say('المرفق كبير — جرّب حاجة أصغر'); return; }
            setAtt({ kind, name: f.name || (kind === 'image' ? 'صورة' : 'ملف'), size: f.size, mime: f.type || 'application/octet-stream', url });
        } catch { say('مش قادر أقرا الملف ده'); }
        finally { setAttBusy(false); }
    };
    const sendMsg = () => {
        if (!msg.trim() && !att) return;
        const text = msg.trim();
        const a = att;
        update((d) => {
            d.msgs.push({ id: uid('m-'), clientId: client.id, from: 'client', sender: 'client', fromAdmin: false, text, at: Date.now(), ...(a ? { att: a } : {}) });
        });
        setMsg('');
        setAtt(null);
        say('وصلت لكارما');
    };

    const uploadReceipt = async (p: Payment, file: File) => {
        const url = await imageToDataUrl(file, 1200, 0.7);
        update((d) => {
            const row = d.payments.find((x) => x.id === p.id);
            if (row) {
                row.receipt = { name: file.name, url, at: Date.now() };
                row.status = 'uploaded';
            }
        });
        say('الإيصال اترفع — مستني تأكيد كارما');
    };

    /* فورم طلب المعاينة اللي بيتبعت للعميل كلينك في الشات */
    const [showForm, setShowForm] = useState<boolean>(() => {
        try { return window.location.hash.includes('supreq'); } catch { return false; }
    });
    const [sf, setSf] = useState({ size: client.size ? String(client.size) : '', area: client.area || AREAS[0], unit: client.unit || UNITS[0], need: client.notes || '', notes: (client as any).formNotes || '', items: (client.unitState && client.unitState.length ? client.unitState : ['']) as string[] });
    const [sfErr, setSfErr] = useState('');
    useEffect(() => {
        const on = () => { if (window.location.hash.includes('supreq')) setShowForm(true); };
        window.addEventListener('hashchange', on);
        return () => window.removeEventListener('hashchange', on);
    }, []);
    const [sfDone, setSfDone] = useState(false);
    const submitForm = () => {
        const size = Number(sf.size);
        if (!size || size < 20) return setSfErr('اكتب مساحة الوحدة بالمتر (20 على الأقل)');
        setSfErr('');
        update((d) => {
            const row = d.clients.find((c) => c.id === client.id);
            if (!row) return;
            row.size = size;
            row.area = sf.area;
            row.unit = sf.unit;
            row.notes = sf.need.trim();
            (row as any).formNotes = sf.notes.trim();
            row.unitState = sf.items.map((x) => x.trim()).filter(Boolean);
            (row as any).formAt = Date.now();
            if (row.status === 'new' || row.status === 'lost') row.status = 'new';
        });
        setSfDone(true);
        say('تم إرسال الطلب');
        setTimeout(() => { setShowForm(false); try { window.location.hash = '#account'; } catch { /* ignore */ } }, 1800);
    };

    if (showForm) {
        return (
            <div className="kb-client">
                <div className="kb-ccard">
                    <div className="kb-cchead"><h3>طلب معاينة</h3><span className="kb-ccnow">فريق كارما</span></div>
                    {sfDone ? (
                        <div className="kb-formok">
                            <b>تم إرسال الطلب</b>
                            <p>وصل لفريق كارما — هنرد عليك في الشات.</p>
                        </div>
                    ) : (
                        <>
                            <p className="kb-micro" style={{ marginBottom: 10 }}>املا بيانات وحدتك وهنرتب المعاينة معاك.</p>
                            <label className="kb-label">مساحة الوحدة (م²)</label>
                            <input className="kb-input" inputMode="numeric" value={sf.size} onChange={(e) => setSf({ ...sf, size: e.target.value })} placeholder="120" />
                            <label className="kb-label">المنطقة</label>
                            <select className="kb-input" value={sf.area} onChange={(e) => setSf({ ...sf, area: e.target.value })}>
                                {AREAS.map((a) => <option key={a}>{a}</option>)}
                            </select>
                            <label className="kb-label">نوع الوحدة</label>
                            <div className="kb-chips">
                                {UNITS.map((u) => (
                                    <Chip key={u} on={sf.unit === u} onClick={() => setSf({ ...sf, unit: u })}>{u}</Chip>
                                ))}
                            </div>
                            <label className="kb-label">حالة الوحدة الآن</label>
                            <div className="kb-items">
                                {sf.items.map((it, i) => (
                                    <div className="kb-itemrow" key={i}>
                                        <input className="kb-input" placeholder="مثال: كهرباء" value={it} onChange={(e) => setSf({ ...sf, items: sf.items.map((x, j) => (j === i ? e.target.value : x)) })} />
                                        <button type="button" className="kb-itemdel" onClick={() => setSf({ ...sf, items: sf.items.length > 1 ? sf.items.filter((_, j) => j !== i) : [''] })}>×</button>
                                    </div>
                                ))}
                                <button type="button" className="kb-itemadd" onClick={() => setSf({ ...sf, items: [...sf.items, ''] })}>+ إضافة بند</button>
                            </div>
                            <label className="kb-label">المطلوب</label>
                            <textarea className="kb-input" rows={3} value={sf.need} onChange={(e) => setSf({ ...sf, need: e.target.value })} placeholder="مثال: تشطيب وحدة ٣ غرف، سباكة وكهرباء ودهانات" />
                            <label className="kb-label">ملاحظات</label>
                            <textarea className="kb-input" rows={2} value={sf.notes} onChange={(e) => setSf({ ...sf, notes: e.target.value })} placeholder="أي تفاصيل تحب تقولها (اختياري)" />
                            {sfErr ? <div className="kb-err">{sfErr}</div> : null}
                            <Btn variant="primary" onClick={submitForm}>إرسال الطلب</Btn>
                            <button className="kb-linkbtn kb-mt" onClick={() => { setShowForm(false); try { window.location.hash = '#account'; } catch { /* ignore */ } }}>رجوع للشات</button>
                        </>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div className="kb-client" onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd}>
            {ptr > 0 ? (
                <div className="kb-ptr" style={{ height: ptr }}>
                    {ptrBusy ? 'بنحدّث…' : pullHint(ptr)}
                </div>
            ) : null}
            <div className="kb-pinhead">
            <header className="kb-chead">
                <div>
                    <div className="kb-eyebrow">حسابي</div>
                    <h1 className="kb-h2">أهلاً {client.name.split(' ')[0]}</h1>
                    <div className="kb-cmeta">
                        <span className={'kb-pill kb-pill-' + client.status}>{STATUS_LABEL[client.status]}</span>
                        <span className="kb-refsm">عضو معانا من {dayLabel(client.createdAt)}</span>
                    </div>
                </div>
                <div className="kb-cheadacts">
                    {ONLY_CHAT ? null : <button className="kb-iconbtn kb-avatarbtn" onClick={() => setTab('me')} title="بياناتي" aria-label="بياناتي">
                        {client.name.trim().charAt(0) || '؟'}
                    </button>}
                    {ONLY_CHAT ? null : <button className="kb-iconbtn kb-chatbtn" onClick={() => setTab('chat')} title="المحادثة" aria-label="المحادثة">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
                            <path d="M4 14h2a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
                            <path d="M20 14h-2a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1z" />
                        </svg>
                    </button>}
                    <button className="kb-iconbtn kb-logoutbtn" onClick={onLogout} title="خروج من الحساب">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3" />
                            <path d="M16 17l5-5-5-5" />
                            <path d="M21 12H9" />
                        </svg>
                        خروج
                    </button>
                </div>
            </header>

            {ONLY_CHAT ? null : <nav className="kb-tabs">
                {(
                    [
                        ['chat', 'تواصل مع المسؤول'],
                        ['overview', 'نظرة عامة'],
                        ['contract', 'مرحلة التعاقد'],
                        ['project', unitTab],
                        ['items', 'مراحل التنفيذ'],
                        ['payments', 'المدفوعات'],
                        ['photos', 'صور التنفيذ'],
                        ['docs', 'العقود'],

                    ] as [Tab, string][]
                ).map(([id, label]) => (
                    <button key={id} className={'kb-tab' + (tab === id ? ' on' : '')} onClick={() => setTab(id)}>
                        {label}

                    </button>
                ))}
            </nav>}
            {!ONLY_CHAT && hasRequest ? (
                <div className="kb-ovsum">
                    {project ? (
                        <span className="kb-ovsumrows">
                            <i>الإجمالي {fmt(project.total)}</i>
                            <i>المدفوع {fmt(paid)}</i>
                            <i>الباقي {fmt(Math.max(0, project.total - paid))}</i>
                        </span>
                    ) : (
                        <span className="kb-ovsumrows"><i>المشروع لسه بيترتب</i></span>
                    )}
                </div>
            ) : null}
            </div>

            {tab === 'contract' && hasRequest ? (
                <div className="kb-ccard kb-contract">
                    <div className="kb-cchead">
                        <h3>مراحل التعاقد</h3>
                        <span className="kb-ccnow">{cNowIdx === -1 ? 'التعاقد خلص' : 'إنت دلوقتي في: ' + cNow}</span>
                    </div>
                    {client.styleChoice ? (
                        <div className="kb-stylepick">الطراز المختار: <b>{client.styleChoice}</b></div>
                    ) : null}
                    <div className="kb-csteps">
                        {cSteps.map((st, si) => {
                            const state = st.done ? 'done' : si === cNowIdx ? 'now' : 'next';
                            return (
                                <div key={si} className={'kb-cstep ' + state}>
                                    <span className="kb-cnum">{st.done ? <Tick /> : si + 1}</span>
                                    <span className="kb-clabel">{st.label}</span>
                                    <span className="kb-cwho">{st.who}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            ) : null}

            {tab === 'overview' && !hasRequest ? (
                <div className="kb-ccard kb-noreq">
                    <b className="kb-noreqtitle">لا يوجد طلب</b>
                    <p>
                        أهلاً {client.name.split(' ')[0]} — حسابك جاهز. ابدأ باختيار نوع التشطيب اللي يناسبك، وشوف الباكدجات والأسعار،
                        وبعدها ابعت طلب معاينة وهنكلمك ونرتّب المعاينة.
                    </p>
                    <a className="kb-btn kb-btnprimary kb-noreqmain" href="https://kebt.vercel.app/#packages">
                        اختار نوع التشطيب
                    </a>
                    <button className="kb-linkbtn kb-noreqalt" onClick={() => setShowReq(true)}>
                        عندك التفاصيل؟ ابعت طلب معاينة
                    </button>
                </div>
            ) : null}

            {!ONLY_CHAT && !hasRequest && tab !== 'overview' && tab !== 'me' ? (
                <div className="kb-ccard kb-noreq">
                    <div className="kb-noreqicon">🔒</div>
                    <b>القسم ده بيفتح بعد ما تبعت طلب معاينة</b>
                    <p>ابعت طلب معاينة الأول، وبعد ما فريق كارما يستلمه هتلاقي كل حاجة هنا.</p>
                    <Btn variant="primary" onClick={() => setShowReq(true)}>
                        اطلب معاينة
                    </Btn>
                </div>
            ) : null}

            {tab === 'overview' && hasRequest ? (
                <>
                <div className="kb-ovwrap">
                {project ? (
                    <div className="kb-stages">
                        {STAGES.map((st, si) => {
                            const cur = STAGE_INDEX[project.stage];
                            const cls = si === cur ? ' on' : si < cur ? ' past' : '';
                            return (
                                <div key={st.id} className={'kb-stage' + cls}>
                                    <span className="kb-stagenum">{si + 1}</span>
                                    <span className="kb-stagelabel">{st.label}</span>
                                </div>
                            );
                        })}
                    </div>
                ) : null}
                {showJourney ? (
                <div className={'kb-stickybar' + (waiting ? ' has-alert' : '')}>
                    <div className="kb-trackname">{journeyName} · إنت دلوقتي في: <b>{nowStep}</b></div>
                    <div className="kb-track">
                        {steps.map((s, i) => (
                            <div key={i} className={'kb-tstep' + (s.done ? ' done' : '')}>
                                <span className="kb-tdot">{s.done ? <Tick /> : i + 1}</span>
                                <span>{s.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
                ) : null}
                <div className="kb-ccard">
                    <div className="kb-who">
                        <span className="kb-whoname">{client.name}</span>
                        <span className="kb-whophone" dir="ltr">{client.phone}</span>
                    </div>
                    <div className="kb-tiles">
                        <button className="kb-tile" onClick={() => setTab('unit')}>
                            <span className="kb-tilehead">بيانات الشقة <i className="kb-tilearrow">‹</i></span>
                            <b>{client.unit} · {client.size} م²</b>
                            <span className="kb-tilesub">{client.area}</span>
                        </button>
                        <button className="kb-tile" onClick={() => setTab('plan')}>
                            <span className="kb-tilehead">الباقة المختارة <i className="kb-tilearrow">‹</i></span>
                            <b>{(client.contractType ?? 'package') === 'supervision' ? 'إشراف فقط' : pkgName(client.packageId)}</b>
                            <span className="kb-tilesub">{(client.contractType ?? 'package') === 'supervision' ? 'بدون توريد خامات' : hasPkg(client.packageId) ? fmt(pkgPrice(client.packageId)) + ' ج/م²' : 'الباقة لسه ما اتحددتش'}</span>
                        </button>
                        <button className="kb-tile" onClick={() => setTab('project')}>
                            <span className="kb-tilehead">{project ? 'مشروعك' : 'الخطوة الجاية'} <i className="kb-tilearrow">‹</i></span>
                            {project ? (
                                <>
                                    <b>{fmt(Math.max(0, project.total - paid))} ج باقي</b>
                                    <span className="kb-tilesub">{STAGES[STAGE_INDEX[project.stage]].label}</span>
                                </>
                            ) : (
                                <>
                                    <b>{nextStepLabel}</b>
                                    <span className="kb-tilesub">الخطوة اللي بعدها</span>
                                </>
                            )}
                        </button>
                    </div>
                    <div className="kb-quick">
                        <button onClick={() => setTab('photos')}>صور التنفيذ ({photos.length})</button>
                        <button onClick={() => setTab('docs')}>العقود ({docs.length})</button>
                        <button onClick={() => setTab('chat')}>المحادثة ({msgs.length})</button>
                    </div>
                    <button className="kb-status" onClick={() => setTab('contract')}>
                        <span className="kb-statusrow">
                            <span className="kb-statuslabel">الحالة</span>
                            <span className="kb-statustitle">{statusNow.title}</span>
                            <i className="kb-tilearrow">‹</i>
                        </span>
                        <span className="kb-statussub">{statusNow.sub}</span>
                    </button>
                </div>
                </div>
                </>
            ) : null}

            {tab === 'unit' && hasRequest ? (
                <div className="kb-ccard">
                    <div className="kb-cchead">
                        <h3>بيانات الشقة</h3>
                        <button className="kb-linkbtn" onClick={() => setTab('overview')}>رجوع للنظرة</button>
                    </div>
                    <div className="kb-rows">
                        <div className="kb-drow"><span>نوع الوحدة</span><b>{client.unit}</b></div>
                        <div className="kb-drow"><span>المساحة</span><b>{client.size} م²</b></div>
                        <div className="kb-drow"><span>المنطقة</span><b>{client.area}</b></div>
                        {client.appointment ? <div className="kb-drow"><span>ميعاد المعاينة</span><b>{client.appointment}</b></div> : null}
                        {client.notes ? <div className="kb-drow"><span>ملاحظاتك</span><b>{client.notes}</b></div> : null}
                        {client.unitState && client.unitState.length ? (
                            <div className="kb-drow"><span>حالة الوحدة الآن</span><b>{client.unitState.join(' · ')}</b></div>
                        ) : null}
                    </div>
                </div>
            ) : null}

            {tab === 'plan' && hasRequest ? (
                <div className="kb-ccard">
                    <div className="kb-cchead">
                        <h3>الباقة المختارة</h3>
                        <button className="kb-linkbtn" onClick={() => setTab('overview')}>رجوع للنظرة</button>
                    </div>
                    <div className="kb-rows">
                        <div className="kb-drow"><span>نوع التعاقد</span><b>{(client.contractType ?? 'package') === 'supervision' ? 'إشراف فقط' : 'باقة كاملة'}</b></div>
                        <div className="kb-drow"><span>الباقة</span><b>{pkgName(client.packageId)}</b></div>
                        <div className="kb-drow"><span>سعر المتر</span><b>{hasPkg(client.packageId) ? fmt(pkgPrice(client.packageId)) + ' ج/م²' : '—'}</b></div>
                        <div className="kb-drow"><span>المساحة</span><b>{client.size} م²</b></div>
                        <div className="kb-drow"><span>التقدير</span><b>{hasPkg(client.packageId) ? fmt(pkgPrice(client.packageId) * (client.size || 0)) + ' ج' : 'الباقة لسه ما اتحددتش'}</b></div>
                        <div className="kb-drow"><span>طريقة الدفع</span><b>{(client.payment ?? 'cash') === 'cash' ? 'كاش' : 'تقسيط'}</b></div>
                    </div>
                </div>
            ) : null}

            {tab === 'project' && hasRequest ? (
                project ? (
                    <div className="kb-ccard">
                        <div className="kb-phead">
                            <h2>{project.name}</h2>
                            <span className="kb-pill kb-pill-working">{STAGES[STAGE_INDEX[project.stage]].label}</span>
                        </div>
                        <div className="kb-bar"><i style={{ width: `${((STAGE_INDEX[project.stage] + 1) / 4) * 100}%` }} /></div>
                        <div className="kb-rows">
                            {STAGES.map((s, i) => {
                                const row = project.stages.find((x) => x.id === s.id);
                                const state = row?.done ? 'done' : i === STAGE_INDEX[project.stage] ? 'now' : 'next';
                                return (
                                    <div key={s.id} className={'kb-srow ' + state}>
                                        <span className="kb-sdot">{row?.done ? <Tick /> : i + 1}</span>
                                        <div>
                                            <b>{s.label}</b>
                                            <span>{s.hint}</span>
                                        </div>
                                        <em>{row?.at ? dayLabel(row.at) : state === 'now' ? 'شغال دلوقتي' : 'لسه'}</em>
                                    </div>
                                );
                            })}
                        </div>
                        <div className="kb-paysum">
                            <div><span>إجمالي المشروع</span><b>{fmt(project.total)} ج</b></div>
                            <div><span>مدفوع</span><b>{fmt(paid)} ج</b></div>
                            <div><span>باقي</span><b>{fmt(Math.max(0, project.total - paid))} ج</b></div>
                        </div>
                    </div>
                ) : (
                    <Empty title="لسه مفيش مشروع" text="المشروع بيتفتح بعد التعاقد، وتشوف فيه كل مرحلة بتتحدث يوم بيوم." />
                )
            ) : null}

            {tab === 'items' && hasRequest ? (
                project && project.items && project.items.length ? (
                    <div className="kb-ccard">
                        <div className="kb-phead">
                            <h2>مراحل التنفيذ</h2>
                            <span className="kb-pill">{project.items.filter((x) => x.done).length} من {project.items.length}</span>
                        </div>
                        <div className="kb-bar">
                            <i style={{ width: `${Math.round((project.items.filter((x) => x.done).length / project.items.length) * 100)}%` }} />
                        </div>
                        <div className="kb-rows">
                            {project.items.map((it, i) => {
                                const firstUndone = project.items!.findIndex((x) => !x.done);
                                const state = it.done ? 'done' : i === firstUndone ? 'now' : 'next';
                                return (
                                    <div key={it.id} className={'kb-srow ' + state}>
                                        <span className="kb-sdot">{it.done ? <Tick /> : i + 1}</span>
                                        <div>
                                            <b>{it.label}</b>
                                            <span>{it.done ? (it.at ? 'خلص ' + dayLabel(it.at) : 'خلص') : i === firstUndone ? 'شغال فيه دلوقتي' : 'مستني دوره'}</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ) : (
                    <Empty title="لسه مفيش بنود تنفيذ" text="أول ما يبدأ الشغل، بنود التنفيذ بتظهر هنا واحد واحد وبيتأكد كل بند لما يخلص." />
                )
            ) : null}

            {tab === 'payments' && hasRequest ? (
                <div className="kb-ccard">
                    <div className="kb-paysum">
                        <div><span>مدفوع</span><b>{fmt(paid)} ج</b></div>
                        <div><span>مطلوب</span><b>{fmt(due)} ج</b></div>
                        <div><span>الإجمالي</span><b>{project ? fmt(project.total) + ' ج' : '—'}</b></div>
                    </div>
                    {payments.length === 0 ? <Empty title="مفيش مدفوعات لسه" text="أول ما نطلب دفعة هتلاقيها هنا مع زرار رفع الإيصال." /> : null}
                    {payments.map((p) => (
                        <div key={p.id} className="kb-payrow">
                            <div>
                                <b>{p.title}</b>
                                <span className="kb-micro">{dayLabel(p.requestedAt)} · {fmt(p.amount)} ج</span>
                                {p.receipt ? (
                                    <span className="kb-receipt">
                                        <img src={p.receipt.url || ''} alt="" />
                                        {p.receipt.name}
                                    </span>
                                ) : null}
                            </div>
                            <div className="kb-payacts">
                                <span className={'kb-tagpay ' + p.status}>
                                    {p.status === 'paid' ? 'مدفوع' : p.status === 'uploaded' ? 'مستني تأكيد' : 'مطلوبة'}
                                </span>
                                {p.status !== 'paid' ? (
                                    <label className="kb-btn kb-btnsm kb-btnghost">
                                        {p.status === 'uploaded' ? 'تغيير الإيصال' : 'ارفع الإيصال'}
                                        <input
                                            type="file"
                                            accept="image/*,.pdf"
                                            style={{ display: 'none' }}
                                            onChange={(e) => {
                                                const f = e.target.files?.[0];
                                                if (f) void uploadReceipt(p, f);
                                            }}
                                        />
                                    </label>
                                ) : (
                                    <span className="kb-micro">{p.paidAt ? dayLabel(p.paidAt) : ''}</span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            ) : null}

            {tab === 'photos' && hasRequest ? (
                <div className="kb-ccard">
                    {photos.length === 0 ? <Empty title="مفيش صور لسه" text="صور التنفيذ بتترفع من فريق كارما أول بأول وبتظهر هنا." /> : null}
                    <div className="kb-photos">
                        {photos.map((p) => (
                            <figure key={p.id}>
                                <img src={p.url} alt={p.label} />
                                <figcaption>
                                    <b>{p.label}</b>
                                    <span>{dayLabel(p.at)}</span>
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                </div>
            ) : null}

            {tab === 'docs' && hasRequest ? (
                <div className="kb-ccard">
                    {docs.length === 0 ? <Empty title="مفيش عقود لسه" text="العقد بيظهر هنا بعد التعاقد، وتقدر تنزّله في أي وقت." /> : null}
                    {docs.map((d) => (
                        <div key={d.id} className="kb-docrow">
                            <div>
                                <b>{d.name}</b>
                                <span className="kb-micro">{d.kind === 'contract' ? 'عقد' : 'مستند'} · {dayLabel(d.at)}</span>
                            </div>
                            {d.url ? (
                                <a className="kb-btn kb-btnsm kb-btnghost" href={d.url} download={d.name}>
                                    تنزيل
                                </a>
                            ) : (
                                <span className="kb-micro">مرفوع عند الإدارة</span>
                            )}
                        </div>
                    ))}
                </div>
            ) : null}

            {tab === 'chat' ? (
                <div className="kb-ccard kb-chatcard">
                    <div className="kb-journey" dir="rtl" aria-label="رحلة طلبك">
                        <div className="kb-jtrack">
                            {JOURNEY_STEPS.map((label, i) => (
                                <div key={label} className={'kb-jstep' + (i < journeyNow ? ' done' : '') + (i === journeyNow - 1 ? ' now' : '')}>
                                    <span className="kb-jdot">{i + 1}</span>
                                    <span className="kb-jlabel">{label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="kb-chathead">
                        <span className="kb-chatava">{'ا'}</span>
                        <span className="kb-chatwho">
                            <b>تواصل مع المسؤول</b>
                            <i>فريق كارما — بنرد عليك هنا</i>
                        </span>
                    </div>
                    <div className="kb-thread kb-threadbig" ref={threadRef}>
                        {hasRequest ? (
                            <div className="kb-bub req">
                                <b className="kb-reqtitle">طلبك رقم {fmt(reqNoOf(client))}</b>
                                <div className="kb-reqline">{(client.contractType ?? 'package') === 'supervision' ? 'إشراف فقط 15%' : pkgName(client.packageId)}</div>
                                <div className="kb-reqline">{client.unit} · {client.size} م² · {client.area}</div>
                                {client.unitState && client.unitState.length ? <div className="kb-reqline">حالة الوحدة الآن: {client.unitState.join(' · ')}</div> : null}
                                {client.notes ? <div className="kb-reqline">المطلوب: {client.notes}</div> : null}
                                <span>{dayLabel(client.createdAt)}</span>
                            </div>
                        ) : (
                            <div className="kb-bub them">
                                <p>أهلاً {client.name.split(' ')[0]} — إحنا فريق كارما. اكتبلنا هنا في أي وقت وهنرد عليك.</p>
                                <span>{timeLabel(client.createdAt)}</span>
                            </div>
                        )}
                        {msgs.map((m: Msg) => (
                            <div key={m.id} className={'kb-bub ' + ((m.fromAdmin ?? m.from === 'admin') ? 'them' : 'me')}>
                                {m.att ? (
                                    m.att.kind === 'image' ? (
                                        <a className="kb-att-img" href={m.att.url} target="_blank" rel="noreferrer">
                                            <img src={m.att.url} alt={m.att.name} />
                                        </a>
                                    ) : (
                                        <a className="kb-att-file" href={m.att.url} download={m.att.name} target="_blank" rel="noreferrer">
                                            <span className="kb-att-ic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5" /></svg></span>
                                            <span className="kb-att-meta">
                                                <b>{m.att.name}</b>
                                                <i>{Math.max(1, Math.round(m.att.size / 1024))} ك.ب</i>
                                            </span>
                                        </a>
                                    )
                                ) : null}
                                {m.text && m.text.includes('supreq=1') ? (
                                    <div className="kb-reqcard">
                                        <b>طلب معاينة</b>
                                        <span>عايزين نحدد ميعاد معاينة للوحدة — املأ التفاصيل وأحنا نتولى الباقي.</span>
                                        <button type="button" className="kb-btn kb-btnprimary" onClick={() => setShowForm(true)}>املأ فورم المعاينة</button>
                                    </div>
                                ) : m.text ? (
                                    <p>{linkify(m.text)}</p>
                                ) : null}
                                <span>{timeLabel(m.at)}</span>
                            </div>
                        ))}
                    </div>
                    {att ? (
                        <div className="kb-attprev">
                            {att.kind === 'image' ? <img src={att.url} alt={att.name} /> : <span className="kb-att-ic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5" /></svg></span>}
                            <b>{att.name}</b>
                            <button type="button" onClick={() => setAtt(null)} aria-label="شيل المرفق">×</button>
                        </div>
                    ) : null}
                    <div className="kb-composer">
                        <input type="file" accept="image/*" ref={imgRef} hidden onChange={(e) => readAtt(e.target.files?.[0], 'image')} />
                        <input type="file" ref={fileRef} hidden onChange={(e) => readAtt(e.target.files?.[0], 'file')} />
                        <button type="button" className="kb-clip" onClick={() => setPickOpen(true)} aria-label="إرفاق"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M21.4 11.05 12.25 20.2a5.5 5.5 0 0 1-7.78-7.78l9.2-9.2a3.7 3.7 0 0 1 5.23 5.23l-9.2 9.2a1.85 1.85 0 0 1-2.62-2.62l8.5-8.5" /></svg></button>
                        {pickOpen ? (
                            <div className="kb-attachsheet" onClick={() => setPickOpen(false)}>
                                <div className="kb-attachcard" onClick={(e) => e.stopPropagation()}>
                                    <button type="button" onClick={() => imgRef.current?.click()}>
                                        <span className="ic">
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="3" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="m21 15-5-5L5 21" /></svg>
                                        </span>
                                        إرسال صورة
                                    </button>
                                    <button type="button" onClick={() => fileRef.current?.click()}>
                                        <span className="ic">
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21.4 11.05 12.25 20.2a5.5 5.5 0 0 1-7.78-7.78l9.2-9.2a3.7 3.7 0 0 1 5.23 5.23l-9.2 9.2a1.85 1.85 0 0 1-2.62-2.62l8.5-8.5" /></svg>
                                        </span>
                                        إرسال ملف
                                    </button>
                                </div>
                            </div>
                        ) : null}
                        <textarea
                            className="kb-input kb-msgbox"
                            rows={1}
                            value={msg}
                            onChange={(e) => setMsg(e.target.value)}
                            onInput={(e) => {
                                const t = e.currentTarget;
                                t.style.height = 'auto';
                                t.style.height = Math.min(t.scrollHeight, 96) + 'px';
                            }}
                            placeholder={attBusy ? 'بحمّل المرفق…' : 'اكتب رسالتك للمسؤول…'}
                        />
                        <button type="button" className="kb-send" onClick={sendMsg} aria-label="ابعت">
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2 11 13" /><path d="M22 2 15 22l-4-9-9-4Z" /></svg>
                        </button>
                    </div>
                </div>
            ) : null}

            {showReq ? (
                <div className="kb-sheet" onClick={() => setShowReq(false)}>
                    <div className="kb-sheetcard" onClick={(e) => e.stopPropagation()}>
                        <h3>طلب معاينة</h3>
                        <p className="kb-micro">الاسم والموبايل من حسابك — ناقص بس تفاصيل الوحدة.</p>
                        <div className="kb-drow"><span>الاسم</span><b>{client.name}</b></div>
                        <div className="kb-drow"><span>الموبايل</span><b>{client.phone}</b></div>
                        <label className="kb-label">المنطقة</label>
                        <select className="kb-input" value={rq.area} onChange={(e) => setRq({ ...rq, area: e.target.value })}>
                            {AREAS.map((a) => (
                                <option key={a}>{a}</option>
                            ))}
                        </select>
                        <label className="kb-label">المساحة (م²)</label>
                        <input className="kb-input" inputMode="numeric" value={rq.size} onChange={(e) => setRq({ ...rq, size: e.target.value })} placeholder="140" />
                        <label className="kb-label">نوع الوحدة</label>
                        <div className="kb-chips">
                            {UNITS.map((u) => (
                                <Chip key={u} on={rq.unit === u} onClick={() => setRq({ ...rq, unit: u })}>
                                    {u}
                                </Chip>
                            ))}
                        </div>
                        <label className="kb-label">الباكدج</label>
                        <div className="kb-pkgs">
                            {PACKAGES.map((p) => (
                                <button key={p.id} className={'kb-pkg' + (rq.packageId === p.id ? ' on' : '')} onClick={() => setRq({ ...rq, packageId: p.id })}>
                                    <b>{p.name}</b>
                                    <span>{fmt(p.price)} ج/م²</span>
                                </button>
                            ))}
                        </div>
                        <label className="kb-label">ملاحظات</label>
                        <textarea className="kb-input" rows={2} value={rq.notes} onChange={(e) => setRq({ ...rq, notes: e.target.value })} placeholder="أي تفاصيل تحب تقولها (اختياري)" />
                        {rqErr ? <div className="kb-err">{rqErr}</div> : null}
                        <Btn variant="primary" onClick={sendRequest}>
                            ابعت الطلب
                        </Btn>
                    </div>
                </div>
            ) : null}

            {tab === 'me' ? (
                <div className="kb-ccard">
                    <div className="kb-drow"><span>الاسم</span><b>{client.name}</b></div>
                    <div className="kb-drow"><span>الموبايل</span><b>{client.phone}</b></div>
                    <div className="kb-drow"><span>المنطقة</span><b>{client.area}</b></div>
                    <div className="kb-drow"><span>الوحدة</span><b>{client.unit} — {client.size} م²</b></div>
                    <div className="kb-drow"><span>الباكدج</span><b>{pkgName(client.packageId)}</b></div>
                    <div className="kb-drow"><span>عضو معانا من</span><b>{dayLabel(client.createdAt)}</b></div>
                    <Btn variant="ghost" onClick={onLogout}>
                        خروج من الحساب
                    </Btn>
                </div>
            ) : null}
        </div>
    );
}

function Empty(props: { title: string; text: string }) {
    return (
        <div className="kb-empty2">
            <b>{props.title}</b>
            <p>{props.text}</p>
        </div>
    );
}
