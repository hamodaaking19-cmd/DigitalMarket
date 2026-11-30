import Metadata from "@/layout";
import React from "react";
import React from "react";

export const metadata: Metadata = {
  title: "JAHEZ - Product Details",
  description: "Digital product details page",
};

export default async function ProductPage({
  params,
}: {
  params: { id: string };
}) {
  // Fetch product from Supabase
  const { data: product, error } = await supabase
    .from("products")
    .select(`
      *,
      product_categories (*),
      product_images (*)
    `)
    .eq("id", params.id)
    .single();

  if (error) {
    return <p className="text-error">Product not found</p>;
  }

  return (
    <main className="min-h-screen bg-background p-4">
      <section className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div>
            <div className="rounded-lg border border-border bg-card overflow-hidden">
              <img
                src={product.preview_image || "/placeholder-product.jpg"}
                alt={product.title}
                className="w-full h-64 object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                {product.product_images.map((img: any, index: number) => (
                  <button
                    key={index}
                    className={`rounded-full border ${
                      index === 0 ? 'border-primary' : 'border-transparent'
                    } w-8 h-8`}
                  >
                    <img
                      src={img.url}
                      alt={img.alt_text || "Thumbnail"}
                      className="w-full h-full object-cover rounded"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Main Product Image Carousel */}
            <div className="mt-6">
              <div className="grid grid-cols-3 gap-2">
                {product.product_images.map((img: any, index: number) => (
                  <img
                    key={index}
                    src={img.url}
                    alt={img.alt_text || "Product image"}
                    className={`
                      rounded-lg cursor-pointer ${
                        index === 0 ? 'border-2 border-primary' : 'opacity-50'
                      } transition-opacity
                    `}
                    onClick={() => setMainImage(img.url)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">
              {product.title}
            </h1>
            <div className="flex items-center gap-2 mb-4">
              {product.rating ? (
                <div className="flex">
                  {Array(5)
                    .fill(0)
                    .map((_, i) => (
                      <svg
                        key={i}
                        className={`w-4 h-4 text-yellow-500 ${
                          i < product.rating ? 'fill' : 'stroke'
                        }`}
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2c-5.523 0-10 4.477-10 10s4.477 10 10 10 10-4.477 10-10-4.477-10-10 10zm0-2c-6.636 0-12 5.363-12 12s5.363 12 12 12 12-5.363-12-12-5.363-12-12-12zm.978 11.432l1.152-.696.009.006-2.676 1.355.828 2.627.017.007-2.956-1.293-.938 2.535.006-.008-2.866-1.268 2.762.013.006-3.067-1.328 1.034 2.685.015.005.003-2.989-1.308-.974 2.562.003-.006 2.742-1.195.955 2.438.004-.005-.006 2.658-1.168.92 2.35.004-.004-2.739-1.188.942 2.3.004-.004 2.636-1.157.912 2.227.005-.004-2.691-1.168.872 2.156.004-.004-2.612-1.145.853 2.1.004-.003-2.546-1.123.816 2.034.005-.003-2.477-1.101.757 1.961.004-.003-2.399-1.066.694 1.893.004-.003-2.326-1.028.625 1.826.003-.003-2.266-.985.56 1.766.004-.003-2.213-.952.504 1.71.004-.003-2.167-.923.456 1.66.004-.003-2.125-.892.405 1.614.004-.003-2.086-.865.362 1.573.003-.003-2.05-.842.316 1.538.004-.003-2.02-.822.273 1.508.004-.003-1.99-.799.241 1.48.003-.003-1.96-.78.208 1.46.003-.003-1.93-.766.183 1.44.004-.003-1.91-.754.161 1.42.003-.003-1.89-.744.145 1.41.003-.003-1.88-.735.129 1.4.004-.003-1.86-.727.115 1.39.003-.003-1.84-.718.103 1.37.004-.003-1.82-.71.091 1.36.005-.003-1.8-.7.075 1.35.004-.003-1.78-.688.062 1.34.004-.003-1.76-.675.053 1.33.004-.003-1.74-.67.044 1.32.004-.003-1.72-.66.038 1.31.004-.003-1.7-.656.03 1.3.004-.003-1.68-.654.019 1.28.004-.003-1.66-.65.011 1.27.004-.003-1.64-.643.006 1.25.004-.003-1.62-.634.003 1.23.004-.003-1.6-.63.002 1.22.004-.003-1.59-.626-.001 1.2.003-.003 1.18-.622.001 1.16-.615.002 1.14-.608.003 1.12-.599.003 1.11-.592.004 1.09-.585.004 1.07-.578.005 1.06-.571.005 1.05-.564.005 1.03-.557.005 1.02-.55.005 1.01-.543.005 1-.536.005 .67-.529.005 .34-.52.005-.003-.33-.52.005-.68.005-.34.005-.68.005-.68 0-.34-.005-.68-.005-.68-.005 0-.34-.005-.68-.005-.68-.005 0-.34.005-.68.005-.68 0 0 .34-.005.68-.005.68 0 0 .34.005.68.005.68.005zm-2 4a2 2 0 100-4 2 2 0 000 4zm4.596-4.596a2.121 2.121 0 013 3L15.76 9l1.406 1.406a2.121 2.121 0 01-3 3L12 12.75l-1.995 1.995a2.121 2.121 0 01-3-3l1.006-1.006A2.121 2.121 0 0116.596 7.404z" />
                      </svg>
                    ))}
                  />
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No ratings yet</p>
              )}
            </div>
            <p className="text-lg font-medium mt-2 text-foreground">
              {product.description || "No description available"}
            </p>

            {/* Price and Purchase Button */}
            <div className="mt-6 p-4 bg-card rounded-lg border border-border">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-primary">
                  {product.price} {product.currency}
                </span>
                {product.discount_price && (
                  <span className="text-sm line-through text-muted-foreground">
                    ${product.discount_price}
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                {product.download_count || 0} downloads sold
              </p>
              <button
                className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>
            </div>

            {/* Product Info */}
            <div className="mt-8 pt-8 border-t border-border">
              <h3 className="text-xl font-medium text-foreground mb-4">Product Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Category</p>
                  <p className="font-medium">{product.product_categories?.name || "Uncategorized"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Downloads</p>
                  <p className="font-medium">{product.download_count || 0}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Sales</p>
                  <p className="font-medium">{product.sale_count || 0}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Rating</p>
                  <p className="font-medium">
                    {product.rating ? `${product.rating}/5` : "No ratings"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

// State for image carousel
const [mainImage, setMainImage] = React.useState<string | null>(null);
const [cart, setCart] = React.useState<(string | undefined)[]>([]);
const [isInCart, setIsInCart] = React.useState<boolean>(false);

async function addToCart(product: any) {
  // Add to cart logic
  setIsInCart(true);
  setCart((prev) => [...prev, product.id]);

  // Show success message
  const originalText = document.querySelector('button[class*="bg-primary"]')?.textContent;
  document.querySelector('button[class*="bg-primary"]')?.setAttribute('disabled', 'true');
  document.querySelector('button[class*="bg-primary"]')?.textContent = "Added!";

  setTimeout(() => {
    document.querySelector('button[class*="bg-primary"]')?.removeAttribute('disabled');
    document.querySelector('button[class*="bg-primary"]')?.textContent = originalText || "Add to Cart";
    setIsInCart(false);
  }, 2000);
}