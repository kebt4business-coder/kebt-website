/* KEBT / كارما — data model + storage */

export type ReqStatus = 'new' | 'contacted' | 'visit' | 'deal' | 'working' | 'lost';
export type Stage = 'design' | 'exec' | 'delivery' | 'done';
export type PayStatus = 'requested' | 'uploaded' | 'paid';
export type Role = 'client' | 'admin';

export const STATUS_LABEL: Record<ReqStatus, string> = {
    new: 'جديد',
    contacted: 'تم التواصل',
    visit: 'معاينة',
    deal: 'تعاقد',
    working: 'شغال',
    lost: 'مرفوض',
};
export const STATUS_ORDER: ReqStatus[] = ['new', 'contacted', 'visit', 'deal', 'working', 'lost'];

export const STAGES: { id: Stage; label: string; hint: string }[] = [
    { id: 'design', label: 'التصميم', hint: 'الرسومات والمقاسات واختيار الخامات' },
    { id: 'exec', label: 'التنفيذ', hint: 'أعمال الكهرباء والسباكة والمحارة والتشطيب' },
    { id: 'delivery', label: 'التسليم', hint: 'التنضيف النهائي وتسليم الوحدة' },
    { id: 'done', label: 'تم التسليم', hint: 'الوحدة اتسلمت وضمان سنة بدأ' },
];
export const STAGE_INDEX: Record<Stage, number> = { design: 0, exec: 1, delivery: 2, done: 3 };

export const PACKAGES = [
    { id: 'basic', name: 'بيسك', price: 2600, desc: 'أساسيات التشطيب بخامات مضمونة' },
    { id: 'silver', name: 'سيلفر', price: 3700, desc: 'خامات أحسن وتشطيبات أنضف' },
    { id: 'gold', name: 'جولد', price: 5300, desc: 'تشطيب كامل بخامات بريميوم' },
    { id: 'diamond', name: 'دايموند', price: 6800, desc: 'أعلى مستوى خامات وتفاصيل' },
];
export const AREAS = [
    'حدائق أكتوبر', '6 أكتوبر', 'الشيخ زايد', 'الدقي', 'المهندسين', 'المعادي', 'التجمع الخامس',
    'العاصمة الإدارية', 'الشروق', 'مدينة نصر', 'مدينتي', 'الهرم / فيصل', 'العبور', 'منطقة تانية',
];
export const UNITS = ['شقة', 'فيلا', 'تجاري / إداري'];

export type User = { id: string; login: string; name: string; pass: string; salt: string; role: Role; clientId?: string; createdAt: number };
export type Client = {
    id: string; name: string; phone: string; area: string; unit: string; size: number;
    packageId: string; notes: string; status: ReqStatus; createdAt: number;
    appointment?: string; projectId?: string; userId?: string;
    payment?: 'cash' | 'installment';
    contractType?: 'package' | 'supervision';
    styleChoice?: string;
    unitState?: string[];
    no?: number;
};
export type StageRow = { id: Stage; done: boolean; at?: number };
export type Item = { id: string; label: string; done: boolean; at?: number };
export const DEFAULT_ITEMS = [
    'التأسيس (كهرباء وسباكة)',
    'المحارة والمونة',
    'السيراميك والأرضيات',
    'الجبس والأسقف',
    'النجارة والأبواب',
    'الدهانات',
    'الكهرباء النهائية والأجهزة',
    'التنضيف والتسليم',
];
export type Project = {
    id: string; clientId: string; name: string; packageId: string; size: number;
    pricePerM2: number; total: number; stage: Stage; createdAt: number; stages: StageRow[];
    items?: Item[];
};
export type Receipt = { name: string; url: string; at: number };
export type Payment = {
    id: string; clientId: string; projectId: string; title: string; amount: number;
    status: PayStatus; requestedAt: number; receipt?: Receipt; paidAt?: number;
};
export type Photo = { id: string; clientId: string; projectId: string; url: string; label: string; at: number };
export type Doc = { id: string; clientId: string; projectId?: string; name: string; kind: 'contract' | 'other'; url?: string; at: number };
export type MsgAtt = { kind: 'image' | 'file'; name: string; size: number; mime: string; url: string };
export type Msg = {
    id: string; clientId: string; from: Role; text: string; at: number;
    /* who wrote it, kept ready for the admin side of the conversation */
    sender?: Role; fromAdmin?: boolean;
    /* مرفق واحد مع الرسالة: صورة أو ملف، متخزن جوه الداتابيز نفسها (data URL) */
    att?: MsgAtt;
};
export const ATT_MAX_KB = 200;
export type Note = { id: string; clientId: string; text: string; at: number };

export type DB = {
    v: number;
    requestNo: number;
    users: User[];
    clients: Client[];
    projects: Project[];
    payments: Payment[];
    photos: Photo[];
    docs: Doc[];
    msgs: Msg[];
    notes: Note[];
};

export type Session = { userId: string; role: Role; clientId?: string };

/* ---------- helpers ---------- */

export const uid = (p: string) => p + Math.random().toString(36).slice(2, 9);
export const fmt = (n: number) => Math.round(n).toLocaleString('en-US');
export const pkgOf = (id: string) => PACKAGES.find((p) => p.id === id) || PACKAGES[0];

export function dayLabel(ts: number) {
    const d = new Date(ts);
    return d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' });
}
export function timeLabel(ts: number) {
    return new Date(ts).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
}
export function ago(ts: number) {
    const m = Math.round((Date.now() - ts) / 60000);
    if (m < 1) return 'الآن';
    if (m < 60) return `قبل ${m} دقيقة`;
    const h = Math.round(m / 60);
    if (h < 24) return `قبل ${h} ساعة`;
    const d = Math.round(h / 24);
    if (d === 1) return 'امبارح';
    if (d < 30) return `قبل ${d} يوم`;
    return dayLabel(ts);
}

export function makeSalt() {
    const a = new Uint8Array(8);
    crypto.getRandomValues(a);
    return Array.from(a).map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function hashPass(pass: string, salt: string): Promise<string> {
    const txt = salt + ':' + pass;
    try {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt));
        return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
    } catch {
        let h = 5381;
        for (let i = 0; i < txt.length; i++) h = ((h << 5) + h + txt.charCodeAt(i)) | 0;
        return 'x' + (h >>> 0).toString(16);
    }
}

export function fileToDataUrl(file: File): Promise<string> {
    return new Promise((res, rej) => {
        const r = new FileReader();
        r.onload = () => res(String(r.result));
        r.onerror = () => rej(new Error('read failed'));
        r.readAsDataURL(file);
    });
}

export async function imageToDataUrl(file: File, max = 1100, q = 0.72): Promise<string> {
    const raw = await fileToDataUrl(file);
    if (!file.type.startsWith('image/')) return raw;
    try {
        const img = await new Promise<HTMLImageElement>((res, rej) => {
            const i = new Image();
            i.onload = () => res(i);
            i.onerror = () => rej(new Error('img'));
            i.src = raw;
        });
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(img.width * scale));
        c.height = Math.max(1, Math.round(img.height * scale));
        const ctx = c.getContext('2d');
        if (!ctx) return raw;
        ctx.drawImage(img, 0, 0, c.width, c.height);
        return c.toDataURL('image/jpeg', q);
    } catch {
        return raw;
    }
}

/* ---------- storage: IndexedDB, then localStorage, then memory ---------- */

const DB_KEY = 'kebt.db.v1';
const SESSION_KEY = 'kebt.session.v1';
const IDB_NAME = 'kebt';
const IDB_STORE = 'state';

let memDB: DB | null = null;
let memSession: Session | null = null;
export let storageMode: 'idb' | 'local' | 'memory' = 'memory';

function openIDB(): Promise<IDBDatabase> {
    return new Promise((res, rej) => {
        const req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
        };
        req.onsuccess = () => res(req.result);
        req.onerror = () => rej(req.error || new Error('idb'));
    });
}

async function idbGet<T>(key: string): Promise<T | null> {
    const db = await openIDB();
    return new Promise((res, rej) => {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const r = tx.objectStore(IDB_STORE).get(key);
        r.onsuccess = () => res((r.result as T) ?? null);
        r.onerror = () => rej(r.error);
    });
}

async function idbSet(key: string, val: unknown): Promise<void> {
    const db = await openIDB();
    return new Promise((res, rej) => {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put(val, key);
        tx.oncomplete = () => res();
        tx.onerror = () => rej(tx.error);
    });
}

export async function loadDB(): Promise<DB | null> {
    try {
        const d = await idbGet<DB>(DB_KEY);
        storageMode = 'idb';
        if (d) return d;
    } catch {
        /* try local */
    }
    try {
        const raw = localStorage.getItem(DB_KEY);
        if (storageMode !== 'idb') storageMode = 'local';
        if (raw) return JSON.parse(raw) as DB;
    } catch {
        /* memory */
    }
    return null;
}

export async function saveDB(db: DB): Promise<void> {
    memDB = db;
    if (storageMode === 'idb') {
        try {
            await idbSet(DB_KEY, db);
            return;
        } catch {
            storageMode = 'local';
        }
    }
    if (storageMode === 'local') {
        try {
            localStorage.setItem(DB_KEY, JSON.stringify(db));
            return;
        } catch {
            storageMode = 'memory';
        }
    }
    memDB = db;
}

export function readSession(): Session | null {
    try {
        const raw = localStorage.getItem(SESSION_KEY);
        if (raw) return JSON.parse(raw) as Session;
    } catch {
        /* ignore */
    }
    return memSession;
}

export function writeSession(s: Session | null) {
    memSession = s;
    try {
        if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s));
        else localStorage.removeItem(SESSION_KEY);
    } catch {
        /* ignore */
    }
}

export function getMemDB(): DB | null {
    return memDB;
}

/* ---------- seed ---------- */

export function seedDB(): DB {
    const now = Date.now();
    const H = 3600 * 1000;
    const D = 24 * H;
    const adminSalt = 'seedadmin';
    const clientSalt = 'seedclient';
    const db: DB = {
        v: 1,
        requestNo: 1045,
        users: [
            { id: 'u-admin', login: 'kebt4business@gmail.com', name: 'إبراهيم تركي', pass: '', salt: adminSalt, role: 'admin', createdAt: now - 400 * D },
            { id: 'u-mona', login: '01000123456', name: 'منى عبد الله', pass: '', salt: clientSalt, role: 'client', clientId: 'c-mona', createdAt: now - 120 * D },
        ],
        clients: [
            {
                id: 'c-mona', name: 'منى عبد الله', phone: '01000123456', area: 'التجمع الخامس', unit: 'شقة', size: 140,
                packageId: 'gold', notes: 'عايزة تشطيب كامل مع مطبخ أمريكي', status: 'working', createdAt: now - 120 * D,
                projectId: 'p-mona',
            },
            {
                id: 'c-ahmed', name: 'أحمد سمير', phone: '01122334455', area: 'حدائق أكتوبر', unit: 'شقة', size: 110,
                packageId: 'silver', notes: 'محتاج معاينة الأسبوع الجاي', status: 'contacted', createdAt: now - 3 * D,
                appointment: new Date(now + 2 * D).toISOString().slice(0, 10),
            },
            {
                id: 'c-noha', name: 'نهى محمد', phone: '01099998888', area: 'الشيخ زايد', unit: 'فيلا', size: 220,
                packageId: 'diamond', notes: 'فيلا جديدة على الطوب الأحمر', status: 'new', createdAt: now - 5 * H,
            },
        ],
        projects: [
            {
                id: 'p-mona', clientId: 'c-mona', name: 'شقة 140م — جولد', packageId: 'gold', size: 140,
                pricePerM2: 5300, total: 742000, stage: 'exec', createdAt: now - 100 * D,
                items: DEFAULT_ITEMS.map((label, i) => ({ id: 'it-' + i, label, done: i < 3, at: i < 3 ? now - (20 - i) * D : undefined })),
                stages: [
                    { id: 'design', done: true, at: now - 70 * D },
                    { id: 'exec', done: true, at: now - 20 * D },
                    { id: 'delivery', done: false },
                    { id: 'done', done: false },
                ],
            },
        ],
        payments: [
            { id: 'pay-1', clientId: 'c-mona', projectId: 'p-mona', title: 'دفعة التعاقد', amount: 147000, status: 'paid', requestedAt: now - 95 * D, paidAt: now - 90 * D, receipt: { name: 'إيصال التحويل.jpg', url: '', at: now - 91 * D } },
            { id: 'pay-2', clientId: 'c-mona', projectId: 'p-mona', title: 'أعمال المحارة', amount: 84000, status: 'paid', requestedAt: now - 30 * D, paidAt: now - 26 * D },
            { id: 'pay-3', clientId: 'c-mona', projectId: 'p-mona', title: 'دفعة التنفيذ الأولى', amount: 148400, status: 'requested', requestedAt: now - 2 * D },
        ],
        photos: [],
        docs: [
            { id: 'doc-1', clientId: 'c-mona', projectId: 'p-mona', name: 'عقد تشطيب شقة 140م.pdf', kind: 'contract', at: now - 95 * D },
        ],
        msgs: [
            { id: 'm-1', clientId: 'c-mona', from: 'admin', text: 'أهلاً يا فندم، العقد اتبعت على الإيميل. لو محتاجة أي تعديل قوليلنا.', at: now - 94 * D },
            { id: 'm-2', clientId: 'c-mona', from: 'client', text: 'تمام، شكراً. ممكن أعرف ميعاد المحارة؟', at: now - 3 * D },
        ],
        notes: [],
    };
    return db;
}

/* seeded passwords: admin karma2026, client 1234 — hashes are computed at runtime */
export const SEED_ADMIN = { login: 'kebt4business@gmail.com', pass: 'karma2026' };
export const SEED_CLIENT = { login: '01000123456', pass: '1234' };
