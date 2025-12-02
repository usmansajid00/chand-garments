import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

const CATEGORIES = [
  "Lawn suits",
  "Printed suits",
  "Winter shawls",
  "Kurtis",
  "Casual tops",
];

export default function LadiesCollectionPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <div className="relative h-[300px] w-full bg-muted">
          <Image
            src="/images/products/ladies/cover.png"
            alt="Ladies Collection"
            fill
            className="object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <div className="text-center text-white p-4">
              <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tight mb-4">
                Ladies Wear
              </h1>
              <p className="text-lg md:text-xl max-w-2xl mx-auto">
                Style Meets Comfort. From casual daily-wear suits to lawn
                dresses and warm winter shawls.
              </p>
            </div>
          </div>
        </div>

        <div className="container py-16">
          {/* Categories */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-6">Browse by Category</h2>
            <div className="flex flex-wrap gap-4">
              {CATEGORIES.map((cat) => (
                <span
                  key={cat}
                  className="px-4 py-2 bg-secondary/20 text-secondary-foreground rounded-full text-sm font-medium">
                  {cat}
                </span>
              ))}
            </div>
          </div>

          {/* Featured Product Example */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-square rounded-lg overflow-hidden bg-muted">
              <Image
                src="/images/products/ladies/cover.png"
                alt="Lawn Printed Suit"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Lawn Printed Suit</h2>
              <div className="space-y-2">
                <p>
                  <span className="font-semibold">Fabric:</span> Premium Lawn
                </p>
              </div>
              <p className="text-lg text-muted-foreground">
                Soft, breathable, and perfect for everyday summer wear. Elegant
                prints that make you stand out.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" asChild>
                  <Link href="/contact">Call to Order</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/contact">WhatsApp Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
