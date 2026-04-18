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
