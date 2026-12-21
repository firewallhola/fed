import { getRedis } from "@/lib/redis";

export const dynamic = "force-dynamic";

export async function POST(req) {
  try {
    const body = await req.json().catch(() => null);

    // Validate request body
    if (!body || typeof body !== "object") {
      return Response.json(
        { ok: false, error: "Invalid request body" },
        { status: 400 }
      );
    }

    const redis = await getRedis();

    // Get existing requests safely
    const raw = await redis.get("forgot_requests");

    let requests = [];
    try {
      requests = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(requests)) requests = [];
    } catch (e) {
      requests = [];
    }

    const dob =
      typeof body.dob === "string"
        ? body.dob
        : body.dob
          ? `${body.dob.month}/${body.dob.day}/${body.dob.year}`
          : null;

    // Create new request object
    const newRequest = {
      id: Date.now().toString(),
      ssn: body.ssn || body.userId || body.ein || null,
      dob: body.dob || body.email || null,
      approved: false,
      denied: false,
      createdAt: new Date().toISOString(),
    };

    // Basic validation (ensure we are not storing empty requests)
    if (!newRequest.ssn && !newRequest.dob) {
      return Response.json(
        { ok: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Save updated list
    const updated = [newRequest, ...requests];

    await redis.set("forgot_requests", JSON.stringify(updated));

    return Response.json(
      { ok: true, id: newRequest.id },
      {
        headers: {
          "Cache-Control":
            "no-store, no-cache, must-revalidate, proxy-revalidate",
          Pragma: "no-cache",
          Expires: "0",
        },
      }
    );
  } catch (error) {
    console.error("Submit route error:", error);

    return Response.json(
      { ok: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}