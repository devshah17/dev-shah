import { noStoreJson } from "@/lib/server/api-helpers";

export function GET() {
  return noStoreJson({
    ok: true,
    status: "healthy",
  });
}
