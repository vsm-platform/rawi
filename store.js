// طبقة بيانات موحّدة: Firestore إن وُجدت إعدادات Firebase، وإلا تخزين محلي يتزامن بين التبويبات.
import { FIREBASE_CONFIG } from './config.js';

const FB = 'https://www.gstatic.com/firebasejs/10.14.1/';
const hasFB = !!(FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.projectId);

function localUid() {
  try { let u = localStorage.getItem('rawi:uid'); if (!u) { u = 'v' + Math.random().toString(36).slice(2, 10); localStorage.setItem('rawi:uid', u); } return u; }
  catch { return 'v' + Math.random().toString(36).slice(2, 10); }
}

/* ---------------- local mode ---------------- */
function makeLocal() {
  const bc = ('BroadcastChannel' in window) ? new BroadcastChannel('rawi') : null;
  const subs = {};
  const read = c => { try { return JSON.parse(localStorage.getItem('rawi:c:' + c) || '{}'); } catch { return {}; } };
  const write = (c, o) => { try { localStorage.setItem('rawi:c:' + c, JSON.stringify(o)); } catch (e) { console.warn('storage full', e); } };
  const emit = c => { (subs[c] || []).forEach(f => f(arr(c))); bc && bc.postMessage(c); };
  const arr = c => Object.entries(read(c)).map(([id, d]) => ({ id, ...d }));
  bc && (bc.onmessage = e => (subs[e.data] || []).forEach(f => f(arr(e.data))));
  addEventListener('storage', e => { if (e.key && e.key.startsWith('rawi:c:')) { const c = e.key.slice(7); (subs[c] || []).forEach(f => f(arr(c))); } });
  return {
    mode: 'local', uid: localUid(), user: null,
    async init() { return this; },
    async add(c, d) { const o = read(c); const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6); o[id] = d; write(c, o); emit(c); return id; },
    async set(c, id, d, merge = true) { const o = read(c); o[id] = merge ? { ...(o[id] || {}), ...d } : d; write(c, o); emit(c); },
    async inc(c, id, field, n = 1, base = {}) { const o = read(c); o[id] = { ...base, ...(o[id] || {}) }; o[id][field] = (o[id][field] || 0) + n; write(c, o); emit(c); },
    async del(c, id) { const o = read(c); delete o[id]; write(c, o); emit(c); },
    async get(c, id) { const d = read(c)[id]; return d ? { id, ...d } : null; },
    async list(c) { return arr(c); },
    watch(c, cb) { (subs[c] = subs[c] || []).push(cb); cb(arr(c)); return () => { subs[c] = subs[c].filter(f => f !== cb); }; },
    async upload(path, blob) {
      return await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(blob); });
    },
    async signInAdmin() { this.user = { email: 'local-demo' }; return this.user; },
    async signOut() { this.user = null; }
  };
}

/* ---------------- firebase mode ---------------- */
async function makeFirebase() {
  const [{ initializeApp }, A, F] = await Promise.all([
    import(FB + 'firebase-app.js'), import(FB + 'firebase-auth.js'), import(FB + 'firebase-firestore.js')]);
  const app = initializeApp(FIREBASE_CONFIG);
  const auth = A.getAuth(app), db = F.getFirestore(app);
  const toDataURL = b => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(b); });
  const s = {
    mode: 'firebase', uid: null, user: null,
    async init() {
      await new Promise(ok => { const off = A.onAuthStateChanged(auth, u => { off(); ok(u); }); });
      if (!auth.currentUser) await A.signInAnonymously(auth);
      this.uid = auth.currentUser.uid; this.user = auth.currentUser.isAnonymous ? null : auth.currentUser;
      return this;
    },
    async add(c, d) { const r = await F.addDoc(F.collection(db, c), d); return r.id; },
    async set(c, id, d, merge = true) { await F.setDoc(F.doc(db, c, id), d, { merge }); },
    async inc(c, id, field, n = 1, base = {}) { await F.setDoc(F.doc(db, c, id), { ...base, [field]: F.increment(n) }, { merge: true }); },
    async del(c, id) { await F.deleteDoc(F.doc(db, c, id)); },
    async get(c, id) { const d = await F.getDoc(F.doc(db, c, id)); return d.exists() ? { id: d.id, ...d.data() } : null; },
    async list(c) { const q = await F.getDocs(F.collection(db, c)); return q.docs.map(d => ({ id: d.id, ...d.data() })); },
    watch(c, cb) { return F.onSnapshot(F.collection(db, c), q => cb(q.docs.map(d => ({ id: d.id, ...d.data() }))), e => console.warn(c, e)); },
    // الصوت يُحفظ داخل Firestore (دون Storage). الملف الكبير يُقسَّم على عدة مستندات (كل مستند أقل من 1 ميغابايت)
    async upload(path, blob) {
      if (blob.size > 8 * 1024 * 1024) throw new Error('الملف كبير جدًا (أكثر من 8 ميغابايت). أرسل تسجيلًا أقصر من 5 دقائق.');
      const id = path.replace(/[^a-z0-9]/gi, '-'), data = await toDataURL(blob), N = 900000;
      const type = blob.type || 'audio/webm', ts = Date.now();
      if (data.length <= N) { await F.setDoc(F.doc(db, 'audio', id), { data, type, ts }); return 'fsa:' + id; }
      const parts = Math.ceil(data.length / N);
      for (let k = 0; k < parts; k++) await F.setDoc(F.doc(db, 'audio', `${id}__${k}`), { d: data.slice(k * N, (k + 1) * N), ts });
      await F.setDoc(F.doc(db, 'audio', id), { parts, type, ts });
      return 'fsa:' + id;
    },
    async signInAdmin() { const p = new A.GoogleAuthProvider(); const r = await A.signInWithPopup(auth, p); this.user = r.user; this.uid = r.user.uid; return r.user; },
    async signOut() { await A.signOut(auth); this.user = null; }
  };
  return s;
}

let _store = null;
export async function getStore() {
  if (_store) return _store;
  try { _store = hasFB ? await makeFirebase() : makeLocal(); await _store.init(); }
  catch (e) { console.warn('Firebase unavailable, using local mode', e); _store = makeLocal(); await _store.init(); }
  return _store;
}

// يحوّل مرجع الصوت إلى رابط قابل للتشغيل
const _aud = {};
export async function audioSrc(ref) {
  if (!ref || !String(ref).startsWith('fsa:')) return ref;
  if (_aud[ref]) return _aud[ref];
  const s = await getStore(), id = ref.slice(4), d = await s.get('audio', id);
  if (!d) return '';
  if (!d.parts) return (_aud[ref] = d.data || '');
  const ps = await Promise.all(Array.from({ length: d.parts }, (_, i) => s.get('audio', `${id}__${i}`)));
  return (_aud[ref] = ps.map(p => p?.d || '').join(''));
}

// سجل حدث (استماع، فتح، حجز، سؤال...) لتقرأه بصيرة
export async function track(type, data = {}) {
  const s = await getStore();
  return s.add('events', { type, ...data, uid: s.uid, ts: Date.now() });
}
