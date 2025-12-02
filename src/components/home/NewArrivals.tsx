import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

const NEW_ARRIVALS = [
  {
    id: 1,
    name: "Kids Summer Frock",
    price: "PKR 1,500",
    image: "/images/products/kids/cover.png",
    category: "Kids",
  },
  {
    id: 2,
    name: "Teen Boys Hoodie",
    price: "PKR 2,200",
    image: "/images/products/teens/cover.png",
    category: "Teens",
  },
  {
    id: 3,
    name: "Ladies Lawn Suit",
    price: "PKR 3,500",
    image: "/images/products/ladies/cover.png",
    category: "Ladies",
  },
  {
    id: 4,
    name: "Winter Jacket",
    price: "PKR 2,800",
    image: "/images/products/winter/cover.png",
    category: "Winter",
  },
];

export function NewArrivals() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold uppercase tracking-tight mb-4">
              Latest Arrivals
            </h2>
            <p className="text-muted-foreground">
              Check out our newest additions to the collection. Fresh designs,
              vibrant colors, and comfortable fits for kids, teens, and ladies.
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/collections">View All Products</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {NEW_ARRIVALS.map((product) => (
            <Card key={product.id} className="overflow-hidden group">
              <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground mb-1">
                  {product.category}
                </p>
                <h3 className="font-semibold truncate">{product.name}</h3>
              </CardContent>
              <CardFooter className="p-4 pt-0 flex justify-between items-center">
                <span className="font-bold text-primary">{product.price}</span>
                <Button size="sm" variant="secondary" asChild>
                  <Link href="/contact">Order Now</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
