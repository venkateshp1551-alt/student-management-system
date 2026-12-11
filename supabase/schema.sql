-- Run in Supabase SQL editor (PostgreSQL)
create table profiles (id uuid primary key default gen_random_uuid(), role text check (role in ('admin','faculty','student')) not null, name text not null, email text unique not null);
create table courses (id uuid primary key default gen_random_uuid(), code text unique not null, name text not null, faculty_id uuid references profiles(id));
create table enrollments (student_id uuid references profiles(id) on delete cascade, course_id uuid references courses(id) on delete cascade, primary key (student_id, course_id));
create table attendance (id bigserial primary key, student_id uuid references profiles(id) on delete cascade, course_id uuid references courses(id) on delete cascade, date date not null, present boolean not null, unique (student_id, course_id, date));
create table marks (student_id uuid references profiles(id) on delete cascade, course_id uuid references courses(id) on delete cascade, internal1 int default 0, internal2 int default 0, assignment int default 0, primary key (student_id, course_id));
