import { createClient } from "redis";

export async function getRedis() {
  if (!process.env.REDIS_URL) {
    throw new Error("REDIS_URL is missing");
  }

  const client = createClient({
    url: process.env.REDIS_URL,
    socket: {
      connectTimeout: 10000,
    },
  });

  client.on("error", (error) => {
    console.error("Redis connection error:", error.message);
  });

  await client.connect();
  return client;
}