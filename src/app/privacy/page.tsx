import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-16 container">
        <div className="max-w-3xl mx-auto prose dark:prose-invert">
          <h1 className="text-4xl font-bold uppercase tracking-tight mb-8 text-center">
            Privacy Policy
          </h1>
          <ul className="list-disc pl-6 space-y-4 text-lg">
            <li>
              We only collect information you provide through our contact form
              or WhatsApp.
            </li>
            <li>No data is shared or sold to third parties.</li>
            <li>We do not store any payment information.</li>
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  );
}
