import { createClient } from "@supabase/supabase-js";
import { randomBytes } from "node:crypto";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const { email } = await request.json();
    const normalized = String(email || "").trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized) || normalized.length > 254) {
      return Response.json({ error: "Enter a valid email address." }, { status: 400 });
    }

    if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      throw new Error("Supabase is not configured.");
    }

    const db = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
    const { error } = await db.from("subscribers").insert({
      email: normalized,
      unsubscribe_token: randomBytes(32).toString("hex"),
      active: true,
    });

    // If someone signs up again after opting out, reactivate their existing row.
    if (error?.code === "23505") {
      const { error: updateError } = await db
        .from("subscribers")
        .update({ active: true })
        .eq("email", normalized);
      if (updateError) throw updateError;
    }
    if (error) throw error;

    return Response.json({ message: "You're on the list. I'll write when something new is published." });
  } catch (err) {
    console.error("Subscription error:", err);
    return Response.json({ error: "Something went wrong. Please try again later." }, { status: 500 });
  }
}