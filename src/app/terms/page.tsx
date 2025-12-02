import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-16 container">
        <div className="max-w-3xl mx-auto prose dark:prose-invert">
          <h1 className="text-4xl font-bold uppercase tracking-tight mb-8 text-center">
            Terms & Conditions
          </h1>
          <ul className="list-disc pl-6 space-y-4 text-lg">
            <li>Prices may vary depending on stock.</li>
            <li>Designs shown may differ slightly due to lighting.</li>
            <li>Contact required for confirmation of availability.</li>
            <li>Delivery charges apply (if chosen).</li>
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  );
}
