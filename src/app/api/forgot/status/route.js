import { getRedis } from "@/lib/redis";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const redis = await getRedis();

    const raw = await redis.get("forgot_requests");

    let requests = [];

    try {
      requests = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(requests)) requests = [];
    } catch (e) {
      requests = [];
    }

    return Response.json(
      { requests },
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
    console.error("Status route error:", error);

    return Response.json(
      { requests: [], error: "Failed to fetch requests" },
      { status: 500 }
    );
  }
}