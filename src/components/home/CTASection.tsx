import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/lib/constants";

export function CTASection() {
  return (
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="container text-center">
        <h2 className="text-3xl font-bold uppercase tracking-tight mb-4">
          Want to Buy Something?
        </h2>
        <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
          Call or message us anytime to check availability or place an order. We
          are happy to assist you!
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button size="lg" variant="secondary" className="gap-2" asChild>
            <Link href="/contact">
              <Phone className="h-5 w-5" />
              Call Now
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="gap-2 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            asChild>
            <Link href="/contact">
              <MessageCircle className="h-5 w-5" />
              WhatsApp Us
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
