import "server-only";
import mongoose from "mongoose";

declare global {
  var __dsMongooseCache:
    | {
        conn: typeof mongoose | null;
        promise: Promise<typeof mongoose> | null;
      }
    | undefined;
}

const cache = globalThis.__dsMongooseCache ?? { conn: null, promise: null };
globalThis.__dsMongooseCache = cache;

/**
 * Cached Mongoose connector for Phase 2+ dynamic routes and /admin APIs.
 * Set MONGODB_URI in .env.local before invoking.
 */
export async function connectToDatabase(): Promise<typeof mongoose> {
  if (cache.conn) {
    return cache.conn;
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error(
      "MONGODB_URI is not configured. Add it to .env.local to enable MongoDB persistence.",
    );
  }

  if (!cache.promise) {
    cache.promise = mongoose.connect(uri, {
      bufferCommands: false,
      maxPoolSize: 10,
    });
  }

  try {
    cache.conn = await cache.promise;
    return cache.conn;
  } catch (error) {
    // Reset failed promise so subsequent requests can retry cleanly.
    cache.promise = null;
    throw error;
  }
}
