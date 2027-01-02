import type { Slide } from "@/components/ui/ImageSlider";

export interface Application {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  slides?: Slide[]; // shown as a slider instead of the single image
  learnMoreHref: string;
}

// Generic stock photos, not Dolphin sites. The last three are public domain,
// from Wikimedia Commons:
// - File:The different layers of a filter used at drinking water facilities.jpg (US EPA)
// - File:Decantação.jpg (zardeto)
// - File:Irrigation and Water (20150827-NRCS-LSC-0091).jpg (USDA)
const waterTreatmentSlides: Slide[] = [
  {
    src: "/images/water-filter-tanks.webp",
    alt: "Two blue pressure filter tanks with pipework beside a water basin",
    caption: "Pressure filter tanks",
  },
  {
    src: "/images/water-filter-layers.webp",
    alt: "Cutaway of a drinking water filter showing layers of dark media, sand and gravel",
    caption: "Sand and gravel filter layers",
  },
  {
    src: "/images/water-settling-basins.webp",
    alt: "Rows of concrete settling basins at a water treatment plant",
    caption: "Settling basins",
  },
  {
    src: "/images/water-clarified.webp",
    alt: "Clear water spilling into a channel in a sedimentation tank",
    caption: "Clarified water overflow",
  },
];

// PLACEHOLDER — replace all values with verified content before launch
export const applications: Application[] = [
  {
    id: "water-treatment",
    title: "Water treatment (ETP & STP)",
    description:
      "Quartz sand is the standard filter media for effluent treatment, sewage treatment, and municipal water systems. Consistent grain size keeps flow rates steady and particulate capture predictable.", // PLACEHOLDER
    imageSrc: "/images/app-etp-stp.webp",
    imageAlt: "Effluent and sewage treatment plant using quartz sand filter media",
    slides: waterTreatmentSlides,
    learnMoreHref: "#water-treatment",
  },
  {
    id: "swimming-pools",
    title: "Swimming pool filtration",
    description:
      "Graded silica sand keeps pool water clear by trapping fine contaminants. Our washed, acid-treated product meets the purity bars for residential and commercial pools.", // PLACEHOLDER
    imageSrc: "/images/app-swimming-pool.webp",
    imageAlt: "Swimming pool filtration using silica sand media",
    learnMoreHref: "#swimming-pools",
  },
  {
    id: "industrial-plants",
    title: "Industrial processing",
    description:
      "Chemical plants and metallurgical works use silica sand as a raw material and process aid. We supply consistent grades at the volumes those operations need.", // PLACEHOLDER
    imageSrc: "/images/app-industrial-plant.webp",
    imageAlt: "Industrial processing plant using quartz raw material",
    learnMoreHref: "#industrial-plants",
  },
  {
    id: "construction-glass",
    title: "Construction & glass",
    description:
      "Quartz sand is a structural input in concrete, mortar, and flat glass production. Our graded products meet the specs for high-strength and optical applications.", // PLACEHOLDER
    imageSrc: "/images/applications.webp",
    imageAlt: "Construction and glass manufacturing applications",
    learnMoreHref: "#construction-glass",
  },
];
