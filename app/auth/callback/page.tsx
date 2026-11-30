import { createClient } from "@/lib/supabase";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const supabase = createClient();
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      // Redirect to home or dashboard after successful auth
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  // If there's an error, show it
  return NextResponse.redirect(new URL("/login", request.url));
}