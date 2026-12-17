# دیتابیس و پنل کاربری گیتارکینگ

## امروز کجا ذخیره می‌شود؟
نسخه زنده روی GitHub Pages استاتیک است و سرور ندارد؛ پس داده کاربر
(پروفایل، پسندیده‌ها، پوشه‌ها، خواننده‌های دنبال‌شده، اخیراً دیده‌شده،
ترتیب/پین کتابخانه، تم) در `localStorage` مرورگر خود کاربر است.
لایه دسترسی واحد: `src/lib/user-db.ts` + `src/lib/library.ts`.
پنل کاربری (`#/account`) آمار، ویرایش پروفایل و پشتیبان‌گیری/بازیابی JSON دارد.

## قدم بعدی: دیتابیس ابری (Supabase)
وقتی پروژه Supabase ساخته شد، فقط لایه دسترسی عوض می‌شود:
- Auth: ایمیل/رمز یا OTP موبایل؛ هر کاربر `auth.users.id`
- جداول (با RLS: هر کاربر فقط ردیف‌های خودش):

```sql
create table profiles (id uuid primary key references auth.users, name text, email text, created_at timestamptz default now());
create table likes (user_id uuid references auth.users, song_slug text, created_at timestamptz default now(), primary key (user_id, song_slug));
create table folders (id uuid primary key default gen_random_uuid(), user_id uuid references auth.users, name text, songs text[] default '{}', created_at timestamptz default now());
create table followed_artists (user_id uuid references auth.users, artist text, created_at timestamptz default now(), primary key (user_id, artist));
create table recent (user_id uuid references auth.users, song_slug text, seen_at timestamptz default now(), primary key (user_id, song_slug));
alter table profiles enable row level security; -- و بقیه جداول
create policy "own rows" on likes for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
-- همین policy برای folders / followed_artists / recent / profiles
```

مهاجرت: اولین ورود، داده localStorage با همان فایل پشتیبان JSON به حساب منتقل می‌شود.
تا وقتی کلیدهای Supabase داده نشده، حساب ابری فعال نیست و پنل صادقانه همین را می‌گوید.
