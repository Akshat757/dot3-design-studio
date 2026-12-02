// Studio copy, taken from the client's portfolio decks (see REQUIREMENTS.md §1, §3–5).

// Project typologies, used to label and filter projects.
export type CategoryId = "residential" | "commercial" | "hospitality" | "urban-design" | "furniture" | "landscape";

export const categories: { id: CategoryId; title: string }[] = [
  { id: "residential", title: "Residential" },
  { id: "commercial", title: "Commercial" },
  { id: "hospitality", title: "Hospitality" },
  { id: "urban-design", title: "Urban design" },
  { id: "furniture", title: "Furniture" },
  { id: "landscape", title: "Landscape" },
];

// The studio's three core services.
// TODO(client): review wording and the scope lists.
export const services = [
  {
    id: "construction",
    title: "Construction",
    summary: "Construction planning and execution, from site mobilisation to handover.",
    body: "We turn approved drawings into finished buildings. Our team plans the build, schedules work and manages contractors and materials on site, so the project is delivered with quality, on budget and on time.",
    includes: [
      "Construction planning and scheduling",
      "Contractor and vendor coordination",
      "Material procurement and quality checks",
      "Budget and cost tracking",
      "Execution through to handover",
    ],
  },
  {
    id: "design-supervision",
    title: "Design & Supervision",
    summary: "Architectural design, planning, site supervision and project monitoring.",
    body: "From the first concept to the last detail, we design spaces around how you live and work, then stay on site to make sure what is built matches what was designed.",
    includes: [
      "Site analysis and space planning",
      "Architectural and interior design",
      "Elevations and working drawings",
      "Periodic site supervision",
      "Project monitoring and progress reports",
    ],
  },
  {
    id: "bim",
    title: "BIM",
    summary: "Building Information Modelling, 3D visualisation and digital project coordination.",
    body: "We build an intelligent 3D model of your project before ground is broken. It lets you see the design, resolves clashes between disciplines early and keeps quantities and drawings in step.",
    includes: [
      "BIM modelling",
      "Photorealistic 3D visualisation",
      "Clash detection across disciplines",
      "Quantity take-offs",
      "Digital project coordination",
    ],
  },
] as const;

export type ServiceId = (typeof services)[number]["id"];

// TODO(client): confirm what each package includes; pricing is shared on consultation.
export const packages = [
  {
    id: "basic",
    name: "Basic",
    tagline: "Design essentials to plan your space with confidence.",
    services: ["design-supervision"] as ServiceId[],
    deliverables: [
      "Site visit and requirement study",
      "Space planning and furniture layout",
      "Exterior elevation concept",
      "One 3D exterior view",
      "Municipal submission drawings",
    ],
  },
  {
    id: "standard",
    name: "Standard",
    tagline: "Complete design with BIM and regular site supervision.",
    services: ["design-supervision", "bim"] as ServiceId[],
    featured: true,
    deliverables: [
      "Everything in Basic",
      "Detailed working drawings",
      "Interior design for key spaces",
      "BIM model with clash coordination",
      "3D exterior and interior views",
      "Fortnightly site supervision",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "End-to-end delivery, from first sketch to finished building.",
    services: ["design-supervision", "bim", "construction"] as ServiceId[],
    deliverables: [
      "Everything in Standard",
      "Complete interior and landscape design",
      "Construction planning and execution",
      "Material procurement and quality control",
      "Dedicated project manager and weekly reports",
      "Handover with as-built drawings",
    ],
  },
] as const;

export const pillars = [
  { title: "Consult", body: "We start with the site, your requirements, the context and what the space could become." },
  {
    title: "Design",
    body: "Concepts, massing, elevations, interiors and materials, refined with you until they are right.",
  },
  {
    title: "Execute",
    body: "Construction drawings and on-site supervision to deliver the approved design with quality.",
  },
];

export const process = [
  {
    step: "01",
    title: "Understanding the requirements",
    body: "Your project requirements, expectations, vision and preferences.",
  },
  {
    step: "02",
    title: "Conceptual designs & massing",
    body: "After the first discussion we develop concepts and an initial planning draft.",
  },
  {
    step: "03",
    title: "Finalizing the design",
    body: "Concepts are refined through iterations, incorporating your feedback.",
  },
  {
    step: "04",
    title: "Visualizing the design",
    body: "3D renders let you see the design and adjust it before we move ahead.",
  },
  { step: "05", title: "Documentation", body: "Good-for-construction drawings and full documentation." },
  {
    step: "06",
    title: "Execution",
    body: "We execute the approved design with periodic inspections for quality and workflow.",
  },
];

export const philosophy = {
  title: "The three dots of life",
  body: "Mind, body and spirit, each continually informing the others. We see architecture as a tangible impulse for that interaction: spaces that meet functional needs and also resonate on an emotional level, promoting well-being and harmony in everyday life.",
};

export const about =
  "DOT THREE Design Studio is a multidisciplinary studio creating thoughtful, functional and visually distinctive spaces. Good design is not only how a space looks, but how it works, feels and responds to the people in it. Every project begins with the site, the client’s requirements, the surrounding context and the possibilities of the space, then moves through planning, material selection, elevation development, interiors and detailed execution.";

export const vision = {
  title: "Crafting inspiring spaces",
  body: "We design captivating spaces that blend aesthetic elegance with functional brilliance. Our attention to detail lets us create innovative, enduring environments that enhance well-being and inspire.",
  secondaryTitle: "Architecture as art",
  secondaryBody:
    "Each project is a canvas, transforming a client’s vision into reality. We don’t just create spaces; we craft environments that inspire and enrich daily life.",
};

// TODO(client): replace with real studio numbers. Deliberately no fixed project count.
export const stats = [
  { value: 5, suffix: "", label: "Cities across Madhya Pradesh" },
  { value: 20000, suffix: "", label: "Sq ft in our largest build" },
  { value: 3, suffix: "", label: "Core services under one roof" },
];
