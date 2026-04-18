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
