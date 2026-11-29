const navigation = [
  { href: "/embed-senior-engineers-cairo", label: "Embed Engineers" },
  { href: "/how-we-work", label: "Build a Product" },
  { href: "/showcase2", label: "Our Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Get in Touch", cta: true },
];

export default navigation;

export function normalizePath(path) {
  if (!path) return "/";
  const clean = path.split("?")[0].split("#")[0];
  if (clean === "" || clean === "/") return "/";
  return clean.replace(/\/+$/, "");
}

export function isCurrent(pathname, href) {
  return normalizePath(pathname) === normalizePath(href);
}
