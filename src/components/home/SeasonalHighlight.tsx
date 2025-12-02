import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function SeasonalHighlight() {
  return (
    <section className="py-16">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Summer Highlight */}
          <div className="relative overflow-hidden rounded-lg h-[400px] group">
            <Image
              src="/images/products/summer/cover.png"
              alt="Summer Collection"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8 text-white">
              <h3 className="text-2xl font-bold mb-2">Summer Essentials</h3>
              <p className="mb-6 text-gray-200">
                Stay cool with our soft cotton shirts, T-shirts, frocks, shorts,
                lawn suits, and breathable daily wear.
              </p>
              <Button variant="secondary" className="w-fit" asChild>
                <Link href="/collections/summer">Shop Summer</Link>
              </Button>
            </div>
          </div>

          {/* Winter Highlight */}
          <div className="relative overflow-hidden rounded-lg h-[400px] group">
            <Image
              src="/images/products/winter/cover.png"
              alt="Winter Collection"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8 text-white">
              <h3 className="text-2xl font-bold mb-2">Winter Essentials</h3>
              <p className="mb-6 text-gray-200">
                Wrap yourself in comfort with our sweaters, woolen suits,
                jackets, hoodies, and warm toddler sets.
              </p>
              <Button variant="secondary" className="w-fit" asChild>
                <Link href="/collections/winter">Shop Winter</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
