import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    question: "How can I order?",
    answer:
      "Simply call or WhatsApp us to check availability and book your items.",
  },
  {
    question: "Do you deliver?",
    answer: "Yes, we can arrange delivery within Pakistan.",
  },
  {
    question: "What sizes are available?",
    answer:
      "Sizes range from newborn to 16 years, and Small to Large for ladies.",
  },
  {
    question: "Do you restock designs?",
    answer: "Yes, new stock arrives regularly.",
  },
  {
    question: "Can I visit the shop?",
    answer: "Yes, visit us anytime during store hours.",
  },
];

export default function FAQPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-16 container">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold uppercase tracking-tight mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-muted-foreground">
              Find answers to common questions about our products and services.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </main>
      <Footer />
    </div>
  );
}
