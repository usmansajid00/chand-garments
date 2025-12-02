import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

// Using existing images as placeholders for gallery
const GALLERY_ITEMS = [
  { src: "/images/products/kids/cover.png", category: "Kids" },
  { src: "/images/products/teens/cover.png", category: "Teens" },
  { src: "/images/products/ladies/cover.png", category: "Ladies" },
  { src: "/images/products/summer/cover.png", category: "Summer" },
  { src: "/images/products/winter/cover.png", category: "Winter" },
  { src: "/images/products/kids/cover.png", category: "Kids" },
  { src: "/images/products/teens/cover.png", category: "Teens" },
  { src: "/images/products/ladies/cover.png", category: "Ladies" },
];

export default function GalleryPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-16 container">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold uppercase tracking-tight mb-4">
            All Products — One Place
          </h1>
          <p className="text-lg text-muted-foreground">
            Browse our complete range of clothing items from all categories.
          </p>
        </div>

        {/* Filters (Visual only for now as per simple requirement) */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {["All", "Kids", "Teens", "Ladies", "Summer", "Winter"].map(
            (filter) => (
              <Button
                key={filter}
                variant={filter === "All" ? "default" : "outline"}
                size="sm">
                {filter}
              </Button>
            )
          )}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {GALLERY_ITEMS.map((item, index) => (
            <div
              key={index}
              className="relative aspect-[3/4] overflow-hidden rounded-lg group bg-muted">
              <Image
                src={item.src}
                alt={`Gallery Item ${index + 1}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-bold">{item.category}</span>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
