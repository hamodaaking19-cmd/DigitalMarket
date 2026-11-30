import Metadata from "@/layout";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "JAHEZ - Checkout",
  description: "Complete your purchase",
};

export default function CheckoutPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean | null>(null);

  const handlePurchase = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      // Create a payment intent with Stripe
      const { data, error: paymentError } = await supabase.functions
        .invoke("create-payment-intent", {
          body: {
            amount: 2900, // $29.00 in cents
            currency: "usd",
            metadata: {
              userId: (await supabase.auth.getSession()).data.session?.user?.id,
            },
          },
        });

      if (paymentError) throw paymentError;

      // Redirect to Stripe Checkout
      const { url } = data;
      if (url) {
        window.location.href = url;
      } else {
        throw new Error("No checkout URL received");
      }
    } catch (err: any) {
      setError(err.message || "Payment failed. Please try again.");
    } finally {
      setLoading(false);
    }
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
            <p className="text-muted-foreground">Processing payment...</p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background p-4">
      <div className="max-w-md mx-auto">
        <div className="bg-card p-8 rounded-lg border border-border max-w-md w-full">
          {success ? (
            <div className="p-6 text-center">
              <svg className="w-12 h-12 text-green-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
              </svg>
              <h3 className="text-xl font-bold text-foreground mb-2">Payment Successful!</h3>
              <p className="text-muted-foreground">
                Your purchase has been completed successfully. You can download your files from your account.
              </p>
              <button
                onClick={() => window.history.back()}
                className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 mt-4"
              >
                Go to Dashboard
              </button>
            </div>
          ) : (
            <form onSubmit={handlePurchase} className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
                Checkout
              </h2>

              {error && (
                <div className="mb-4 p-3 rounded bg-red-100 text-red-800 text-sm">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Total Amount
                </label>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-primary">$29</span>
                  <span className="text-sm text-muted-foreground">USD</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  1 item • 30 days access
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-primary px-4 py-3 text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {loading ? "Processing..." : "Pay Now"}
              </button>
            </form>
          )}
        </div>
      </main>
    </main>
  );
}