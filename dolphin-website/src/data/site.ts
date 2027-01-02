import { products } from "./products";

export interface NavChild {
  label: string;
  href: string;
  children?: NavChild[];
}

export interface NavLink {
  label: string;
  href: string;
  children?: NavChild[];
}

const productChildren: NavChild[] = products.map((p) => ({
  label: p.name,
  href: `/products#${p.id}`,
  children: p.variants?.map((v) => ({
    label: v.name,
    href: `/products#${v.id}`,
  })),
}));

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products", children: productChildren },
  { label: "Applications", href: "/applications" },
  { label: "Contact", href: "/contact" },
];

export const siteContact = {
  company: "Dolphin Quartz Sand", // PLACEHOLDER: confirm legal name
  address: "123 Industrial Zone, [City], [Country]", // PLACEHOLDER
  phone: "+00 000 000 0000", // PLACEHOLDER
  email: "enquiries@dolphinquartz.com", // PLACEHOLDER
  hours: "Mon – Fri, 08:00 – 17:00", // PLACEHOLDER
};

export const siteMeta = {
  name: "Dolphin",
  tagline: "Graded quartz sand for industry.", // PLACEHOLDER: confirm tagline
  description:
    "Dolphin supplies washed, graded quartz sand in bulk to water treatment plants, glass works, and foundries. Samples on request.", // PLACEHOLDER
};
