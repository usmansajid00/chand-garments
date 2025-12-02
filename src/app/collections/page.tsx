import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const COLLECTIONS = [
  {
    id: "kids",
    name: "Kids Collection (0–12 Years)",
    description:
      "Soft, colorful, and comfortable clothing for everyday use — including T-shirts, frocks, shorts, trousers, shirts, and baby suits.",
    link: "/collections/kids",
    image: "/images/products/kids/cover.png",
  },
  {
    id: "teens",
    name: "Teens Collection (13–16 Years)",
    description:
      "Trendy hoodies, stylish shirts, jeans, trousers, and winter warmers designed for today's teens.",
    link: "/collections/teens",
    image: "/images/products/teens/cover.png",
  },
  {
    id: "ladies",
    name: "Ladies Collection",
    description:
      "Elegant lawn suits, casual wear, kurtis, shawls, and seasonal outfits perfect for daily wear.",
    link: "/collections/ladies",
    image: "/images/products/ladies/cover.png",
  },
  {
    id: "summer",
    name: "Summer Collection",
    description:
      "Breathable cotton, lawn suits, bright prints, airy kids wear — everything you need to stay cool.",
    link: "/collections/summer",
    image: "/images/products/summer/cover.png",
  },
  {
    id: "winter",
    name: "Winter Collection",
    description:
      "Warm sweaters, jackets, hoodies, woolen suits, and soft winter outfits for every age group.",
    link: "/collections/winter",
    image: "/images/products/winter/cover.png",
  },
];

export default function CollectionsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-16 container">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold uppercase tracking-tight mb-4">
            Explore Our Complete Range
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find the perfect outfit for every season and every age group. Choose
            from our Kids, Teens, Ladies, Summer, and Winter collections.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {COLLECTIONS.map((collection) => (
            <Link key={collection.id} href={collection.link} className="group">
              <Card className="h-full overflow-hidden hover:shadow-lg transition-all">
                <div className="relative h-64 w-full bg-muted">
                  <Image
                    src={collection.image}
                    alt={collection.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {collection.name}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {collection.description}
                  </p>
                  <Button variant="link" className="p-0 h-auto font-semibold">
                    View Collection &rarr;
                  </Button>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
