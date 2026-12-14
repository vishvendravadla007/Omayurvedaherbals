export type NavItem = {
  label: string;
  href: string;
  index: string;
};

/**
 * Primary customer navigation, following the approved brief. "The Experience"
 * remains a live route and a homepage chapter, but is not part of the six-item
 * floating bar.
 */
export const mainNavigation: NavItem[] = [
  { label: "Home", href: "/", index: "01" },
  { label: "About", href: "/about", index: "02" },
  { label: "Our Products", href: "/products", index: "03" },
  { label: "Gallery", href: "/gallery", index: "04" },
  { label: "Contact", href: "/contact", index: "05" },
];

export const footerNavigation = {
  explore: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Our Products", href: "/products" },
    { label: "The Experience", href: "/experience" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact Us", href: "/contact" },
  ],
  forthcoming: [
    { label: "Product Catalogue", href: "/products" },
    { label: "Immersive Experience", href: "/experience" },
    { label: "Brand Gallery", href: "/gallery" },
  ],
};

export function isActiveRoute(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
