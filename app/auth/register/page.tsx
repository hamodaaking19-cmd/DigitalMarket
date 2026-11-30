import Metadata from "@/layout";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "JAHEZ - Register",
  description: "Create a new JAHEZ account",
};

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Validate passwords match
    if (password !== confirmPassword) {
      setError("Passwords don't match");
      setLoading(false);
      return;
    }

    // Sign up with Supabase Auth
    const { error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
        },
        email: "public" as const,
      },
    });

    if (signUpError) {
      setError(signUpError.message);
    } else {
      // Auto-sign in after successful registration
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) {
        setError("Registration successful, but failed to sign in automatically");
      }
    }

    setLoading(false);
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-background p-4">
        <div className="max-w-md mx-auto flex items-center justify-center h-screen">
          <div className="text-center">
            <div className="spinner w-16 h-16 mx-auto mb-4">
              <svg className="w-8 h-8 text-primary animate-spin" viewBox="0 0 24 24">
                <path
                  className="opacity-75"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={4}
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12s5.373 12 12 12a8 8 0 01-8 8z"
                />
                <path
                  className="opacity-75"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={4}
                  d="M12 4a4 4 0 00-4 4v.5c0 .246.198.5 .436.5h.5a4.5 4.5 0 010 1H5.936c.307 0 .52.25.48.5l-.283 2.016A11.033 11.033 0 013 15.5V19a4 4 0 004 4h6a4 4 0 004-4v-.5a4.5 4.5 0 011.664-.328l2.88-4A11.026 11.026 0 0121 12a11.026 11.026 0 01-7.732-3.728-5.002 5.002 0 00-4.519 1.268l2.88 4z"
                />
              </svg>
            </div>
            <p className="text-muted-foreground">Creating account...</p>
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
            Create Account
          </h2>

          {error && (
            <div className="mb-4 p-3 rounded bg-red-100 text-red-800 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-lg border-border py-3 px-4 focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="John Doe"
              />
            </div>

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

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-lg border-border py-3 px-4 focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="••••••••••••••"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="w-full rounded-lg border-border py-3 px-4 focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="••••••••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-primary px-4 py-3 text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {loading ? "Creating account..." : "Sign Up"}
            </button>
          </form>

          <p className="mt-6 text-sm text-muted-foreground text-center">
            Already have an account? <a href="/login" className="text-primary hover underline">Sign In</a>
          </p>
        </div>
      </div>
    </main>
  );
}