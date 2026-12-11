import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const SESSION_COOKIE = "attendance_session";
const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function getPin(): string {
  return process.env.ADMIN_PIN || "1234";
}

export async function verifyPin(pin: string): Promise<boolean> {
  return pin === getPin();
}

export async function createSession(): Promise<void> {
  const token = Buffer.from(`authenticated:${Date.now()}`).toString("base64");
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_MAX_AGE,
    path: "/",
  });
}

export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE);
  return !!session?.value;
}

export async function requireAuth(): Promise<void> {
  const authed = await isAuthenticated();
  if (!authed) redirect("/login");
}

export async function logout(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}
