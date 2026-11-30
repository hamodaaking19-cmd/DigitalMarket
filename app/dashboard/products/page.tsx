import Metadata from "@/layout";
import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { v4 as uuidv4 } from "uuid";

export const metadata: Metadata = {
  title: "JAHEZ - Product Management",
  description: "Manage products in the marketplace",
};

export default function ProductManagementPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "29",
    currency: "USD" as "USD" | "EUR" | "GBP" | "JOD",
    category: "" as string,
    tags: [] as string[],
    isFeatured: false,
    isDigital: true,
  });
  const [categories, setCategories] = useState<any[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Load products and categories on mount
  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = useCallback(async () => {
    const { data, error } = await supabase
      .from("products")
      .select(`
        *,
        product_categories (*),
        profiles (*)
      `)
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
    } else {
      setProducts(data || []);
    }
    setLoading(false);
  }, []);

  const fetchCategories = useCallback(async () => {
    const { data, error } = await supabase
      .from("product_categories")
      .select("*")
      .eq("is_active", true)
      .order("order_index");

    if (error) {
      setError(error.message);
    } else {
      setCategories(data || []);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      const { data: product, error } = await supabase
        .from("products")
        .insert({
          ...form,
          seller_id: (await supabase.auth.getSession()).data.session?.user?.id,
          id: uuidv4(),
          created_at: new Date().toISOString(),
        })
        .select()
        .single();

      if (error) throw error;
      setForm({
        title: "",
        description: "",
        price: "29",
        currency: "USD",
        category: "",
        tags: [],
        isFeatured: false,
        isDigital: true,
      });
      fetchProducts();
      // Reset upload state
      setUploadProgress(0);
    } catch (err: any) {
      setError(err.message || "Failed to create product");
    }
  };

  const handleCategorySelect = (categoryId: string) => {
    setForm((prev) => ({
      ...prev,
      category: categoryId,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    uploadFile(files[0]);
  };

  const uploadFile = async (file: File) => {
    const filePath = `products/${uuidv4()}-${file.name.replace(/\s+/g, "_")}`;
    const { error: uploadError } = await supabase.storage
      .from("product-files")
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      setError(uploadError.message);
      setUploading(false);
      return;
    }

    // Get the public URL
    const {
      data: { publicURL },
    } = supabase.storage.from("product-files").getPublicUrl(filePath);

    // Insert file record
    const { error: fileError } = await supabase.from("product_files").insert({
      product_id: "", // Will be updated after product creation
      storage_path: filePath,
      file_name: file.name,
      mime_type: file.type,
      is_password_protected: false,
    });

    if (fileError) {
      setError(fileError.message);
      setUploading(false);
      return;
    }

    setUploadProgress(100);
    setUploading(false);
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
                  strokeWidth={4"
                  d="M12 4a4 4 0 00-4 4v.5c0 .246.198.5 .436.5h.5a4.5 4.5 0 010 1H5.936c.307 0 .52.25.48.5l-.283 2.016A11.033 11.033 0 013 15.5V19a4 4 0 004 4h6a4 4 0 004-4v-.5a4.5 4.5 0 011.664-.328l2.88-4A11.026 11.026 0 0121 12a11.026 11.026 0 01-7.732-3.728-5.002 5.002 0 00-4.519 1.268l2.88 4z"
                />
              </svg>
            </div>
            <p className="text-muted-foreground">Loading products...</p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-card p-8 rounded-lg border border-border">
          <Metadata title="JAHEZ - Add Product" />

          {/* Form Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              {"Editing Product"} . . . {(form.title ? form.title : "Add New Product")}
            </h2>

            {error && (
              <div className="mb-4 p-3 rounded bg-red-100 text-red-800 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Product Title
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, title: e.target.value }))
                  }
                  required
                  className="w-full rounded-lg border-border py-3 px-4 focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Enter product title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Description
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, description: e.target.value }))
                  }
                  rows={3}
                  className="w-full rounded-lg border-border py-3 px-4 focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                  placeholder="Describe your product"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Price
                  </label>
                  <input
                    type="number"
                    value={form.price}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, price: e.target.value }))
                    }
                    min="0"
                    step="0.01"
                    className="w-full rounded-lg border-border py-3 px-4 focus:ring-2 focus:ring-primary focus-border-transparent"
                    placeholder="29"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Currency
                  </label>
                  <select
                    value={form.currency}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, currency: e.target.value as any }))
                    }
                    className="w-full rounded-lg border-border py-3 px-4 focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="USD">USD - US Dollar</option>
                    <option value="EUR">EUR - Euro</option>
                    <option value="GBP">GBP - British Pound</option>
                    <option value="JOD">JOD - Jordanian Dinar</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Category
                </label>
                <select
                  value={form.category || ""}
                  onChange={(e) => handleCategorySelect(e.target.value)}
                  className="w-full rounded-lg border-border py-3 px-4 focus:ring-2 focus:ring-primary focus:border-transparent"
                  disabled={categories.length === 0}
                >
                  <option value="">Select a category</option>
                  {categories.map((cat: any) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Tags (comma-separated)
                </label>
                <input
                  type="text"
                  value={form.tags.join(", ")}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      tags: e.target
                        .value
                        .split(",")
                        .map((t: string) => t.trim())
                        .filter((t: string) => t.length > 0),
                    }))
                  }
                  className="w-full rounded-lg border-border py-3 px-4 focus:ring-2 focus:ring-primary focus-border-transparent"
                  placeholder="template, resume, design, etc"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Is Featured
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isFeatured}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, isFeatured: e.target.checked }))
                      }
                      className="rounded border-primary"
                    />
                    <span className="text-sm text-muted-foreground">Featured product</span>
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Is Digital
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isDigital}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, isDigital: e.target.checked }))
                      }
                      className="rounded border-primary"
                    />
                    <span className="text-sm text-muted-foreground">Digital download</span>
                  </label>
                </div>
              </div>

              {/* File Upload Section */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Product File
                </label>
                <div className="border rounded-lg p-4 cursor-pointer hover:border-primary transition-colors"
                  onClick={() => document.getElementById("file-upload")?.click()}
                  ref={(ref) => {
                    if (ref) ref.addEventListener("click", () => document.getElementById("file-upload")?.click());
                  }}
                >
                  {form.title ? (
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5z" />
                      </svg>
                      <span>Upload file</span>
                    </div>
                  ) : (
                    <span className="text-sm text-muted-foreground">No file selected</span>
                  )}
                </div>
                <input
                  id="file-upload"
                  type="file"
                  style={{ display: "none" }}
                  onChange={handleFileChange}
                  accept=".pdf,.zip,.doc,.docx,.jpg,.png,.mov,.mp4"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-primary px-4 py-3 text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity"
                disabled={uploading}
              >
                {uploading ? "Uploading..." : "Create Product"}
              </button>
            </form>
          </div>
        </div>
      </main>
