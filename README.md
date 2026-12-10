# EduSync – Student Management System
React + Vite. Runs instantly with demo data; Supabase/PostgreSQL schema included.

## Run
    npm install
    npm run dev

## Demo logins
Admin admin@edusync.com / admin123 · Faculty faculty@edusync.com / faculty123 · Student student@edusync.com / student123

## Who built what
- Venki (Frontend): src/App.jsx, src/components.jsx, src/pages/Public.jsx, src/styles.css
- Raghu (Database & Admin): supabase/schema.sql, src/supabase.js, src/pages/Admin.jsx
- Pavan Naik (Attendance): src/pages/Faculty.jsx
- Pavan Desai (Student & Analytics): src/pages/Student.jsx

## Connecting Supabase
Run supabase/schema.sql, copy .env.example to .env, then swap the calls in src/store.jsx for supabase queries.
