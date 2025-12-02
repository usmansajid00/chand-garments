import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-16 container">
        <div className="max-w-4xl mx-auto space-y-16">
          {/* Our Story */}
          <section className="text-center space-y-6">
            <h1 className="text-4xl font-bold uppercase tracking-tight">
              Our Story
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Chand Garments is a family-owned clothing shop dedicated to
              providing high-quality garments for children, teenagers, and
              ladies. What began as a small shop has grown into a trusted name
              known for affordable prices, comfortable fabrics, and stylish
              designs. For years, we have proudly served our customers with
              seasonal collections that bring comfort, durability, and fashion
              into their daily lives.
            </p>
          </section>

          {/* What We Offer */}
          <section>
            <h2 className="text-3xl font-bold uppercase tracking-tight mb-8 text-center">
              What We Offer
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: "Kids Garments (0–12 years)",
                  desc: "Soft, cute, durable outfits for babies, toddlers, and children.",
                },
                {
                  title: "Big Kids / Teens Garments (13–16 years)",
                  desc: "Modern designs and stylish wear for growing teens.",
                },
                {
                  title: "Ladies Garments",
                  desc: "Daily-wear suits, lawn dresses, winter shawls, and casual outfits.",
                },
                {
                  title: "Seasonal Wear",
                  desc: "Complete summer and winter collections for all age groups.",
                },
              ].map((item, i) => (
                <Card key={i}>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Mission & Values */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold uppercase tracking-tight">
                Our Mission
              </h2>
              <p className="text-lg text-muted-foreground">
                To provide comfortable, affordable, and trendy garments that
                make families feel good every day.
              </p>
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold uppercase tracking-tight">
                Our Core Values
              </h2>
              <ul className="space-y-4">
                {[
                  "Quality",
                  "Trust",
                  "Affordability",
                  "Comfort",
                  "Customer Satisfaction",
                ].map((value) => (
                  <li key={value} className="flex items-center space-x-3">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    <span className="font-medium">{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Why Customers Choose Us */}
          <section className="bg-muted/30 p-8 rounded-lg">
            <h2 className="text-3xl font-bold uppercase tracking-tight mb-8 text-center">
              Why Customers Choose Us
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {[
                "Reliable quality",
                "Fair prices",
                "Updated designs",
                "Honest dealing",
                "A friendly shopping experience",
              ].map((reason, i) => (
                <div
                  key={i}
                  className="flex items-center justify-center p-4 bg-background rounded shadow-sm text-center font-medium">
                  {reason}
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
