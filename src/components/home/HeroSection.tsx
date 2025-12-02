import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative h-[600px] w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/banners/hero-traditional.png"
          alt="Chand Garments Hero"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative container flex h-full flex-col justify-center text-white">
        <div className="max-w-2xl space-y-6">
          <h1 className="text-4xl font-bold uppercase tracking-tight sm:text-6xl">
            Welcome to Chand Garments
          </h1>
          <p className="text-lg sm:text-xl text-gray-200">
            Quality & Comfort Garments for Kids, Teens, and Ladies — Perfect for
            Every Season. Discover premium-quality clothing for children,
            teenagers, and women.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
              asChild>
              <Link href="/collections">Explore Collections</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent text-white border-white hover:bg-white/20 hover:text-white"
              asChild>
              <Link href="/contact">Call/WhatsApp Us</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
