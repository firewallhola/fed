import { createClient } from "redis";

const globalForRedis = globalThis;

export async function getRedis() {
  if (!process.env.REDIS_URL) {
    throw new Error("REDIS_URL is missing");
  }

  if (!globalForRedis.redisClient) {
    const client = createClient({
      url: process.env.REDIS_URL,
      socket: {
        connectTimeout: 10000,
      },
    });

    client.on("error", (error) => {
      console.error("Redis connection error:", error.message);
    });

    globalForRedis.redisClient = client;
  }

  const client = globalForRedis.redisClient;

  if (!client.isOpen) {
    await client.connect();
  }

  return client;
}