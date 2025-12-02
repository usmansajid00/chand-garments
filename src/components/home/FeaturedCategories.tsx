import Link from "next/link";
import { Baby, Users, ShoppingBag, Sun, Snowflake } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const CATEGORIES = [
  {
    name: "Kids Wear (0–12 Years)",
    description:
      "Soft, comfortable, and stylish clothing designed for everyday wear.",
    link: "/collections/kids",
    icon: Baby,
  },
  {
    name: "Teens Wear (13–16 Years)",
    description:
      "Trendy fashion for growing boys and girls who love modern styles.",
    link: "/collections/teens",
    icon: Users,
  },
  {
    name: "Ladies Wear",
    description: "Elegant, casual, and seasonal garments for daily comfort.",
    link: "/collections/ladies",
    icon: ShoppingBag,
  },
  {
    name: "Summer Collection",
    description: "Lightweight, breathable fabrics perfect for hot weather.",
    link: "/collections/summer",
    icon: Sun,
  },
  {
    name: "Winter Collection",
    description: "Cozy sweaters, hoodies, jackets, and warm suits for winter.",
    link: "/collections/winter",
    icon: Snowflake,
  },
];

export function FeaturedCategories() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold uppercase tracking-tight mb-4">
            Explore Our Main Categories
          </h2>
          <p className="text-muted-foreground">
            Find your perfect outfit from our wide range of designs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((category) => (
            <Link key={category.name} href={category.link} className="group">
              <Card className="h-full transition-all hover:shadow-lg hover:border-primary/50">
                <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
                  <div className="p-4 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <category.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold">{category.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {category.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
