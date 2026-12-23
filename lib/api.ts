import "server-only";

// Runs a loader and returns its result as JSON. Database errors are logged on
// the server and answered with a generic 500, so connection details never
// reach the browser.
export async function jsonFrom<T>(section: string, load: () => Promise<T | null>): Promise<Response> {
  try {
    const data = await load();
    if (data === null) {
      return Response.json({ error: `No ${section} data found` }, { status: 404 });
    }
    return Response.json(data);
  } catch (err) {
    // Connection failures arrive as an AggregateError with an empty message, so log the code too.
    const code = (err as { code?: unknown })?.code;
    const message = err instanceof Error ? err.message : String(err);
    console.error(`[api/${section}]`, [code, message].filter(Boolean).join(": ") || err);
    return Response.json({ error: `Failed to load ${section}` }, { status: 500 });
  }
}
