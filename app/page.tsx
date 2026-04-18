import { NotesApp } from "@/components/notes-app";
import { hasPostgresUrl } from "@/lib/db";
import { getAllNotes } from "@/lib/notes";

export default async function HomePage() {
  const isDatabaseConfigured = hasPostgresUrl();
  const notes = isDatabaseConfigured ? await getAllNotes() : [];

  return (
    <main className="min-h-screen px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <section className="relative mb-8 overflow-hidden rounded-[2rem] border border-white/60 bg-[linear-gradient(135deg,rgba(255,255,255,0.96),rgba(240,253,250,0.92),rgba(239,246,255,0.95))] px-6 py-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur sm:px-8 lg:px-10">
          <div className="absolute -left-16 top-0 h-40 w-40 rounded-full bg-teal-200/50 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-48 w-48 rounded-full bg-sky-200/40 blur-3xl" />

          <div className="relative">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-teal-200 bg-white/80 px-4 py-2 text-sm font-semibold text-teal-800 shadow-sm">
                Next.js App Router
              </span>
              <span className="rounded-full border border-sky-200 bg-white/80 px-4 py-2 text-sm font-semibold text-sky-800 shadow-sm">
                PostgreSQL + postgres.js
              </span>
              <span className="rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
                مشروع تدريبي CRUD
              </span>
            </div>

            <p className="text-sm font-semibold tracking-[0.25em] text-teal-700">
              تطبيق ملاحظات الطلاب
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              واجهة عربية بسيطة وأنيقة لتعلّم إدارة الملاحظات وربط قاعدة البيانات
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
              التطبيق يتيح لك إضافة الملاحظات، عرضها، تعديلها، وحذفها عبر واجهة
              واضحة للمبتدئين مع فصل منظم بين الواجهة وطبقة قاعدة البيانات وواجهات
              الـ API.
            </p>
          </div>
        </section>

        {!isDatabaseConfigured ? (
          <section className="mb-8 rounded-[2rem] border border-amber-200/80 bg-[linear-gradient(135deg,#fff7ed,#fffbeb)] px-6 py-6 shadow-[0_12px_35px_rgba(245,158,11,0.12)] sm:px-8">
            <p className="text-sm font-semibold tracking-[0.2em] text-amber-700">
              يلزم إعداد بسيط
            </p>
            <h2 className="mt-3 text-2xl font-bold text-amber-950">
              أضف POSTGRES_URL لبدء استخدام قاعدة البيانات
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-amber-900">
              أنشئ ملفًا باسم <code>.env.local</code> في جذر المشروع، ثم أضف رابط
              الاتصال بقاعدة PostgreSQL بهذا الشكل:
            </p>
            <pre className="mt-4 overflow-x-auto rounded-2xl bg-slate-950 px-4 py-4 text-sm text-slate-100">
              POSTGRES_URL=postgres://postgres:password@localhost:5432/student_notes_app
            </pre>
            <p className="mt-4 text-sm leading-7 text-amber-900">
              بعد حفظ الملف، أعد تشغيل الخادم المحلي وتأكد من إنشاء جدول{" "}
              <code>notes</code> باستخدام الملف
              <code> sql/create-notes-table.sql</code>.
            </p>
          </section>
        ) : null}

        <NotesApp initialNotes={notes} />
      </div>
    </main>
  );
}
