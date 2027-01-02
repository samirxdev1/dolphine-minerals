export interface Product {
  id: string;
  name: string;
  grade: string;
  mesh: string;
  sio2: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

// PLACEHOLDER — replace all values with verified product data before launch
export const products: Product[] = [
  {
    id: "fine-silica-sand",
    name: "Fine Silica Sand",
    grade: "Grade A", // PLACEHOLDER
    mesh: "50/100 Mesh", // PLACEHOLDER
    sio2: "99.5% SiO₂", // PLACEHOLDER
    description:
      "Fine quartz sand with a consistent particle distribution. Suited to filtration and precision casting.", // PLACEHOLDER
    imageSrc: "/images/product-cards.webp",
    imageAlt: "Fine silica sand sample",
  },
  {
    id: "medium-silica-sand",
    name: "Medium Silica Sand",
    grade: "Grade B", // PLACEHOLDER
    mesh: "30/60 Mesh", // PLACEHOLDER
    sio2: "99.2% SiO₂", // PLACEHOLDER
    description:
      "Medium-grade quartz sand with uniform grain size. Used in construction and industrial blasting.", // PLACEHOLDER
    imageSrc: "/images/warehouse-packaging.webp",
    imageAlt: "Medium silica sand packaging",
  },
  {
    id: "coarse-silica-sand",
    name: "Coarse Silica Sand",
    grade: "Grade C", // PLACEHOLDER
    mesh: "16/30 Mesh", // PLACEHOLDER
    sio2: "98.8% SiO₂", // PLACEHOLDER
    description:
      "Coarse-grained quartz sand for heavy-duty use in road construction and aggregate production.", // PLACEHOLDER
    imageSrc: "/images/hero.webp",
    imageAlt: "Coarse silica sand sample",
  },
  {
    id: "high-purity-quartz",
    name: "High-Purity Quartz",
    grade: "Grade AA", // PLACEHOLDER
    mesh: "100/200 Mesh", // PLACEHOLDER
    sio2: "99.9% SiO₂", // PLACEHOLDER
    description:
      "High-purity quartz for semiconductor, optical glass, and advanced electronics manufacturing.", // PLACEHOLDER
    imageSrc: "/images/product-cards.webp",
    imageAlt: "High-purity quartz sand sample",
  },
  {
    id: "washed-silica-sand",
    name: "Washed Silica Sand",
    grade: "Grade A", // PLACEHOLDER
    mesh: "20/40 Mesh", // PLACEHOLDER
    sio2: "99.0% SiO₂", // PLACEHOLDER
    description:
      "Acid-washed quartz sand with low impurity levels. Suited to water treatment and pool filtration.", // PLACEHOLDER
    imageSrc: "/images/warehouse-packaging.webp",
    imageAlt: "Washed silica sand sample",
  },
  {
    id: "moulding-sand",
    name: "Foundry Moulding Sand",
    grade: "Grade B", // PLACEHOLDER
    mesh: "40/70 Mesh", // PLACEHOLDER
    sio2: "98.5% SiO₂", // PLACEHOLDER
    description:
      "Processed quartz sand for foundry moulding where thermal stability matters.", // PLACEHOLDER
    imageSrc: "/images/hero.webp",
    imageAlt: "Foundry moulding sand sample",
  },
];
