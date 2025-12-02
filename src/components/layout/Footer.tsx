import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t bg-muted/50">
      <div className="container py-10 md:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-lg font-bold uppercase tracking-wider">
              {SITE_CONFIG.name}
            </h3>
            <p className="text-sm text-muted-foreground">
              {SITE_CONFIG.description}
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider">
              Collections
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/collections/kids" className="hover:text-primary">
                  Kids (0-12 Years)
                </Link>
              </li>
              <li>
                <Link href="/collections/teens" className="hover:text-primary">
                  Teens (13-16 Years)
                </Link>
              </li>
              <li>
                <Link href="/collections/ladies" className="hover:text-primary">
                  Ladies
                </Link>
              </li>
              <li>
                <Link href="/collections/summer" className="hover:text-primary">
                  Summer Collection
                </Link>
              </li>
              <li>
                <Link href="/collections/winter" className="hover:text-primary">
                  Winter Collection
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider">
              Help
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/contact" className="hover:text-primary">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/size-guide" className="hover:text-primary">
                  Size Guide
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-primary">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/returns" className="hover:text-primary">
                  Returns & Exchange
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Phone: {SITE_CONFIG.contact.phone}</li>
              <li>WhatsApp: {SITE_CONFIG.contact.whatsapp}</li>
              <li>Address: {SITE_CONFIG.contact.address}</li>
              <li>Timing: {SITE_CONFIG.contact.timing}</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t pt-6 text-center text-sm text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
