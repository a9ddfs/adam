import { getSql } from "@/lib/db";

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
  const sql = getSql();
  const notes = await sql<Note[]>`
    SELECT id, title, content, created_at
    FROM notes
    ORDER BY created_at DESC, id DESC
  `;

  return notes;
}

export async function getNoteById(id: number) {
  const sql = getSql();
  const notes = await sql<Note[]>`
    SELECT id, title, content, created_at
    FROM notes
    WHERE id = ${id}
    LIMIT 1
  `;

  return notes[0] ?? null;
}

export async function createNote(input: NoteInput) {
  const sql = getSql();
  const notes = await sql<Note[]>`
    INSERT INTO notes (title, content)
    VALUES (${input.title}, ${input.content})
    RETURNING id, title, content, created_at
  `;

  return notes[0];
}

export async function updateNote(id: number, input: NoteInput) {
  const sql = getSql();
  const notes = await sql<Note[]>`
    UPDATE notes
    SET title = ${input.title}, content = ${input.content}
    WHERE id = ${id}
    RETURNING id, title, content, created_at
  `;

  return notes[0] ?? null;
}

export async function deleteNote(id: number) {
  const sql = getSql();
  const notes = await sql<Pick<Note, "id">[]>`
    DELETE FROM notes
    WHERE id = ${id}
    RETURNING id
  `;

  return notes[0] ?? null;
}
