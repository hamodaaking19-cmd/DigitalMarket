import Metadata from "./layout";

export const metadata: Metadata = {
  title: "JAHEZ - Digital Products Marketplace",
  description: "Global marketplace for digital products",
};

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background p-4">
      <section className="max-w-7xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
          Welcome to JAHEZ
        </h1>
        <p className="text-lg text-muted-foreground mb-8">
          The global marketplace for digital products — templates, files, templates,
          and educational content.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard
            title="Digital Templates"
            description="CV templates, business templates, and more"
            href="/store"
          />
          <FeatureCard
            title="Product Files"
            description="Excel files, PDFs, and multimedia content"
            href="/store"
          />
          <FeatureCard
            title="AI Products"
            description="Artificial intelligence tools and templates"
            href="/store"
          />
        </div>
      </section>
    </main>
  );
}

interface FeatureCardProps {
  title: string;
  description: string;
  href?: string;
}

function FeatureCard({ title, description, href }: FeatureCardProps) {
  return (
    <div
      className="group rounded-lg border p-6 hover:shadow-lg transition-shadow duration-300 border-border"
      onClick={href && () => window.location.href = href}
    >
      <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
        {title}
      </h3>
      <p className="text-muted-foreground line-clamp-2">{description}</p>
      <svg className="w-6 h-6 mt-4 inline-transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5z" />
      </svg>
    </div>
  );
}