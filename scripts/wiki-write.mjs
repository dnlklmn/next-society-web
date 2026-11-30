/**
 * Write access to the Outline wiki. Companion to fetch-wiki.mjs, which is
 * read-only by design; this is the one place that calls Outline's authenticated
 * write endpoints.
 *
 * Needs OUTLINE_API_TOKEN: an Outline personal API key (next.ieb.net → Settings
 * → API & Apps → New API key), loaded from a local .env (gitignored, never
 * committed) or any other way that lands it in process.env.
 *
 * Used interactively, one action at a time, from the CLI — never wired into the
 * build. Every call here changes a live, shared wiki other people read and edit,
 * so each one is a deliberate, confirmed action, not an automated sync.
 *
 * Usage:
 *   node scripts/wiki-write.mjs create-collection '{"name":"...","description":"..."}'
 *   node scripts/wiki-write.mjs create-document '{"collectionId":"...","parentDocumentId":"...","title":"...","text":"...","publish":true}'
 *   node scripts/wiki-write.mjs update-document '{"id":"...","text":"..."}'
 *   node scripts/wiki-write.mjs get-collection-id '{"share":"society"}'
 */
try {
  process.loadEnvFile();
} catch {
  // No .env present; OUTLINE_API_TOKEN may still be set some other way.
}

const wikiBase = "https://next.ieb.net";
const token = process.env.OUTLINE_API_TOKEN;

if (!token) {
  console.error(
    "wiki-write: OUTLINE_API_TOKEN is not set. Put it in a local .env (gitignored) as\n" +
      "  OUTLINE_API_TOKEN=...\n" +
      "or export it in the shell before running this script.",
  );
  process.exit(1);
}

async function api(endpoint, body) {
  const res = await fetch(`${wikiBase}/api/${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(`${endpoint} ${res.status} ${res.statusText}: ${JSON.stringify(json)}`);
  }
  return json.data;
}

const actions = {
  /** Resolves a share slug (e.g. "society") to its collection id, for use as
   *  `collectionId` in create-document. Read-only, but needs the real API — the
   *  public shares.info endpoint used by fetch-wiki.mjs doesn't return it. */
  async "get-collection-id"({ share }) {
    const info = await api("shares.info", { id: share });
    return { collectionId: info.collection.id, name: info.collection.name };
  },

  async "create-collection"({ name, description = "", permission = "read" }) {
    return api("collections.create", { name, description, permission });
  },

  async "create-document"({ collectionId, parentDocumentId = null, title, text, publish = true }) {
    return api("documents.create", { collectionId, parentDocumentId, title, text, publish });
  },

  async "update-document"({ id, text, title }) {
    const body = { id };
    if (text !== undefined) body.text = text;
    if (title !== undefined) body.title = title;
    return api("documents.update", body);
  },
};

async function main() {
  const [action, argJson] = process.argv.slice(2);
  const run = actions[action];
  if (!run) {
    console.error(`wiki-write: unknown action "${action}". Known: ${Object.keys(actions).join(", ")}`);
    process.exit(1);
  }
  // "@path/to/file.json" reads the payload from a file instead of inline argv —
  // safer once the text has quotes, links or non-ASCII that shell quoting mangles.
  let raw = argJson;
  if (argJson?.startsWith("@")) {
    const { readFileSync } = await import("node:fs");
    raw = readFileSync(argJson.slice(1), "utf8");
  }
  const args = raw ? JSON.parse(raw) : {};
  const result = await run(args);
  console.log(JSON.stringify(result, null, 2));
}

main().catch((err) => {
  console.error("wiki-write: fatal", err.message);
  process.exit(1);
});
