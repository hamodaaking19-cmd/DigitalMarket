import Metadata from "@/layout";

export const metadata: Metadata = {
  title: "JAHEZ - Store",
  description: "Browse and purchase digital products",
};

export default function StorePage() {
  return (
    <main className="min-h-screen bg-background p-4">
      <section className="max-w-7xl mx-auto pb-12">
        <header className="mb-8">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
            Digital Store
          </h1>
          <p className="text-lg text-muted-foreground">
            Browse and purchase premium digital products
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Featured Products */}
          <div className="rounded-lg border border-border bg-card p-6 hover:shadow-lg transition-shadow duration-300">
            <div className="h-48 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-12 h-12 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5z" />
              </svg>
            </div>
            <h3 className="text-xl font-medium text-foreground mb-2">Premium Templates</h3>
            <p className="text-sm text-muted-foreground line-clamp-2">High-quality templates for various purposes</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm text-muted-foreground">5.0</span>
              <span className="text-xl font-bold text-primary">$29</span>
            </div>
          </div>

          <ProductCard
            title="CV Templates"
            description="Professional CV and resume templates"
            price="$19"
            href="/product/1"
          />
          <ProductCard
            title="Excel Files"
            description="Professional spreadsheets and financial templates"
            price="$29"
            href="/product/2"
          />
          <ProductCard
            title="Canva Templates"
            description="Design templates for social media and presentations"
            price="$39"
            href="/product/3"
          />
        </div>

        {/* Categories Section */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Categories</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <CategoryTag name="All Products" href="/store" />
            <CategoryTag name="CV Templates" href="/store?category=cv" />
            <CategoryTag name="Excel Files" href="/store?category=excel" />
            <CategoryTag name="Canva Templates" href="/store?category=canva" />
            <CategoryTag name="AI Products" href="/store?category=ai" />
            <CategoryTag name="Business Templates" href="/store?category=business" />
            <CategoryTag name="Education" href="/store?category=education" />
            <CategoryTag name="Productivity" href="/store?category=productivity" />
          </div>
        </section>
      </section>
    </main>
  );
}

interface ProductCardProps {
  title: string;
  description: string;
  price: string;
  href?: string;
}

function ProductCard({ title, description, price, href }: ProductCardProps) {
  return (
    <div
      className="group rounded-lg border border-border bg-card p-6 hover:shadow-lg hover:border-primary transition-shadow transition-colors duration-300"
      onClick={href && () => window.location.href = href}
    >
      <div className="h-48 bg-gradient-to-br from-primary/5 to-primary/5 rounded-lg flex items-center justify-center mb-4">
        <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5z" />
        </svg>
      </div>
      <h3 className="text-base font-medium text-foreground mb-1.5 line-clamp-2">{title}</h3>
      <p className="text-sm text-muted-foreground line-clamp-1">{description}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-xs text-muted-foreground">4.8</span>
        <span className="text-lg font-bold text-primary">{price}</span>
      </div>
    </div>
  );
}

interface CategoryTagProps {
  name: string;
  href?: string;
}

function CategoryTag({ name, href }: CategoryTagProps) {
  const active = href ? window.location.pathname.includes(href.split('?')[0]) : false;

  return (
    <button
      key={name}
      className={`
        px-3 py-1.5 text-sm rounded-full border ${
          active ? 'border-primary text-primary bg-primary/10' : 'text-muted-foreground hover:border-muted hover:text-muted-foreground'
        }
        transition-all
      `}
      onClick={href && (event: MouseEvent) => {
        event.preventDefault();
        window.location.href = href;
      }}
    >
      {name}
    </button>
  );
}