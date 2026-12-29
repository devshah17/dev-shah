import {
  ADMIN_COOKIE_NAME,
  buildSessionCookieOptions,
} from "@/lib/server/admin-auth";
import { noStoreJson } from "@/lib/server/api-helpers";

export async function POST() {
  const response = noStoreJson({ ok: true });
  const opts = buildSessionCookieOptions(0);
  const parts = [
    `${ADMIN_COOKIE_NAME}=`,
    `Path=${opts.path}`,
    "Max-Age=0",
    "SameSite=Lax",
    "HttpOnly",
  ];
  if (opts.secure) parts.push("Secure");
  response.headers.append("Set-Cookie", parts.join("; "));
  return response;
}
