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
