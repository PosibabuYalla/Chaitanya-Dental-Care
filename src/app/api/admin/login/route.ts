import { NextRequest } from "next/server";
import getClientPromise from "@/lib/mongodb";

// Simple in-memory rate limiter: max 5 attempts per IP per 15 minutes
const attempts = new Map<string, { count: number; resetAt: number }>();
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;

function getIp(req: NextRequest) {
  return req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = attempts.get(ip);
  if (!entry || now > entry.resetAt) {
    attempts.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count++;
  return entry.count > MAX_ATTEMPTS;
}

function clearAttempts(ip: string) {
  attempts.delete(ip);
}

export async function POST(req: NextRequest) {
  const ip = getIp(req);
  if (isRateLimited(ip)) {
    return Response.json({ error: "Too many attempts. Try again in 15 minutes." }, { status: 429 });
  }

  try {
    const { username, password } = await req.json();

    // Reject oversized inputs
    if (typeof username !== "string" || typeof password !== "string" ||
        username.length > 100 || password.length > 200) {
      return Response.json({ error: "Invalid input" }, { status: 400 });
    }

    // Check MongoDB first (profile page may have updated credentials)
    let expectedUser = (process.env.ADMIN_USERNAME ?? "").trim();
    let expectedPass = (process.env.ADMIN_PASSWORD ?? "").trim();

    try {
      const client = await getClientPromise();
      const db = client.db("chaithanya_dental");
      const doc = await db.collection("admin_config").findOne({ key: "credentials" });
      if (doc?.username) expectedUser = (doc.username as string).trim();
      if (doc?.password) expectedPass = (doc.password as string).trim();
    } catch {
      // Fall back to env vars if DB unavailable
    }

    const secret = (process.env.ADMIN_SECRET ?? "").trim();

    if (username.trim() === expectedUser && password.trim() === expectedPass) {
      clearAttempts(ip);
      return Response.json({ success: true, token: secret });
    }

    return Response.json({ error: "Invalid username or password" }, { status: 401 });
  } catch {
    return Response.json({ error: "Bad request" }, { status: 400 });
  }
}
