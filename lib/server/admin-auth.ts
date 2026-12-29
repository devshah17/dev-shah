import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { noStoreJson } from "@/lib/server/api-helpers";

export const ADMIN_COOKIE_NAME = "ds_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface AdminSession {
  email: string;
  exp: number;
}

function getConfiguredEmail(): string | null {
  const email = process.env.ADMIN_EMAIL?.trim() || process.env.GMAIL_USER?.trim();
  return email ? email.toLowerCase() : null;
}

function getConfiguredPassword(): string | null {
  const password = process.env.ADMIN_PASSWORD;
  return password && password.length > 0 ? password : null;
}

function getSigningSecret(): string | null {
  const explicit = process.env.ADMIN_SESSION_SECRET?.trim();
  if (explicit && explicit.length >= 16) return explicit;
  const password = getConfiguredPassword();
  if (!password) return null;
  return createHash("sha256").update(`ds-admin-session-key:${password}`).digest("hex");
}

export function isAdminAuthConfigured(): boolean {
  return Boolean(getConfiguredEmail() && getConfiguredPassword() && getSigningSecret());
}

export function getExpectedAdminEmail(): string | null {
  return getConfiguredEmail();
}

function safeEqualString(a: string, b: string): boolean {
  const hashA = createHash("sha256").update(a).digest();
  const hashB = createHash("sha256").update(b).digest();
  return timingSafeEqual(hashA, hashB);
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  const expectedEmail = getConfiguredEmail();
  const expectedPassword = getConfiguredPassword();
  if (!expectedEmail || !expectedPassword) return false;

  const emailMatch = safeEqualString(email.trim().toLowerCase(), expectedEmail);
  const passwordMatch = safeEqualString(password, expectedPassword);
  return emailMatch && passwordMatch;
}

function signPayload(payloadB64: string, secret: string): string {
  return createHmac("sha256", secret).update(payloadB64).digest("base64url");
}

export function createSessionToken(email: string): string {
  const secret = getSigningSecret();
  if (!secret) {
    throw new Error("Admin authentication is not configured.");
  }

  const payload: AdminSession = {
    email: email.trim().toLowerCase(),
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const signature = signPayload(payloadB64, secret);
  return `${payloadB64}.${signature}`;
}

export function verifySessionToken(token: string | undefined): AdminSession | null {
  if (!token) return null;
  const secret = getSigningSecret();
  if (!secret) return null;

  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, providedSig] = parts;
  if (!payloadB64 || !providedSig) return null;

  const expectedSig = signPayload(payloadB64, secret);
  const bufA = Buffer.from(providedSig, "utf8");
  const bufB = Buffer.from(expectedSig, "utf8");
  if (bufA.length !== bufB.length || !timingSafeEqual(bufA, bufB)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8")) as Partial<AdminSession>;
    if (
      typeof parsed.email !== "string" ||
      typeof parsed.exp !== "number" ||
      parsed.exp <= Math.floor(Date.now() / 1000)
    ) {
      return null;
    }
    return { email: parsed.email, exp: parsed.exp };
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export async function requireAdminApi(): Promise<
  { ok: true; session: AdminSession } | { ok: false; response: Response }
> {
  if (!isAdminAuthConfigured()) {
    return {
      ok: false,
      response: noStoreJson(
        {
          ok: false,
          error: "Admin authentication is not configured. Set ADMIN_PASSWORD (and optionally ADMIN_EMAIL, ADMIN_SESSION_SECRET) in .env.",
        },
        503,
      ),
    };
  }

  const session = await getAdminSession();
  if (!session) {
    return {
      ok: false,
      response: noStoreJson({ ok: false, error: "Unauthorized. Please sign in." }, 401),
    };
  }

  return { ok: true, session };
}

export function buildSessionCookieOptions(maxAge = SESSION_TTL_SECONDS) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge,
  };
}
