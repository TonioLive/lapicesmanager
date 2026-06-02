-- Lápices Manager · Esquema inicial orientativo para Supabase/PostgreSQL
-- Este archivo es una propuesta base. Debe revisarse antes de producción.

create table schools (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  short_name text,
  address text,
  phone text,
  coordinator_name text,
  active boolean default true,
  created_at timestamptz default now()
);

create table users_profile (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid,
  full_name text not null,
  email text unique not null,
  role text not null check (role in ('admin','coordinator','teacher','kitchen','family')),
  school_id uuid references schools(id),
  active boolean default true,
  created_at timestamptz default now()
);

create table classrooms (
  id uuid primary key default gen_random_uuid(),
  school_id uuid references schools(id) not null,
  name text not null,
  age_group text,
  teacher_id uuid references users_profile(id),
  capacity integer,
  academic_year text,
  active boolean default true
);

create table students (
  id uuid primary key default gen_random_uuid(),
  first_name text not null,
  last_name text not null,
  birth_date date,
  school_id uuid references schools(id),
  classroom_id uuid references classrooms(id),
  status text default 'active',
  allergies text,
  medical_notes text,
  internal_notes text,
  photo_url text,
  academic_year text,
  created_at timestamptz default now()
);

create table families (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  dni text,
  phone text,
  email text,
  address text,
  created_at timestamptz default now()
);

create table student_families (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references students(id) on delete cascade,
  family_id uuid references families(id) on delete cascade,
  relationship text,
  pickup_authorized boolean default false,
  agenda_access boolean default true
);

create table daily_attendance (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references students(id) on delete cascade,
  date date not null,
  present boolean default false,
  entry_time time,
  exit_time time,
  comedor boolean default false,
  matinera boolean default false,
  tarde boolean default false,
  justified_absence boolean default false,
  teacher_notes text,
  created_by uuid references users_profile(id),
  created_at timestamptz default now(),
  unique(student_id, date)
);

create table daily_agenda (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references students(id) on delete cascade,
  date date not null,
  class_activity text,
  individual_observation text,
  food_status text,
  nap_status text,
  mood text,
  visible_to_family boolean default true,
  internal_notes text,
  created_by uuid references users_profile(id),
  created_at timestamptz default now(),
  unique(student_id, date)
);

create table objectives (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  area text,
  recommended_age text,
  active boolean default true
);

create table student_objectives (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references students(id) on delete cascade,
  objective_id uuid references objectives(id),
  status text check (status in ('not_started','in_progress','achieved','needs_support')),
  comment text,
  updated_by uuid references users_profile(id),
  updated_at timestamptz default now()
);

create table announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  scope text check (scope in ('student','classroom','school','all')),
  student_id uuid references students(id),
  classroom_id uuid references classrooms(id),
  school_id uuid references schools(id),
  important boolean default false,
  created_by uuid references users_profile(id),
  created_at timestamptz default now()
);

create table documents (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  file_url text,
  file_type text,
  scope text check (scope in ('student','classroom','school','all')),
  student_id uuid references students(id),
  classroom_id uuid references classrooms(id),
  school_id uuid references schools(id),
  created_by uuid references users_profile(id),
  created_at timestamptz default now()
);

create table private_messages (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid references users_profile(id),
  receiver_id uuid references users_profile(id),
  student_id uuid references students(id),
  subject text,
  body text not null,
  read_at timestamptz,
  created_at timestamptz default now()
);

create table menus (
  id uuid primary key default gen_random_uuid(),
  date date not null,
  school_id uuid references schools(id),
  first_course text,
  second_course text,
  dessert text,
  snack text,
  special_notes text,
  created_by uuid references users_profile(id),
  created_at timestamptz default now()
);

create table extras (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references students(id) on delete cascade,
  date date not null,
  type text check (type in ('matinera','tarde','comedor_extra','other')),
  amount numeric(10,2),
  invoiced boolean default false,
  notes text,
  created_at timestamptz default now()
);

create table enrollments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references students(id),
  academic_year text,
  status text,
  reservation_paid boolean default false,
  reservation_amount numeric(10,2),
  payment_method text,
  notes text,
  created_at timestamptz default now()
);

create table leads (
  id uuid primary key default gen_random_uuid(),
  family_name text not null,
  phone text,
  email text,
  child_info text,
  preferred_school_id uuid references schools(id),
  source_channel text,
  status text,
  notes text,
  next_action text,
  next_action_date date,
  created_at timestamptz default now()
);
