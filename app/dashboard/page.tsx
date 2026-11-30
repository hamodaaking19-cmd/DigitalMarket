import Metadata from "@/layout";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "JAHEZ - Admin Dashboard",
  description: "Admin dashboard for managing the marketplace",
};

export default function AdminDashboard() {
  const [users, setUsers] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<string | null>(null);

  // Check if user is admin
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user?.id) {
        setUser(session.user.id);

        // Check if user is admin
        const { data: admin } = supabase
          .from("admin_users")
          .select("*")
          .eq("id", session.user.id)
          .single();

        if (!admin?.is_active) {
          // Not an admin, redirect to home
          window.location.href = "/";
        }
      }
    });
  }, []);

  // Fetch dashboard data
  useEffect(() => {
    if (!user) return;

    // Fetch users count
    supabase
      .from("users")
      .select("*", { count: "exact" })
      .then(({ count, error }) => {
        if (!error) setUsers([]);
      });

    // Fetch products
    supabase
      .from("products")
      .select(`
        *,
        product_categories (*),
        profiles (*)
      `)
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (!error) setProducts(data || []);
      });

    // Fetch orders
    supabase
      .from("orders")
      .select(`
        *,
        profiles (*),
        order_items (*)
      `)
      .order("created_at", { ascending: false })
      .limit(20)
      .then(({ data, error }) => {
        if (!error) setOrders(data || []);
      });

    setLoading(false);
  }, [user]);

  if (loading || !user) {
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
            <p className="text-muted-foreground">Loading dashboard...</p>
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
            Please <a href="/login" className="text-primary hover underline">log in</a> as an administrator.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background p-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-card p-8 rounded-lg border border-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Stats Cards */}
            <div className="rounded-lg border border-border p-6 bg-card">
              <div className="text-3xl font-bold text-primary mb-2">
                {users?.length || 0}
              </div>
              <p className="text-sm text-muted-foreground">Total Users</p>
            </div>
            <div className="rounded-lg border border-border p-6 bg-card">
              <div className="text-3xl font-bold text-success mb-2">
                {products?.length || 0}
              </div>
              <p className="text-sm text-muted-foreground">Total Products</p>
            </div>
            <div className="rounded-lg border border-border p-6 bg-card">
              <div className="text-3xl font-bold text-primary mb-2">
                {orders?.length || 0}
              </div>
              <p className="text-sm text-muted-foreground">Total Orders</p>
            </div>
          </div>

          {/* Recent Activity Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
            {/* Recent Products */}
            <div className="rounded-lg border border-border p-6 bg-card">
              <h3 className="text-xl font-medium text-foreground mb-4">Recent Products</h3>
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {products.slice(0, 5).map((product: any) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between p-3 rounded-lg border-border"
                  >
                    <div>
                      <p className="font-medium truncate">{product.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {product.created_at?.split('T')[0]}
                      </p>
                    </div>
                    <span className="text-sm text-primary">{product.sale_count || 0} sales</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Orders */}
            <div className="rounded-lg border border-border p-6 bg-card">
              <h3 className="text-xl font-medium text-foreground mb-4">Recent Orders</h3>
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {orders.slice(0, 5).map((order: any) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between p-3 rounded-lg border-border"
                  >
                    <div>
                      <p className="font-medium">Order #{order.id}</p>
                      <p className="text-xs text-muted-foreground">
                        {order.created_at?.split('T')[0]}
                      </p>
                    </div>
                    <span className="text-sm font-bold text-primary">
                      ${order.total_amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </main>
  );
}