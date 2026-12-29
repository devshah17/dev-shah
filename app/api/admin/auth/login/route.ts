import { adminLoginSchema } from "@/lib/validation/admin-schemas";
import {
  ADMIN_COOKIE_NAME,
  buildSessionCookieOptions,
  createSessionToken,
  isAdminAuthConfigured,
  verifyAdminCredentials,
} from "@/lib/server/admin-auth";
import {
  checkRateLimit,
  getClientIdentifier,
  noStoreJson,
  readJsonWithLimit,
} from "@/lib/server/api-helpers";

const RATE_LIMIT_MAX = 8;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_BODY_BYTES = 4 * 1024;

export async function POST(request: Request) {
  if (!isAdminAuthConfigured()) {
    return noStoreJson(
      {
        ok: false,
        error:
          "Admin auth is not configured yet. Add ADMIN_PASSWORD (and optionally ADMIN_EMAIL, ADMIN_SESSION_SECRET) to your .env file.",
      },
      503,
    );
  }

  const clientId = getClientIdentifier(request);
  const limit = checkRateLimit(`admin-login:${clientId}`, RATE_LIMIT_MAX, RATE_LIMIT_WINDOW_MS);
  if (!limit.allowed) {
    return noStoreJson(
      {
        ok: false,
        error: "Too many login attempts. Please wait a few minutes and try again.",
      },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  const body = await readJsonWithLimit(request, MAX_BODY_BYTES);
  if (!body.ok) {
    return noStoreJson({ ok: false, error: body.error }, body.status);
  }

  const parsed = adminLoginSchema.safeParse(body.data);
  if (!parsed.success) {
    return noStoreJson(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Invalid login details.",
      },
      400,
    );
  }

  if (!verifyAdminCredentials(parsed.data.email, parsed.data.password)) {
    return noStoreJson({ ok: false, error: "Invalid email or password." }, 401);
  }

  const token = createSessionToken(parsed.data.email);
  const response = noStoreJson({
    ok: true,
    user: { email: parsed.data.email.trim().toLowerCase() },
  });

  const opts = buildSessionCookieOptions();
  const parts = [
    `${ADMIN_COOKIE_NAME}=${token}`,
    `Path=${opts.path}`,
    `Max-Age=${opts.maxAge}`,
    `SameSite=Lax`,
    "HttpOnly",
  ];
  if (opts.secure) parts.push("Secure");
  response.headers.append("Set-Cookie", parts.join("; "));

  return response;
}
