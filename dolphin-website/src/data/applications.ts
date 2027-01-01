export interface Application {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  learnMoreHref: string;
}

// PLACEHOLDER — replace all values with verified content before launch
export const applications: Application[] = [
  {
    id: "water-treatment",
    title: "Water treatment (ETP & STP)",
    description:
      "Quartz sand is the standard filter media for effluent treatment, sewage treatment, and municipal water systems. Consistent grain size keeps flow rates steady and particulate capture predictable.", // PLACEHOLDER
    imageSrc: "/images/app-etp-stp.png",
    imageAlt: "Effluent and sewage treatment plant using quartz sand filter media",
    learnMoreHref: "#water-treatment",
  },
  {
    id: "swimming-pools",
    title: "Swimming pool filtration",
    description:
      "Graded silica sand keeps pool water clear by trapping fine contaminants. Our washed, acid-treated product meets the purity bars for residential and commercial pools.", // PLACEHOLDER
    imageSrc: "/images/app-swimming-pool.png",
    imageAlt: "Swimming pool filtration using silica sand media",
    learnMoreHref: "#swimming-pools",
  },
  {
    id: "industrial-plants",
    title: "Industrial processing",
    description:
      "Chemical plants and metallurgical works use silica sand as a raw material and process aid. We supply consistent grades at the volumes those operations need.", // PLACEHOLDER
    imageSrc: "/images/app-industrial-plant.png",
    imageAlt: "Industrial processing plant using quartz raw material",
    learnMoreHref: "#industrial-plants",
  },
  {
    id: "construction-glass",
    title: "Construction & glass",
    description:
      "Quartz sand is a structural input in concrete, mortar, and flat glass production. Our graded products meet the specs for high-strength and optical applications.", // PLACEHOLDER
    imageSrc: "/images/applications.png",
    imageAlt: "Construction and glass manufacturing applications",
    learnMoreHref: "#construction-glass",
  },
];
