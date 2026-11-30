import Metadata from "@/layout";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "JAHEZ - Cart",
  description: "Your shopping cart",
};

export default function CartPage() {
  const [items, setItems] = useState<(string | undefined)[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<string | null>(null);

  // Get current user
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user?.id) {
        setUser(session.user.id);
      }
    });
  }, []);

  // Load cart from localStorage or session
  useEffect(() => {
    const stored = typeof window !== "undefined" ? localStorage.getItem("jahez_cart") : null;
    if (stored) {
      setItems(JSON.parse(stored));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (items.length > 0) {
      localStorage.setItem("jahez_cart", JSON.stringify(items));
    }
  }, [items]);

  const addToCart = (productId: string) => {
    setItems((prev) => {
      if (prev.includes(productId)) return prev;
      return [...prev, productId];
    });
  };

  const removeFromCart = (productId: string) => {
    setItems((prev) => prev.filter((id) => id !== productId));
  };

  const clearCart = () => {
    setItems([]);
  };

  const total = items.reduce((sum, productId) => {
    // In a real app, we'd fetch product details to get the price
    return sum + 29; // Default price for demo
  }, 0);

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
                  strokeWidth={4"
                  d="M12 4a4 4 0 00-4 4v.5c0 .246.198.5 .436.5h.5a4.5 4.5 0 010 1H5.936c.307 0 .52.25.48.5l-.283 2.016A11.033 11.033 0 013 15.5V19a4 4 0 004 4h6a4 4 0 004-4v-.5a4.5 4.5 0 011.664-.328l2.88-4A11.026 11.026 0 0121 12a11.026 11.026 0 01-7.732-3.728-5.002 5.002 0 00-4.519 1.268l2.88 4z"
                />
              </svg>
            </div>
            <p className="text-muted-foreground">Loading cart...</p>
          </div>
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-background p-4">
        <div className="max-w-md mx-auto flex items-center justify-center h-screen">
          <p className="text-muted-foreground">
            Please <a href="/login" className="text-primary hover underline">log in</a> to view your cart.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background p-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-card p-8 rounded-lg border border-border">
          {items.length === 0 ? (
            <p className="text-muted-foreground text-center">
              Your cart is empty
            </p>
          ) : (
            <div className="space-y-4">
              {items.map((productId, index) => (
                <div
                  key={index}
                  className="p-4 bg-primary/5 rounded-lg border border-primary"
                >
                  <p className="text-sm text-muted-foreground">Product {productId}</p>
                  <button
                    onClick={() => removeFromCart(productId)}
                    className="text-sm text-primary hover underline"
                  >
                    Remove
                  </button>
                </div>
              ))}
              <div className="pt-4 border-t border-border">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Total</span>
                  <span className="font-bold text-primary">${total}</span>
                </div>
                <button
                  onClick={() => window.location.href = "/checkout"}
                  className="w-full rounded-lg bg-primary px-4 py-3 text-primary-foreground font-medium hover:opacity-90 transition-opacity"
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </main>
  );
}