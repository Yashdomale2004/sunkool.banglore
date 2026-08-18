const REQUIRED_FIELDS = [
  "fullName",
  "mobile",
  "email",
  "whoIAm",
  "country",
  "state",
  "city",
  "message",
] as const;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body || typeof body !== "object") {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const missing = REQUIRED_FIELDS.filter(
    (field) => typeof (body as Record<string, unknown>)[field] !== "string" ||
      !(body as Record<string, string>)[field].trim(),
  );

  if (missing.length > 0) {
    return Response.json(
      { error: "Missing required fields.", fields: missing },
      { status: 400 },
    );
  }

  console.log("New SUNKOOL contact enquiry:", body);

  return Response.json({ ok: true });
}
