import postgres from "postgres";

let client: postgres.Sql | null = null;

export function hasPostgresUrl() {
  return Boolean(process.env.POSTGRES_URL);
}

export function getSql() {
  if (client) {
    return client;
  }

  const connectionString = process.env.POSTGRES_URL;

  if (!connectionString) {
    throw new Error(
      "POSTGRES_URL is not set. Add it to .env.local before starting the app."
    );
  }

  // Keep a single shared postgres.js client across the app.
  client = postgres(connectionString, {
    ssl: "prefer",
  });

  return client;
}
