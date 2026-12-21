import { getRedis } from "@/lib/redis";

export const dynamic = "force-dynamic";

export async function POST(req) {
  try {
    const body = await req.json().catch(() => ({}));
    const id = body?.id;

    const redis = await getRedis();

    const raw = await redis.get("forgot_requests");
    const requests = raw ? JSON.parse(raw) : [];

    let targetId = id;

    // fallback: deny latest pending request
    if (!targetId) {
      const latest = [...requests]
        .reverse()
        .find((r) => !r.approved && !r.denied);

      targetId = latest?.id;
    }

    if (!targetId) {
      return Response.json(
        { denied: false, message: "No request found" },
        { status: 404 }
      );
    }

    let found = false;

    const updated = requests.map((r) => {
      if (String(r.id) === String(targetId)) {
        found = true;

        return {
          ...r,
          denied: true,
          approved: false,
        };
      }
      return r;
    });

    if (!found) {
      return Response.json(
        { denied: false, message: "Request not found" },
        { status: 404 }
      );
    }

    await redis.set("forgot_requests", JSON.stringify(updated));

    return Response.json({
      denied: true,
      id: targetId,
    });
  } catch (error) {
    console.error("Deny route error:", error);

    return Response.json(
      { denied: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
