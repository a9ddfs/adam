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
    () =>
      isPending ? "جاري الحفظ..." : isEditing ? "حفظ التعديلات" : "إضافة الملاحظة",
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
      throw new Error(data.error ?? "فشل تحميل الملاحظات.");
    }

    setNotes(data.notes);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    try {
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
        setErrorMessage(data.error ?? "حدث خطأ غير متوقع.");
        return;
      }

      setSuccessMessage(
        isEditing ? "تم تحديث الملاحظة بنجاح." : "تمت إضافة الملاحظة بنجاح."
      );
      resetForm();
      await loadNotes();
      refreshPage();
    } catch (error) {
      console.error("Failed to submit note:", error);
      setErrorMessage("تعذر حفظ الملاحظة الآن.");
    }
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

    try {
      const response = await fetch(`/api/notes/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(data.error ?? "تعذر حذف الملاحظة.");
        return;
      }

      if (editingId === id) {
        resetForm();
      }

      setSuccessMessage("تم حذف الملاحظة بنجاح.");
      await loadNotes();
      refreshPage();
    } catch (error) {
      console.error("Failed to delete note:", error);
      setErrorMessage("تعذر حذف الملاحظة الآن.");
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[380px_minmax(0,1fr)]">
      <section className="rounded-[2rem] border border-white/60 bg-white/85 p-6 shadow-[0_18px_45px_rgba(15,23,42,0.08)] backdrop-blur">
        <div className="mb-5">
          <p className="text-sm font-medium text-teal-700">نموذج التدريب</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-900">
            {isEditing ? "تعديل الملاحظة" : "إضافة ملاحظة جديدة"}
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            استخدم هذا النموذج لإضافة ملاحظة جديدة أو تعديل ملاحظة محفوظة في قاعدة
            البيانات.
          </p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="title">
              عنوان الملاحظة
            </label>
            <input
              id="title"
              value={form.title}
              onChange={(event) =>
                setForm((current) => ({ ...current, title: event.target.value }))
              }
              className="w-full rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-right text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-100"
              placeholder="مثال: أساسيات SQL"
              maxLength={120}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="content">
              محتوى الملاحظة
            </label>
            <textarea
              id="content"
              value={form.content}
              onChange={(event) =>
                setForm((current) => ({ ...current, content: event.target.value }))
              }
              className="w-full rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-right text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-100"
              placeholder="اكتب محتوى الملاحظة هنا..."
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
              className="rounded-full bg-[linear-gradient(135deg,#0f766e,#0f172a)] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-900/15 transition hover:scale-[1.01] hover:opacity-95"
              disabled={isPending}
            >
              {submitLabel}
            </button>

            <button
              type="button"
              onClick={resetForm}
              className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              مسح الحقول
            </button>
          </div>
        </form>
      </section>

      <section className="rounded-[2rem] border border-white/60 bg-white/85 p-6 shadow-[0_18px_45px_rgba(15,23,42,0.08)] backdrop-blur">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-teal-700">الملاحظات المحفوظة</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">كل الملاحظات</h2>
          </div>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700">
            {notes.length} {notes.length === 1 ? "ملاحظة" : "ملاحظات"}
          </span>
        </div>

        {notes.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-[linear-gradient(180deg,#f8fafc,#f1f5f9)] p-8 text-center">
            <h3 className="text-lg font-semibold text-slate-800">لا توجد ملاحظات بعد</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              أضف أول ملاحظة من النموذج المجاور لتجربة عملية الإضافة.
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {notes.map((note) => (
              <article
                key={note.id}
                className="rounded-[1.75rem] border border-slate-200 bg-[linear-gradient(180deg,#ffffff,#f8fafc)] p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium tracking-[0.2em] text-slate-500">
                      الملاحظة رقم {note.id}
                    </p>
                    <h3 className="mt-2 text-xl font-bold text-slate-900">{note.title}</h3>
                  </div>
                  <time className="text-sm text-slate-500">
                    {new Date(note.created_at).toLocaleString("ar-SA")}
                  </time>
                </div>

                <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-700">
                  {note.content}
                </p>

                <div className="mt-5 flex gap-3">
                  <button
                    type="button"
                    onClick={() => handleEdit(note)}
                    className="rounded-full bg-teal-100 px-4 py-2 text-sm font-semibold text-teal-800 transition hover:bg-teal-200"
                  >
                    تعديل
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(note.id)}
                    className="rounded-full bg-rose-100 px-4 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-200"
                  >
                    حذف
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
