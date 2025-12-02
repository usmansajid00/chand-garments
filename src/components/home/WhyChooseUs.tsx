import { CheckCircle2 } from "lucide-react";

const BENEFITS = [
  "High-quality fabrics that feel great on the skin",
  "Trendy designs for children, teenagers, and ladies",
  "Affordable pricing for all families",
  "Seasonal variety with new stock regularly",
  "Customer-first approach",
  "Trusted reputation in the local community",
];

export function WhyChooseUs() {
  return (
    <section className="py-16">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold uppercase tracking-tight mb-4">
            Why Families Trust Chand Garments
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BENEFITS.map((benefit, index) => (
            <div
              key={index}
              className="flex items-start space-x-4 p-4 rounded-lg bg-muted/50">
              <CheckCircle2 className="h-6 w-6 text-primary shrink-0" />
              <p className="font-medium">{benefit}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
