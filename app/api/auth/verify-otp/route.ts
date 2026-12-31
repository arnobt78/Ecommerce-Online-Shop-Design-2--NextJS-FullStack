// POST /api/auth/verify-otp
// Compares the submitted code with User.otp, then clears the OTP on success.
import { db } from "@/lib/db";

export async function POST(req: Request) {
  const body = await req.json();
  const { email, otp } = body;
  if (!email || !otp) {
    return new Response(JSON.stringify({ error: "Email and OTP are required." }), { status: 400 });
  }

  // Find user
  const user = await db.orm.public.User.where({ email }).first();
  if (!user || user.otp !== otp) {
    return new Response(JSON.stringify({ error: "Invalid OTP or email." }), { status: 401 });
  }

  // Clear OTP after successful login
  await db.orm.public.User.where({ email }).updateFirst({ otp: null });

  // Optionally, update subscription status here if needed

  // Return success and user info
  return new Response(JSON.stringify({ success: true, user: { id: user.id, email: user.email } }), { status: 200 });
}
