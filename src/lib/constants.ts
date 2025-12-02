export const SITE_CONFIG = {
  name: "Chand Garments",
  description:
    "Quality & Comfort Garments for Kids, Teens, and Ladies — Perfect for Every Season",
  contact: {
    phone: "+92 326 4107474",
    whatsapp: "+92 326 4107474",
    address: "Main Bazar Mandi Usman Wala, Kasur, Pakistan",
    timing: "10:00 AM – 9:00 PM",
  },
  links: {
    facebook: "#",
    instagram: "#",
  },
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  {
    label: "Collections",
    href: "/collections",
    submenu: [
      { label: "Kids (0-12 Years)", href: "/collections/kids" },
      { label: "Teens (13-16 Years)", href: "/collections/teens" },
      { label: "Ladies", href: "/collections/ladies" },
      { label: "Summer Collection", href: "/collections/summer" },
      { label: "Winter Collection", href: "/collections/winter" },
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "Size Guide", href: "/size-guide" },
  { label: "Offers", href: "/offers" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];
