-- =====================================================================
-- VIROLA - 01_schema.sql
-- Struktur database, indeks, Row Level Security (RLS), dan fungsi
-- penilaian kuis yang aman.
--
-- Cara menjalankan: Supabase Dashboard -> SQL Editor -> New query ->
-- tempel seluruh isi file ini -> Run. Setelah itu jalankan
-- 02_seed_content.sql.
--
-- File ini aman dijalankan ulang (idempotent) selama tabel belum
-- berisi data yang bertentangan.
-- =====================================================================

-- gen_random_uuid() tersedia bawaan sejak PostgreSQL 13 (Supabase memakai versi 15 ke atas).

-- ---------------------------------------------------------------------
-- 1. PROFILES: data profil siswa (1 baris per akun auth.users)
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  full_name   text not null default '' check (char_length(full_name) <= 100),
  school      text not null default '' check (char_length(school) <= 120),
  class_name  text not null default '' check (char_length(class_name) <= 30),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Profil dibuat otomatis ketika pengguna mendaftar
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, school, class_name)
  values (
    new.id,
    left(coalesce(new.raw_user_meta_data ->> 'full_name', ''), 100),
    left(coalesce(new.raw_user_meta_data ->> 'school', ''), 120),
    left(coalesce(new.raw_user_meta_data ->> 'class_name', ''), 30)
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Buat profil untuk akun yang sudah ada sebelum skrip ini dijalankan
insert into public.profiles (id, full_name)
select u.id, left(coalesce(u.raw_user_meta_data ->> 'full_name', ''), 100)
from auth.users u
on conflict (id) do nothing;

-- ---------------------------------------------------------------------
-- 2. CHAPTERS & MATERIALS: konten kurikulum (hanya-baca bagi siswa)
-- ---------------------------------------------------------------------
create table if not exists public.chapters (
  id          smallint primary key check (id between 1 and 9),
  slug        text not null unique,
  title       text not null,
  semester    smallint not null check (semester in (1, 2)),
  sort_order  smallint not null,
  summary     text not null default ''
);

create table if not exists public.materials (
  id          text primary key,
  chapter_id  smallint not null references public.chapters (id) on delete cascade,
  title       text not null,
  sort_order  smallint not null
);
create index if not exists materials_chapter_idx on public.materials (chapter_id);

-- ---------------------------------------------------------------------
-- 3. LEARNING_PROGRESS: sub-materi yang sudah diselesaikan siswa
-- ---------------------------------------------------------------------
create table if not exists public.learning_progress (
  user_id       uuid not null default auth.uid() references auth.users (id) on delete cascade,
  material_id   text not null references public.materials (id) on delete cascade,
  completed_at  timestamptz not null default now(),
  primary key (user_id, material_id)
);

-- ---------------------------------------------------------------------
-- 4. QUIZ_QUESTIONS: bank soal (kunci & pembahasan dikunci per kolom)
-- ---------------------------------------------------------------------
create table if not exists public.quiz_questions (
  id             uuid primary key default gen_random_uuid(),
  chapter_id     smallint not null references public.chapters (id) on delete cascade,
  material_id    text references public.materials (id) on delete set null,
  difficulty     smallint not null check (difficulty between 1 and 3),
  skill          text not null check (skill in ('konsep', 'rumus', 'perhitungan', 'analisis')),
  question       text not null,
  options        jsonb not null check (jsonb_typeof(options) = 'array' and jsonb_array_length(options) between 2 and 5),
  correct_index  smallint not null check (correct_index >= 0),
  explanation    text not null,
  is_active      boolean not null default true,
  created_at     timestamptz not null default now(),
  constraint quiz_questions_correct_in_range check (correct_index < jsonb_array_length(options))
);
create index if not exists quiz_questions_chapter_level_idx on public.quiz_questions (chapter_id, difficulty) where is_active;

-- ---------------------------------------------------------------------
-- 5. QUIZ_ATTEMPTS: satu sesi kuis adaptif
-- ---------------------------------------------------------------------
create table if not exists public.quiz_attempts (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid not null references auth.users (id) on delete cascade,
  chapter_id       smallint not null references public.chapters (id),
  start_level      smallint not null check (start_level between 1 and 3),
  final_level      smallint check (final_level between 1 and 3),
  target_score     smallint check (target_score between 0 and 100),
  status           text not null default 'berlangsung' check (status in ('berlangsung', 'selesai')),
  total_questions  smallint not null default 0,
  correct_count    smallint not null default 0,
  score            numeric(5, 2),
  started_at       timestamptz not null default now(),
  finished_at      timestamptz
);
create index if not exists quiz_attempts_user_idx on public.quiz_attempts (user_id, started_at desc);

-- ---------------------------------------------------------------------
-- 6. QUIZ_ANSWERS: setiap jawaban (dengan salinan atribut soal untuk analisis)
-- ---------------------------------------------------------------------
create table if not exists public.quiz_answers (
  id              bigint generated always as identity primary key,
  attempt_id      uuid not null references public.quiz_attempts (id) on delete cascade,
  user_id         uuid not null references auth.users (id) on delete cascade,
  question_id     uuid not null references public.quiz_questions (id) on delete cascade,
  chapter_id      smallint not null references public.chapters (id),
  material_id     text references public.materials (id) on delete set null,
  skill           text not null,
  difficulty      smallint not null,
  selected_index  smallint not null,
  is_correct      boolean not null,
  answered_at     timestamptz not null default now(),
  unique (attempt_id, question_id)
);
create index if not exists quiz_answers_user_idx on public.quiz_answers (user_id, answered_at);
create index if not exists quiz_answers_attempt_idx on public.quiz_answers (attempt_id);

-- ---------------------------------------------------------------------
-- 7. PRACTICAL_ATTEMPTS: hasil praktikum virtual
-- ---------------------------------------------------------------------
create table if not exists public.practical_attempts (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null default auth.uid() references auth.users (id) on delete cascade,
  chapter_id    smallint not null references public.chapters (id),
  lab_slug      text not null check (char_length(lab_slug) <= 60),
  parameters    jsonb not null default '{}'::jsonb,
  observations  jsonb not null default '[]'::jsonb check (jsonb_typeof(observations) = 'array'),
  answers       jsonb not null default '[]'::jsonb,
  conclusion    text not null default '' check (char_length(conclusion) <= 3000),
  created_at    timestamptz not null default now()
);
create index if not exists practical_attempts_user_idx on public.practical_attempts (user_id, created_at desc);

-- ---------------------------------------------------------------------
-- 8. REFLECTIONS: refleksi pembelajaran (SRL - self-reflection)
-- ---------------------------------------------------------------------
create table if not exists public.reflections (
  id                    uuid primary key default gen_random_uuid(),
  user_id               uuid not null default auth.uid() references auth.users (id) on delete cascade,
  type                  text not null check (type in ('umum', 'materi', 'praktikum', 'kuis')),
  chapter_id            smallint references public.chapters (id),
  quiz_attempt_id       uuid references public.quiz_attempts (id) on delete set null,
  practical_attempt_id  uuid references public.practical_attempts (id) on delete set null,
  understanding         smallint not null check (understanding between 1 and 5),
  learned               text not null default '' check (char_length(learned) <= 3000),
  difficulties          text not null default '' check (char_length(difficulties) <= 3000),
  strategy              text not null default '' check (char_length(strategy) <= 3000),
  created_at            timestamptz not null default now()
);
create index if not exists reflections_user_idx on public.reflections (user_id, created_at desc);

-- ---------------------------------------------------------------------
-- 9. LEARNING_GOALS: target belajar (SRL - forethought)
-- ---------------------------------------------------------------------
create table if not exists public.learning_goals (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null default auth.uid() references auth.users (id) on delete cascade,
  chapter_id    smallint references public.chapters (id),
  title         text not null check (char_length(title) between 3 and 160),
  description   text not null default '' check (char_length(description) <= 2000),
  target_date   date,
  target_score  smallint check (target_score between 0 and 100),
  status        text not null default 'aktif' check (status in ('aktif', 'tercapai', 'dibatalkan')),
  created_at    timestamptz not null default now(),
  achieved_at   timestamptz
);
create index if not exists learning_goals_user_idx on public.learning_goals (user_id, created_at desc);

-- =====================================================================
-- ROW LEVEL SECURITY
-- =====================================================================
alter table public.profiles            enable row level security;
alter table public.chapters            enable row level security;
alter table public.materials           enable row level security;
alter table public.learning_progress   enable row level security;
alter table public.quiz_questions      enable row level security;
alter table public.quiz_attempts       enable row level security;
alter table public.quiz_answers        enable row level security;
alter table public.practical_attempts  enable row level security;
alter table public.reflections         enable row level security;
alter table public.learning_goals      enable row level security;

-- Hapus kebijakan lama agar skrip dapat dijalankan ulang
do $$
declare r record;
begin
  for r in
    select policyname, tablename from pg_policies
    where schemaname = 'public'
      and tablename in ('profiles','chapters','materials','learning_progress','quiz_questions',
                        'quiz_attempts','quiz_answers','practical_attempts','reflections','learning_goals')
  loop
    execute format('drop policy if exists %I on public.%I', r.policyname, r.tablename);
  end loop;
end $$;

-- ---- Konten publik: hanya-baca ----
create policy "chapters dapat dibaca semua" on public.chapters for select to anon, authenticated using (true);
create policy "materials dapat dibaca semua" on public.materials for select to anon, authenticated using (true);

-- ---- Profil: hanya pemilik ----
create policy "profil dibaca pemilik" on public.profiles for select to authenticated using ((select auth.uid()) = id);
create policy "profil diubah pemilik" on public.profiles for update to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

-- ---- Progres materi: pemilik dapat membaca, menambah, menghapus ----
create policy "progres dibaca pemilik" on public.learning_progress for select to authenticated using ((select auth.uid()) = user_id);
create policy "progres ditambah pemilik" on public.learning_progress for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "progres dihapus pemilik" on public.learning_progress for delete to authenticated using ((select auth.uid()) = user_id);

-- ---- Bank soal: hanya soal aktif yang dapat dibaca siswa login ----
create policy "soal aktif dibaca siswa" on public.quiz_questions for select to authenticated using (is_active);

-- ---- Kuis: siswa hanya MEMBACA miliknya; penulisan lewat fungsi RPC ----
create policy "percobaan dibaca pemilik" on public.quiz_attempts for select to authenticated using ((select auth.uid()) = user_id);
create policy "jawaban dibaca pemilik" on public.quiz_answers for select to authenticated using ((select auth.uid()) = user_id);

-- ---- Praktikum, refleksi, target: data privat pemilik ----
create policy "praktikum dibaca pemilik" on public.practical_attempts for select to authenticated using ((select auth.uid()) = user_id);
create policy "praktikum ditambah pemilik" on public.practical_attempts for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "praktikum dihapus pemilik" on public.practical_attempts for delete to authenticated using ((select auth.uid()) = user_id);

create policy "refleksi dibaca pemilik" on public.reflections for select to authenticated using ((select auth.uid()) = user_id);
create policy "refleksi ditambah pemilik" on public.reflections for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "refleksi dihapus pemilik" on public.reflections for delete to authenticated using ((select auth.uid()) = user_id);

create policy "target dibaca pemilik" on public.learning_goals for select to authenticated using ((select auth.uid()) = user_id);
create policy "target ditambah pemilik" on public.learning_goals for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "target diubah pemilik" on public.learning_goals for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "target dihapus pemilik" on public.learning_goals for delete to authenticated using ((select auth.uid()) = user_id);

-- =====================================================================
-- HAK AKSES TABEL & KOLOM (lapisan pengaman tambahan selain RLS)
-- =====================================================================
revoke all on public.profiles, public.chapters, public.materials, public.learning_progress,
  public.quiz_questions, public.quiz_attempts, public.quiz_answers,
  public.practical_attempts, public.reflections, public.learning_goals
  from anon, authenticated;

grant select on public.chapters, public.materials to anon, authenticated;

grant select on public.profiles to authenticated;
grant update (full_name, school, class_name, updated_at) on public.profiles to authenticated;

grant select, insert, delete on public.learning_progress to authenticated;

-- Kolom correct_index & explanation TIDAK diberikan kepada siswa
grant select (id, chapter_id, material_id, difficulty, skill, question, options, is_active)
  on public.quiz_questions to authenticated;

grant select on public.quiz_attempts, public.quiz_answers to authenticated;

grant select, insert, delete on public.practical_attempts to authenticated;
grant select, insert, delete on public.reflections to authenticated;
grant select, insert, update, delete on public.learning_goals to authenticated;

-- =====================================================================
-- FUNGSI KUIS (SECURITY DEFINER): penilaian dilakukan di server
-- =====================================================================

-- Memulai percobaan kuis baru
create or replace function public.start_quiz_attempt(
  p_chapter_id smallint,
  p_start_level smallint,
  p_target_score smallint default null
) returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_id  uuid;
begin
  if v_uid is null then
    raise exception 'Harus login untuk memulai kuis';
  end if;
  if not exists (select 1 from public.chapters where id = p_chapter_id) then
    raise exception 'Bab tidak ditemukan';
  end if;
  if p_start_level not between 1 and 3 then
    raise exception 'Level awal tidak valid';
  end if;
  if p_target_score is not null and p_target_score not between 0 and 100 then
    raise exception 'Target nilai harus 0-100';
  end if;
  insert into public.quiz_attempts (user_id, chapter_id, start_level, target_score)
  values (v_uid, p_chapter_id, p_start_level, p_target_score)
  returning id into v_id;
  return v_id;
end;
$$;

-- Mengirim satu jawaban; mengembalikan benar/salah, kunci, dan pembahasan
create or replace function public.submit_quiz_answer(
  p_attempt_id uuid,
  p_question_id uuid,
  p_selected smallint
) returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_attempt public.quiz_attempts%rowtype;
  v_q public.quiz_questions%rowtype;
  v_correct boolean;
  v_count int;
begin
  select * into v_attempt from public.quiz_attempts where id = p_attempt_id for update;
  if not found or v_attempt.user_id is distinct from v_uid then
    raise exception 'Percobaan kuis tidak ditemukan';
  end if;
  if v_attempt.status <> 'berlangsung' then
    raise exception 'Kuis ini sudah selesai';
  end if;
  select count(*) into v_count from public.quiz_answers where attempt_id = p_attempt_id;
  if v_count >= 20 then
    raise exception 'Batas jumlah soal per kuis tercapai';
  end if;

  select * into v_q from public.quiz_questions where id = p_question_id and is_active;
  if not found or v_q.chapter_id <> v_attempt.chapter_id then
    raise exception 'Soal tidak valid untuk kuis ini';
  end if;
  if p_selected < 0 or p_selected >= jsonb_array_length(v_q.options) then
    raise exception 'Pilihan jawaban tidak valid';
  end if;
  if exists (select 1 from public.quiz_answers where attempt_id = p_attempt_id and question_id = p_question_id) then
    raise exception 'Soal ini sudah dijawab';
  end if;

  v_correct := (p_selected = v_q.correct_index);
  insert into public.quiz_answers
    (attempt_id, user_id, question_id, chapter_id, material_id, skill, difficulty, selected_index, is_correct)
  values
    (p_attempt_id, v_uid, p_question_id, v_q.chapter_id, v_q.material_id, v_q.skill, v_q.difficulty, p_selected, v_correct);

  return jsonb_build_object(
    'is_correct', v_correct,
    'correct_index', v_q.correct_index,
    'explanation', v_q.explanation
  );
end;
$$;

-- Menyelesaikan kuis: nilai = persentase benar, dihitung di server
create or replace function public.finish_quiz_attempt(
  p_attempt_id uuid,
  p_final_level smallint
) returns public.quiz_attempts
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_attempt public.quiz_attempts%rowtype;
  v_total int;
  v_correct int;
begin
  select * into v_attempt from public.quiz_attempts where id = p_attempt_id for update;
  if not found or v_attempt.user_id is distinct from v_uid then
    raise exception 'Percobaan kuis tidak ditemukan';
  end if;
  if v_attempt.status = 'selesai' then
    return v_attempt;
  end if;
  select count(*), count(*) filter (where is_correct)
    into v_total, v_correct
  from public.quiz_answers where attempt_id = p_attempt_id;
  if v_total = 0 then
    raise exception 'Belum ada jawaban pada kuis ini';
  end if;

  update public.quiz_attempts
     set status = 'selesai',
         total_questions = v_total,
         correct_count = v_correct,
         score = round(v_correct * 100.0 / v_total, 2),
         final_level = greatest(1, least(3, coalesce(p_final_level, start_level))),
         finished_at = now()
   where id = p_attempt_id
  returning * into v_attempt;
  return v_attempt;
end;
$$;

-- Pembahasan lengkap hanya untuk soal yang SUDAH dijawab oleh pemilik
create or replace function public.get_attempt_review(p_attempt_id uuid)
returns table (
  question_id uuid,
  question text,
  options jsonb,
  selected_index smallint,
  correct_index smallint,
  is_correct boolean,
  explanation text,
  difficulty smallint,
  skill text,
  material_id text,
  answered_at timestamptz
)
language sql
security definer
set search_path = ''
stable
as $$
  select q.id, q.question, q.options, a.selected_index, q.correct_index, a.is_correct,
         q.explanation, a.difficulty, a.skill, a.material_id, a.answered_at
  from public.quiz_answers a
  join public.quiz_questions q on q.id = a.question_id
  where a.attempt_id = p_attempt_id
    and a.user_id = auth.uid()
  order by a.answered_at, a.id;
$$;

revoke all on function public.start_quiz_attempt(smallint, smallint, smallint) from public, anon;
revoke all on function public.submit_quiz_answer(uuid, uuid, smallint) from public, anon;
revoke all on function public.finish_quiz_attempt(uuid, smallint) from public, anon;
revoke all on function public.get_attempt_review(uuid) from public, anon;
revoke all on function public.handle_new_user() from public, anon, authenticated;

grant execute on function public.start_quiz_attempt(smallint, smallint, smallint) to authenticated;
grant execute on function public.submit_quiz_answer(uuid, uuid, smallint) to authenticated;
grant execute on function public.finish_quiz_attempt(uuid, smallint) to authenticated;
grant execute on function public.get_attempt_review(uuid) to authenticated;
