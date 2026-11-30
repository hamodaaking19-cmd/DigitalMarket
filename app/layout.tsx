import "./globals.css";

export const metadata = {
  title: "JAHEZ - Digital Products Marketplace",
  description: "Global marketplace for digital products",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-background text-foreground font-sans antialiased">
        {children}
      </body>
    </html>
  );
}