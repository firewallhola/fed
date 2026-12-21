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

    // If no id provided, pick latest pending request
    if (!targetId) {
      const latest = [...requests]
        .reverse()
        .find((r) => !r.approved && !r.denied);

      targetId = latest?.id;
    }

    if (!targetId) {
      return Response.json(
        { approved: false, message: "No request found" },
        { status: 404 }
      );
    }

    let found = false;

    const updated = requests.map((r) => {
      if (String(r.id) === String(targetId)) {
        found = true;

        // prevent approving already denied requests
        if (r.denied) {
          return r;
        }

        return {
          ...r,
          approved: true,
          denied: false,
        };
      }
      return r;
    });

    if (!found) {
      return Response.json(
        { approved: false, message: "Request not found" },
        { status: 404 }
      );
    }

    await redis.set("forgot_requests", JSON.stringify(updated));

    return Response.json({
      approved: true,
      id: targetId,
    });
  } catch (error) {
    console.error("Approve route error:", error);

    return Response.json(
      { approved: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}