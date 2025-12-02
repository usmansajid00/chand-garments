import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

const CATEGORIES = [
  "Cotton T-shirts",
  "Shorts",
  "Summer frocks",
  "Lawn suits",
  "Lightweight baby wear",
];

export default function SummerCollectionPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <div className="relative h-[300px] w-full bg-muted">
          <Image
            src="/images/products/summer/cover.png"
            alt="Summer Collection"
            fill
            className="object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <div className="text-center text-white p-4">
              <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tight mb-4">
                Summer Collection
              </h1>
              <p className="text-lg md:text-xl max-w-2xl mx-auto">
                Stay cool this summer with our fresh and breathable clothing
                range.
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

          <div className="text-center py-12 bg-muted/30 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Refresh Your Wardrobe?
            </h3>
            <p className="mb-8 text-muted-foreground">
              Explore our latest summer arrivals today.
            </p>
            <Button size="lg" asChild>
              <Link href="/contact">Contact Us to Order</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
