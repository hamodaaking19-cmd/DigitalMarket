'use client';
import Metadata from "@/layout";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "JAHEZ - Forgot Password",
  description: "Reset your JAHEZ password",
};

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${process.env.NEXT_PUBLIC_URL || "http://localhost:3000"}/auth/callback`,
    });

    if (error) {
      setError(error.message);
    } else {
      setSent(true);
    }
  };

  if (sent) {
    return (
      <main className="min-h-screen bg-background p-4">
        <div className="max-w-md mx-auto flex items-center justify-center h-screen">
          <div className="text-center">
            <div className="mb-6">
              <svg className="w-12 h-12 text-primary mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
              </svg>
              <h3 className="text-xl font-bold text-foreground mb-2">Email Sent</h3>
              <p className="text-muted-foreground">
                We've sent a password reset link to your email address. Please check your inbox.
              </p>
            </div>
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              Go to login page
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background p-4">
      <div className="max-w-md mx-auto">
        <div className="bg-card p-8 rounded-lg border border-border max-w-md w-full">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
            Forgot Password
          </h2>

          {error && (
            <div className="mb-4 p-3 rounded bg-red-100 text-red-800 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-lg border-border py-3 px-4 focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="john.doe@example.com"
              />
            </div>

            <button
              type="submit"
              disabled={sent}
              className="w-full rounded-lg bg-primary px-4 py-3 text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity"
            >
              {sent ? "Email Sent" : "Send Reset Link"}
            </button>
          </form>

          <p className="mt-6 text-sm text-muted-foreground text-center">
            Remember your password? <a href="/login" className="text-primary hover underline">Sign In</a>
          </p>
        </div>
      </div>
    </main>
  );
}