import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, MessageCircle, MapPin, Clock } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-16 container">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold uppercase tracking-tight mb-4">
              Get in Touch
            </h1>
            <p className="text-lg text-muted-foreground">
              We'd love to hear from you. Call or visit us today!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card>
              <CardContent className="p-8 flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-primary/10 rounded-full text-primary">
                  <Phone className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold">Call Us</h3>
                <p className="text-muted-foreground">
                  {SITE_CONFIG.contact.phone}
                </p>
                <Button className="w-full" asChild>
                  <a href={`tel:${SITE_CONFIG.contact.phone}`}>Call Now</a>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8 flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-green-500/10 rounded-full text-green-600">
                  <MessageCircle className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold">WhatsApp Us</h3>
                <p className="text-muted-foreground">
                  {SITE_CONFIG.contact.whatsapp}
                </p>
                <Button
                  className="w-full bg-green-600 hover:bg-green-700"
                  asChild>
                  <a
                    href={`https://wa.me/${SITE_CONFIG.contact.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer">
                    WhatsApp Now
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold uppercase tracking-tight">
                Visit Our Store
              </h2>
              <div className="flex items-start space-x-4">
                <MapPin className="h-6 w-6 text-primary shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold">Address</h3>
                  <p className="text-muted-foreground">
                    {SITE_CONFIG.contact.address}
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Clock className="h-6 w-6 text-primary shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold">Store Timing</h3>
                  <p className="text-muted-foreground">
                    {SITE_CONFIG.contact.timing}
                  </p>
                </div>
              </div>
            </div>

            {/* Placeholder for Map if needed, or just an image of the store */}
            <div className="bg-muted rounded-lg h-64 flex items-center justify-center text-muted-foreground">
              [Map or Store Image Placeholder]
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
