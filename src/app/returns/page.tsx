import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";

export default function ReturnsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-16 container">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold uppercase tracking-tight mb-4">
              Return & Exchange Policy
            </h1>
            <p className="text-lg text-muted-foreground">
              We want you to be completely satisfied with your purchase.
            </p>
          </div>

          <div className="space-y-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Exchange Period</h3>
                <p>
                  Items can be exchanged within{" "}
                  <span className="font-bold">3 days of purchase</span>.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">
                  Conditions for Return/Exchange
                </h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Items must be unused</li>
                  <li>Items must be unwashed</li>
                  <li>Items must be with original condition</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Restrictions</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>No return on discounted items</li>
                  <li>Exchange is subject to availability</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
