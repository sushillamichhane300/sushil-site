import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

function sign(value: string) {
  return createHmac("sha256", process.env.ADMIN_PASSWORD || "")
    .update(value)
    .digest("hex");
}

export function same(a: string, b: string) {
  return timingSafeEqual(Buffer.from(sign(a)), Buffer.from(sign(b)));
}

export function createToken() {
  const expires = String(Date.now() + 8 * 60 * 60 * 1000);
  return `${expires}.${sign(expires)}`;
}

export async function isAdmin() {
  const token = (await cookies()).get("admin")?.value || "";
  const [expires, signature] = token.split(".");
  if (!process.env.ADMIN_PASSWORD || !signature) return false;
  return Number(expires) > Date.now() && same(signature, sign(expires));
}
