/* ── پنل نویسندگی گیتارکینگ ───────────────────────────────────────
   امروز (نسخه استاتیک GitHub Pages، بدون کلید Supabase): حالت محلی.
   حساب‌ها، درخواست‌های نویسندگی، پیشنهادهای ویرایش و امتیازها فقط
   در localStorage همین مرورگر ذخیره می‌شوند و بین کاربران مشترک
   نیستند. این ماژول لایه دسترسی واحد است؛ وقتی Supabase وصل شد
   فقط همین فایل با کوئری‌های واقعی عوض می‌شود.
   طرح جداول و policyها: supabase/writer-panel.sql (اسناد داخلی
   پروژه خصوصی‌اند و در ریپوی عمومی نیستند) */

export type WriterRole = "user" | "writer" | "admin";
export type RequestStatus = "pending" | "approved" | "rejected";
export type ProposalStatus = "pending" | "approved" | "rejected";
export type ProposalField = "chord" | "lyric" | "key" | "tempo" | "other";

export interface WriterUser {
  id: string; name: string; email: string;
  passHash: string; salt: string;
  role: WriterRole; points: number; createdAt: number;
}
export interface WriterRequest {
  id: string; userId: string; note: string;
  status: RequestStatus; createdAt: number; decidedAt?: number;
}
export interface ChordProposal {
  id: string; userId: string; songSlug: string; songTitle: string; artist: string;
  field: ProposalField; current: string; proposed: string; reason: string;
  status: ProposalStatus; pointsAwarded: number;
  createdAt: number; decidedAt?: number;
}
export interface WriterState {
  users: WriterUser[]; requests: WriterRequest[]; proposals: ChordProposal[];
  sessionUserId: string | null;
}

import { gkAuth } from "./auth-api";

export const WRITER_KEY = "gk-writer-v1";
/* پنل نویسندگی فعلاً عمومی نیست (محمد، 2026-12-19): هیچ ورودی
   عمومی در ناوبری/حساب کاربری نیست و ویرایش آکورد هم فقط برای
   مدیر و نویسنده تأییدشده دیده می‌شود، تا وقتی خودش بگوید
   لانچ شود. مسیر مستقیم فقط ورودِ حساب تأییدشده را نشان می‌دهد. */
export const WRITER_PUBLIC = false;
export function currentWriterUser(): WriterUser | null {
  const st = loadWriterState();
  return st.users.find((u) => u.id === st.sessionUserId) ?? null;
}
/* ── دسترسی نویسندگی فقط با نقش ابری سرور (محمد، 2026-12-20) ──
   ثبت‌نام محلی و «نخستین حساب مرورگر = مدیر» حذف شد: هر کسی
   می‌توانست پنل بگیرد. حالا هویت و نقش از Auth Worker می‌آید
   (GET /auth/me روی D1) و فقط role=writer|admin وارد پنل می‌شود.
   داده‌های پنل (پیشنهادها/امتیاز) هنوز محلی‌اند و خودکار منتشر
   نمی‌شوند؛ نقش محلی به‌تنهایی هیچ دسترسی‌ای نمی‌دهد. */
const CLOUD_WRITER_KEY = "gk-cloud-writer";
/* حساب مالک سایت: تا وقتی نقش admin در D1 تنظیم و ورکر تازه
   منتشر شود، ورود ابریِ همین حساب (با رمز خودش، تأیید سرور)
   مدیر است تا محمد قفل نشود. بعد از تنظیم نقش در D1 این خط
   قابل حذف است؛ نقش سروری در هر حال مقدم است. */
const OWNER_EMAIL = "pvwvuow@gmail.com";
interface CloudWriter { email: string; role: "writer" | "admin"; exp: number }
export function cloudWriter(): CloudWriter | null {
  /* Role cache lives in localStorage, same lifetime as the cloud
     token: sessionStorage made writer features vanish in a new tab /
     hard refresh until the writer panel was opened (random-looking).
     Server /auth/me remains the authority and refreshes this cache
     on every app load; logout / 401 clears it. */
  try {
    if (!localStorage.getItem("gk-token")) return null;
    const raw = localStorage.getItem(CLOUD_WRITER_KEY) || sessionStorage.getItem(CLOUD_WRITER_KEY);
    const c = JSON.parse(raw || "null");
    if (c && (c.role === "writer" || c.role === "admin") && typeof c.email === "string" && c.exp > Date.now()) return c;
  } catch {}
  return null;
}
function clearCloudWriter() {
  try { sessionStorage.removeItem(CLOUD_WRITER_KEY); localStorage.removeItem(CLOUD_WRITER_KEY); } catch {}
  /* نقش‌های محلی قدیمی (مدیر خودساخته مرورگر) باطل‌اند */
  const st = loadWriterState();
  let changed = false;
  for (const u of st.users) if (u.role !== "user") { u.role = "user"; changed = true; }
  if (st.sessionUserId) { st.sessionUserId = null; changed = true; }
  if (changed) saveWriterState(st);
}
/* تأیید نقش از سرور؛ در صورت موفقیت کاربر محلی هم‌نام ساخته/به‌روز
   می‌شود تا پیشنهادها و امتیازهای قبلی‌اش سر جایش بماند. */
let verifyInFlight: Promise<WriterUser | null> | null = null;
export function verifyCloudWriter(): Promise<WriterUser | null> {
  if (!verifyInFlight) verifyInFlight = verifyCloudWriterOnce().finally(() => { verifyInFlight = null; });
  return verifyInFlight;
}
async function verifyCloudWriterOnce(): Promise<WriterUser | null> {
  let me: { id: string; name: string; email: string; role: string };
  try { me = await gkAuth.me(); } catch (e: any) {
    /* Network/5xx: keep the cached role so features do not flicker
       away; only a real auth rejection ends writer access. */
    if (e?.status === 401 || e?.status === 403) { clearCloudWriter(); return null; }
    return hasWriterAccess() ? currentWriterUser() : null;
  }
  const email = (me.email || "").toLowerCase();
  const role = me.role === "admin" || me.role === "writer" ? me.role
    : email === OWNER_EMAIL ? "admin" : null;
  if (!role) { clearCloudWriter(); return null; }
  try {
    localStorage.setItem(CLOUD_WRITER_KEY,
      JSON.stringify({ email, role, exp: Date.now() + 30 * 24 * 3600e3 } satisfies CloudWriter));
  } catch {}
  const st = loadWriterState();
  let user = st.users.find((u) => u.email === email);
  if (!user) {
    user = { id: newId(), name: me.name || email, email, passHash: "", salt: "",
             role, points: 0, createdAt: Date.now() };
    st.users.push(user);
  } else { user.role = role; if (me.name) user.name = me.name; }
  /* هیچ حساب محلی دیگری نقش نویسنده/مدیر ندارد */
  for (const u of st.users) if (u.id !== user.id && u.role !== "user") u.role = "user";
  st.sessionUserId = user.id;
  saveWriterState(st);
  try { window.dispatchEvent(new Event("gk-writer-change")); } catch {}
  return user;
}
export function hasWriterAccess(): boolean {
  const c = cloudWriter();
  const me = currentWriterUser();
  return !!c && !!me && me.email === c.email && me.role === c.role;
}
/* پیش‌نمایش مدیر به‌عنوان نویسنده (محمد، 2026-12-19): نقش واقعی
   حساب مدیر می‌ماند، فقط نمایش و دسترسی‌ها موقتاً دقیقاً مثل
   نویسنده می‌شود تا خودش ببیند نویسنده چه می‌بیند. پرچم در
   sessionStorage است، پس با بستن تب خودش برمی‌گردد و مدیر
   هیچ‌وقت قفل نمی‌شود؛ با همان دکمه هم دستی برمی‌گردد. */
export const PREVIEW_WRITER_KEY = "gk-preview-as-writer";
export function isPreviewAsWriter(): boolean {
  try { return sessionStorage.getItem(PREVIEW_WRITER_KEY) === "1"; } catch { return false; }
}
export function setPreviewAsWriter(on: boolean) {
  try {
    if (on) sessionStorage.setItem(PREVIEW_WRITER_KEY, "1");
    else sessionStorage.removeItem(PREVIEW_WRITER_KEY);
  } catch {}
  try { window.dispatchEvent(new Event("gk-writer-change")); } catch {}
}
/* نقش مؤثر برای نمایش و دسترسی: مدیر در حالت پیش‌نمایش، نویسنده است */
export function effectiveWriterRole(me: WriterUser | null): WriterRole | null {
  if (!me) return null;
  return me.role === "admin" && isPreviewAsWriter() ? "writer" : me.role;
}
/* امتیاز هر پیشنهاد تأییدشده؛ در حالت ابری trigger دیتابیس همین را می‌دهد */
export const POINTS_PER_APPROVED = 10;

export function emptyWriterState(): WriterState {
  return { users: [], requests: [], proposals: [], sessionUserId: null };
}
export function loadWriterState(): WriterState {
  try {
    const s = JSON.parse(localStorage.getItem(WRITER_KEY) || "null");
    if (s && Array.isArray(s.users) && Array.isArray(s.requests) && Array.isArray(s.proposals)) {
      return { users: s.users, requests: s.requests, proposals: s.proposals,
               sessionUserId: typeof s.sessionUserId === "string" ? s.sessionUserId : null };
    }
  } catch {}
  return emptyWriterState();
}
export function saveWriterState(s: WriterState) {
  try { localStorage.setItem(WRITER_KEY, JSON.stringify(s)); } catch {}
  try { window.dispatchEvent(new Event("gk-writer-change")); } catch {}
}
export function newId(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}
/* رمز فقط به‌صورت هش نمک‌دار نگه داشته می‌شود، حتی در حالت محلی.
   توجه: هش سمت مرورگر جای احراز هویت سروری را نمی‌گیرد؛ در حالت
   ابری Supabase Auth مسئول رمز است و این فیلد حذف می‌شود. */
export async function hashPassword(password: string, salt: string): Promise<string> {
  const data = new TextEncoder().encode(salt + ":" + password);
  const buf = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
export function levelOf(points: number): { fa: string; en: string } {
  if (points >= 200) return { fa: "استاد آکورد", en: "Chord master" };
  if (points >= 100) return { fa: "نویسنده ارشد", en: "Senior writer" };
  if (points >= 50) return { fa: "نویسنده فعال", en: "Active writer" };
  if (points >= 10) return { fa: "نویسنده تازه‌کار", en: "New writer" };
  return { fa: "تازه‌وارد", en: "Newcomer" };
}
