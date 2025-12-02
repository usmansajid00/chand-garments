import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const REVIEWS = [
  {
    name: "Ayesha R.",
    review:
      "Great quality clothing for my kids. Very comfortable and affordable.",
    rating: 5,
  },
  {
    name: "Mehmood K.",
    review: "I love their winter collection. Cozy and durable.",
    rating: 5,
  },
  {
    name: "Sana I.",
    review: "My teenage daughter loved the hoodies. Highly recommended!",
    rating: 5,
  },
];

export default function TestimonialsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-16 container">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold uppercase tracking-tight mb-4">
            What Our Customers Say
          </h1>
          <p className="text-lg text-muted-foreground">
            Read reviews from our happy customers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, index) => (
            <Card key={index}>
              <CardContent className="p-8 space-y-4">
                <div className="flex space-x-1 text-yellow-500">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground italic">
                  "{review.review}"
                </p>
                <p className="font-bold text-right">— {review.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
