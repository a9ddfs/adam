# Student Notes App

مشروع تدريبي بسيط باستخدام Next.js 16 مع App Router وPostgreSQL عبر مكتبة `postgres`.

الهدف من المشروع هو تعلم:

- ربط Next.js بقاعدة PostgreSQL
- تنفيذ العمليات الأساسية CRUD
- تنظيم المشروع بطريقة سهلة للمبتدئين
- استخدام Route Handlers داخل App Router

## التقنيات المستخدمة

- Next.js `16.2.4`
- React `19.2.4`
- TypeScript
- PostgreSQL
- [`postgres`](https://www.npmjs.com/package/postgres)
- Tailwind CSS `4`

## هيكل المشروع

```text
my-app/
├─ app/
│  ├─ api/
│  │  └─ notes/
│  │     ├─ route.ts
│  │     └─ [id]/route.ts
│  ├─ globals.css
│  ├─ layout.tsx
│  └─ page.tsx
├─ components/
│  └─ notes-app.tsx
├─ lib/
│  ├─ api.ts
│  ├─ db.ts
│  └─ notes.ts
├─ sql/
│  └─ create-notes-table.sql
├─ .env.example
├─ package.json
└─ README.md
```

## شرح الملفات المهمة

- `app/page.tsx`
  يعرض الصفحة الرئيسية ويجلب جميع الملاحظات من قاعدة البيانات.
- `components/notes-app.tsx`
  واجهة المستخدم الخاصة بالإضافة والتعديل والحذف.
- `app/api/notes/route.ts`
  يحتوي على `GET` لعرض كل الملاحظات و`POST` لإضافة ملاحظة جديدة.
- `app/api/notes/[id]/route.ts`
  يحتوي على `GET` لملاحظة واحدة و`PUT` للتعديل و`DELETE` للحذف.
- `lib/db.ts`
  ملف الاتصال بقاعدة البيانات باستخدام `postgres.js`.
- `lib/notes.ts`
  دوال قاعدة البيانات والتحقق الأساسي من المدخلات.
- `sql/create-notes-table.sql`
  سكربت إنشاء جدول `notes`.

## تثبيت الحزم

إذا بدأت من هذا المشروع نفسه:

```bash
npm install
```

إذا أردت إنشاء مشروع جديد من الصفر:

```bash
npx create-next-app@latest student-notes-app
cd student-notes-app
npm install postgres
```

## إعداد قاعدة البيانات

أنشئ قاعدة بيانات باسم مثل:

```sql
CREATE DATABASE student_notes_app;
```

بعدها نفّذ ملف الجدول الموجود في:

`sql/create-notes-table.sql`

ومحتواه:

```sql
CREATE TABLE IF NOT EXISTS notes (
  id SERIAL PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);
```

## إعداد ملف `.env.local`

أنشئ ملفًا باسم `.env.local` في جذر المشروع، بجانب `package.json`.

مثال:

```env
POSTGRES_URL=postgres://postgres:password@localhost:5432/student_notes_app
```

## أين أضع `POSTGRES_URL`؟

ضعه داخل الملف:

`/.env.local`

في جذر المشروع.

مهم:

- لا تضع `POSTGRES_URL` داخل ملفات الواجهة الأمامية.
- لا تستخدم `NEXT_PUBLIC_` لأن رابط قاعدة البيانات يجب أن يبقى على الخادم فقط.
- ملف `.env.local` مضاف أصلًا إلى `.gitignore` لذلك لا يتم رفعه إلى GitHub.

## تشغيل المشروع محليًا

1. ثبّت الحزم:

```bash
npm install
```

2. أنشئ ملف `.env.local`.

3. تأكد أن PostgreSQL يعمل وأن قاعدة البيانات والجدول موجودان.

4. شغّل الخادم المحلي:

```bash
npm run dev
```

5. افتح المتصفح على:

```text
http://localhost:3000
```

## شرح العمليات داخل التطبيق

- `Create`
  إضافة ملاحظة جديدة من النموذج.
- `Read`
  عرض كل الملاحظات في الصفحة الرئيسية.
- `Update`
  الضغط على زر `Edit` لتعبئة النموذج ثم تحديث الملاحظة.
- `Delete`
  الضغط على زر `Delete` لحذف الملاحظة.

## API Routes / Route Handlers

### 1. عرض كل الملاحظات وإضافة ملاحظة

- `GET /api/notes`
- `POST /api/notes`

### 2. عرض ملاحظة واحدة أو تعديلها أو حذفها

- `GET /api/notes/:id`
- `PUT /api/notes/:id`
- `DELETE /api/notes/:id`

## التحقق من المدخلات

التطبيق يتحقق من:

- أن العنوان غير فارغ
- أن المحتوى غير فارغ
- أن العنوان لا يتجاوز 120 حرفًا
- أن المحتوى لا يتجاوز 2000 حرف
- أن `id` رقم صحيح عند التعديل أو الحذف

## معالجة الأخطاء

تمت إضافة رسائل واضحة للأخطاء مثل:

- `Title is required.`
- `Content is required.`
- `Invalid note id.`
- `Note not found.`
- `Failed to load notes from the database.`

## رفع المشروع إلى GitHub خطوة بخطوة

1. أنشئ مستودعًا جديدًا على GitHub.
2. داخل المشروع شغّل:

```bash
git init
git add .
git commit -m "Build Student Notes App"
```

3. اربط المستودع المحلي بالمستودع البعيد:

```bash
git remote add origin https://github.com/USERNAME/REPOSITORY.git
```

4. ارفع المشروع:

```bash
git branch -M main
git push -u origin main
```

## نشر المشروع على Vercel خطوة بخطوة

1. ارفع المشروع إلى GitHub أولًا.
2. افتح [Vercel](https://vercel.com/).
3. سجّل الدخول بحساب GitHub.
4. اختر `Add New Project`.
5. اختر المستودع الخاص بالمشروع.
6. أثناء إعداد المشروع أضف متغير البيئة:
   - `POSTGRES_URL`
   - وضع القيمة الخاصة بقاعدة بيانات PostgreSQL
7. اضغط `Deploy`.

بعد النشر:

- تأكد أن قاعدة البيانات متاحة من بيئة Vercel.
- إذا استخدمت خدمة PostgreSQL سحابية، استعمل رابط الاتصال الذي تعطيه لك الخدمة.

## الكود الكامل لكل ملف

### `package.json`

```json
{
  "name": "my-app",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  },
  "dependencies": {
    "next": "16.2.4",
    "postgres": "^3.4.7",
    "react": "19.2.4",
    "react-dom": "19.2.4"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^9",
    "eslint-config-next": "16.2.4",
    "tailwindcss": "^4",
    "typescript": "^5"
  }
}
```

### `app/layout.tsx`

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Student Notes App",
  description: "A simple training app for learning CRUD with Next.js and PostgreSQL.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
```

### `app/globals.css`

```css
@import "tailwindcss";

:root {
  --background: #f7fafc;
  --foreground: #0f172a;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-geist-sans), sans-serif;
}

button,
input,
textarea {
  font: inherit;
}

textarea {
  resize: vertical;
}

a {
  color: inherit;
  text-decoration: none;
}
```

### `app/page.tsx`

```tsx
import { NotesApp } from "@/components/notes-app";
import { getAllNotes } from "@/lib/notes";

export default async function HomePage() {
  const notes = await getAllNotes();

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f8fbff_0%,#eef5ff_48%,#f7fafc_100%)] px-5 py-10 text-slate-900">
      <div className="mx-auto max-w-6xl">
        <section className="mb-8 rounded-[2rem] border border-sky-100 bg-white/80 px-6 py-8 shadow-sm backdrop-blur sm:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-700">
            Student Notes App
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            A simple Next.js and PostgreSQL CRUD training project
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
            Practice creating, reading, updating, and deleting notes using App Router,
            Route Handlers, and postgres.js.
          </p>
        </section>

        <NotesApp initialNotes={notes} />
      </div>
    </main>
  );
}
```

### `components/notes-app.tsx`

```tsx
"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Note } from "@/lib/notes";

type NotesAppProps = {
  initialNotes: Note[];
};

type FormState = {
  title: string;
  content: string;
};

const emptyForm: FormState = {
  title: "",
  content: "",
};

export function NotesApp({ initialNotes }: NotesAppProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [notes, setNotes] = useState(initialNotes);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const isEditing = editingId !== null;
  const submitLabel = useMemo(
    () => (isPending ? "Saving..." : isEditing ? "Update note" : "Add note"),
    [isEditing, isPending]
  );

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  function refreshPage() {
    startTransition(() => {
      router.refresh();
    });
  }

  async function loadNotes() {
    const response = await fetch("/api/notes", { cache: "no-store" });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error ?? "Failed to load notes.");
    }

    setNotes(data.notes);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    const method = isEditing ? "PUT" : "POST";
    const url = isEditing ? `/api/notes/${editingId}` : "/api/notes";

    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await response.json();

    if (!response.ok) {
      setErrorMessage(data.error ?? "Something went wrong.");
      return;
    }

    setSuccessMessage(isEditing ? "Note updated successfully." : "Note added successfully.");
    resetForm();
    await loadNotes();
    refreshPage();
  }

  function handleEdit(note: Note) {
    setEditingId(note.id);
    setForm({
      title: note.title,
      content: note.content,
    });
    setErrorMessage("");
    setSuccessMessage("");
  }

  async function handleDelete(id: number) {
    setErrorMessage("");
    setSuccessMessage("");

    const response = await fetch(`/api/notes/${id}`, {
      method: "DELETE",
    });

    const data = await response.json();

    if (!response.ok) {
      setErrorMessage(data.error ?? "Failed to delete note.");
      return;
    }

    if (editingId === id) {
      resetForm();
    }

    setSuccessMessage("Note deleted successfully.");
    await loadNotes();
    refreshPage();
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[360px_minmax(0,1fr)]">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5">
          <p className="text-sm font-medium text-sky-700">Practice CRUD</p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-900">
            {isEditing ? "Edit note" : "Add a new note"}
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Use this form to create or update a note in PostgreSQL.
          </p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="title">
              Title
            </label>
            <input
              id="title"
              value={form.title}
              onChange={(event) =>
                setForm((current) => ({ ...current, title: event.target.value }))
              }
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:bg-white"
              placeholder="Example: SQL basics"
              maxLength={120}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="content">
              Content
            </label>
            <textarea
              id="content"
              value={form.content}
              onChange={(event) =>
                setForm((current) => ({ ...current, content: event.target.value }))
              }
              className="min-h-40 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:bg-white"
              placeholder="Write the note content here..."
              maxLength={2000}
            />
          </div>

          {errorMessage ? (
            <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {errorMessage}
            </p>
          ) : null}

          {successMessage ? (
            <p className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
              {successMessage}
            </p>
          ) : null}

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
              disabled={isPending}
            >
              {submitLabel}
            </button>

            <button
              type="button"
              onClick={resetForm}
              className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Clear form
            </button>
          </div>
        </form>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-sky-700">Stored notes</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-900">All notes</h2>
          </div>
          <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
            {notes.length} note{notes.length === 1 ? "" : "s"}
          </span>
        </div>

        {notes.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
            <h3 className="text-lg font-semibold text-slate-800">No notes yet</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Add your first note using the form to test the create operation.
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {notes.map((note) => (
              <article
                key={note.id}
                className="rounded-3xl border border-slate-200 bg-slate-50 p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
                      Note #{note.id}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-slate-900">{note.title}</h3>
                  </div>
                  <time className="text-sm text-slate-500">
                    {new Date(note.created_at).toLocaleString()}
                  </time>
                </div>

                <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-700">
                  {note.content}
                </p>

                <div className="mt-5 flex gap-3">
                  <button
                    type="button"
                    onClick={() => handleEdit(note)}
                    className="rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-700 transition hover:bg-sky-200"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(note.id)}
                    className="rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-200"
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
```

### `lib/db.ts`

```ts
import postgres from "postgres";

const connectionString = process.env.POSTGRES_URL;

if (!connectionString) {
  throw new Error(
    "POSTGRES_URL is not set. Add it to .env.local before starting the app."
  );
}

export const sql = postgres(connectionString, {
  ssl: "prefer",
});
```

### `lib/api.ts`

```ts
export function jsonError(message: string, status = 400) {
  return Response.json(
    {
      success: false,
      error: message,
    },
    { status }
  );
}

export function parseId(value: string) {
  const id = Number(value);

  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }

  return id;
}
```

### `lib/notes.ts`

```ts
import { sql } from "@/lib/db";

export type Note = {
  id: number;
  title: string;
  content: string;
  created_at: string;
};

export type NoteInput = {
  title: string;
  content: string;
};

export function validateNoteInput(input: Partial<NoteInput>) {
  const title = input.title?.trim() ?? "";
  const content = input.content?.trim() ?? "";
  const errors: string[] = [];

  if (!title) {
    errors.push("Title is required.");
  } else if (title.length > 120) {
    errors.push("Title must be 120 characters or less.");
  }

  if (!content) {
    errors.push("Content is required.");
  } else if (content.length > 2000) {
    errors.push("Content must be 2000 characters or less.");
  }

  return {
    isValid: errors.length === 0,
    errors,
    data: { title, content },
  };
}

export async function getAllNotes() {
  const notes = await sql<Note[]>`
    SELECT id, title, content, created_at
    FROM notes
    ORDER BY created_at DESC, id DESC
  `;

  return notes;
}

export async function getNoteById(id: number) {
  const notes = await sql<Note[]>`
    SELECT id, title, content, created_at
    FROM notes
    WHERE id = ${id}
    LIMIT 1
  `;

  return notes[0] ?? null;
}

export async function createNote(input: NoteInput) {
  const notes = await sql<Note[]>`
    INSERT INTO notes (title, content)
    VALUES (${input.title}, ${input.content})
    RETURNING id, title, content, created_at
  `;

  return notes[0];
}

export async function updateNote(id: number, input: NoteInput) {
  const notes = await sql<Note[]>`
    UPDATE notes
    SET title = ${input.title}, content = ${input.content}
    WHERE id = ${id}
    RETURNING id, title, content, created_at
  `;

  return notes[0] ?? null;
}

export async function deleteNote(id: number) {
  const notes = await sql<Pick<Note, "id">[]>`
    DELETE FROM notes
    WHERE id = ${id}
    RETURNING id
  `;

  return notes[0] ?? null;
}
```

### `app/api/notes/route.ts`

```ts
import { createNote, getAllNotes, validateNoteInput } from "@/lib/notes";
import { jsonError } from "@/lib/api";

export async function GET() {
  try {
    const notes = await getAllNotes();

    return Response.json({
      success: true,
      notes,
    });
  } catch (error) {
    console.error("Failed to fetch notes:", error);
    return jsonError("Failed to load notes from the database.", 500);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validation = validateNoteInput(body);

    if (!validation.isValid) {
      return jsonError(validation.errors.join(" "), 400);
    }

    const note = await createNote(validation.data);

    return Response.json(
      {
        success: true,
        note,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to create note:", error);
    return jsonError("Failed to create the note.", 500);
  }
}
```

### `app/api/notes/[id]/route.ts`

```ts
import { deleteNote, getNoteById, updateNote, validateNoteInput } from "@/lib/notes";
import { jsonError, parseId } from "@/lib/api";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(_request: Request, context: RouteContext) {
  try {
    const { id: rawId } = await context.params;
    const id = parseId(rawId);

    if (!id) {
      return jsonError("Invalid note id.", 400);
    }

    const note = await getNoteById(id);

    if (!note) {
      return jsonError("Note not found.", 404);
    }

    return Response.json({
      success: true,
      note,
    });
  } catch (error) {
    console.error("Failed to fetch note:", error);
    return jsonError("Failed to load the note.", 500);
  }
}

export async function PUT(request: Request, context: RouteContext) {
  try {
    const { id: rawId } = await context.params;
    const id = parseId(rawId);

    if (!id) {
      return jsonError("Invalid note id.", 400);
    }

    const body = await request.json();
    const validation = validateNoteInput(body);

    if (!validation.isValid) {
      return jsonError(validation.errors.join(" "), 400);
    }

    const note = await updateNote(id, validation.data);

    if (!note) {
      return jsonError("Note not found.", 404);
    }

    return Response.json({
      success: true,
      note,
    });
  } catch (error) {
    console.error("Failed to update note:", error);
    return jsonError("Failed to update the note.", 500);
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const { id: rawId } = await context.params;
    const id = parseId(rawId);

    if (!id) {
      return jsonError("Invalid note id.", 400);
    }

    const deleted = await deleteNote(id);

    if (!deleted) {
      return jsonError("Note not found.", 404);
    }

    return Response.json({
      success: true,
      message: "Note deleted successfully.",
    });
  } catch (error) {
    console.error("Failed to delete note:", error);
    return jsonError("Failed to delete the note.", 500);
  }
}
```

### `sql/create-notes-table.sql`

```sql
CREATE TABLE IF NOT EXISTS notes (
  id SERIAL PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);
```

### `.env.example`

```env
POSTGRES_URL=postgres://postgres:password@localhost:5432/student_notes_app
```

## ملاحظات مهمة للمبتدئ

- جميع عمليات قاعدة البيانات موجودة في `lib/notes.ts`.
- الاتصال بقاعدة البيانات موجود في `lib/db.ts` فقط.
- الواجهة الأمامية لا تحتوي على رابط قاعدة البيانات.
- كل العمليات الأساسية موجودة بشكل بسيط وسهل التتبع.
- يمكنك لاحقًا إضافة صفحات منفصلة أو مصادقة أو بحث أو ترقيم صفحات بسهولة.
