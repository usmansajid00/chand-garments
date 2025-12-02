import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const OFFERS = [
  {
    title: "Summer Sale",
    description: "Up to 20% Off",
    type: "Seasonal Offer",
  },
  {
    title: "Winter Clearance",
    description: "Flat 15% Off",
    type: "Seasonal Offer",
  },
  {
    title: "Buy 2 Kids Wear, Get 1 Free",
    description: "Limited time offer",
    type: "Bundle Offer",
  },
];

export default function OffersPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-16 container">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold uppercase tracking-tight mb-4">
            Special Offers & Discounts
          </h1>
          <p className="text-lg text-muted-foreground">
            Save more with seasonal discounts and limited-time offers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {OFFERS.map((offer, index) => (
            <Card key={index} className="border-primary/20 bg-primary/5">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="secondary">{offer.type}</Badge>
                </div>
                <CardTitle className="text-2xl">{offer.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-lg font-semibold text-primary">
                  {offer.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
