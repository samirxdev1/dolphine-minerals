export interface Product {
  id: string;
  name: string;
  grade: string;
  mesh: string;
  sio2: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  variants?: Product[];
}

// PLACEHOLDER — replace all values with verified product data before launch
export const products: Product[] = [
  {
    id: "quartz-sand",
    name: "Quartz Sand",
    grade: "Filter Media",
    mesh: "0.4 – 2.0 mm",
    sio2: "99% SiO₂",
    description:
      "Washed and graded silica sand used as primary filter media in water treatment and industrial filtration.",
    imageSrc: "/images/product-cards.webp",
    imageAlt: "Quartz sand filter media",
  },
  {
    id: "gravels",
    name: "Gravels",
    grade: "Support Media",
    mesh: "2 – 40 mm",
    sio2: "Silica based",
    description:
      "Graded silica gravels used as under-bed support layers in pressure and gravity filters.",
    imageSrc: "/images/warehouse-packaging.webp",
    imageAlt: "Graded silica gravels",
  },
  {
    id: "anthracite",
    name: "Anthracite",
    grade: "Filter Media",
    mesh: "0.6 – 1.6 mm",
    sio2: "Low ash",
    description:
      "High-carbon anthracite used in dual and multi-media filters for turbidity and solids reduction.",
    imageSrc: "/images/hero.webp",
    imageAlt: "Anthracite filter media",
  },
  {
    id: "manganese-dioxide",
    name: "Manganese Dioxide (MnO₂)",
    grade: "Iron & Manganese Removal",
    mesh: "0.5 – 1.2 mm",
    sio2: "≥ 80% MnO₂",
    description:
      "Catalytic media for removing iron, manganese and hydrogen sulphide from groundwater.",
    imageSrc: "/images/product-cards.webp",
    imageAlt: "Manganese dioxide filter media",
  },
  {
    id: "river-silica-sand",
    name: "River Silica Sand",
    grade: "Filter Media",
    mesh: "0.5 – 1.0 mm",
    sio2: "98% SiO₂",
    description:
      "Naturally rounded river silica sand, suited to swimming pool and drinking-water filtration.",
    imageSrc: "/images/warehouse-packaging.webp",
    imageAlt: "River silica sand",
  },
  {
    id: "garnet-sand",
    name: "Garnet Sand",
    grade: "Filter & Abrasive",
    mesh: "0.3 – 1.5 mm",
    sio2: "High density",
    description:
      "High-density garnet used as the fine layer of multi-media filters and in precision blasting.",
    imageSrc: "/images/hero.webp",
    imageAlt: "Garnet sand",
  },
  {
    id: "activated-alumina",
    name: "Activated Alumina",
    grade: "Adsorbent",
    mesh: "2 – 5 mm balls",
    sio2: "≥ 92% Al₂O₃",
    description:
      "Adsorbent for defluoridation, arsenic removal and gas drying applications.",
    imageSrc: "/images/product-cards.webp",
    imageAlt: "Activated alumina balls",
  },
  {
    id: "walnut-shell",
    name: "Walnut Shell Filter Media",
    grade: "Oil & Grease Removal",
    mesh: "0.4 – 1.2 mm",
    sio2: "Organic",
    description:
      "Crushed walnut shell used to remove free oil and suspended solids from produced and process water.",
    imageSrc: "/images/warehouse-packaging.webp",
    imageAlt: "Walnut shell filter media",
  },
  {
    id: "activated-carbon",
    name: "Activated Carbon",
    grade: "Adsorbent",
    mesh: "Multiple grades",
    sio2: "High surface area",
    description:
      "Coal and coconut-shell activated carbon for taste, odour, chlorine and organics removal — available in granular, powder and pellet forms.",
    imageSrc: "/images/hero.webp",
    imageAlt: "Activated carbon media",
    variants: [
      {
        id: "granular-activated-carbon",
        name: "Granular Activated Carbon",
        grade: "GAC",
        mesh: "8 × 30 mesh",
        sio2: "Iodine ≥ 900",
        description:
          "Granular activated carbon for fixed-bed adsorbers in drinking-water and process treatment.",
        imageSrc: "/images/hero.webp",
        imageAlt: "Granular activated carbon",
      },
      {
        id: "powder-activated-carbon",
        name: "Powder Activated Carbon",
        grade: "PAC",
        mesh: "200 – 325 mesh",
        sio2: "Iodine ≥ 800",
        description:
          "Fine powder activated carbon dosed directly for colour, taste and micropollutant removal.",
        imageSrc: "/images/hero.webp",
        imageAlt: "Powder activated carbon",
      },
      {
        id: "extruded-activated-carbon",
        name: "Extruded Activated Carbon Pellets",
        grade: "EAC",
        mesh: "4 mm pellets",
        sio2: "Iodine ≥ 1000",
        description:
          "Extruded carbon pellets for vapour-phase adsorption and solvent recovery.",
        imageSrc: "/images/hero.webp",
        imageAlt: "Extruded activated carbon pellets",
      },
    ],
  },
];
