export const phones = {
  ahmedabad: { display: "+91 96578 36462", tel: "+919657836462" },
  pune: { display: "+91 80873 95711", tel: "+918087395711" },
};
export const email = "shreeprofile2019@gmail.com";
export const instagram = "https://www.instagram.com/shree_profile";
export const whatsapp = (text?: string) =>
  `https://wa.me/919657836462${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const branches = [
  {
    city: "Ahmedabad",
    address: "12A Rajvee Complex, Near Goteshwar Estate, Gota – 382481",
    phone: phones.ahmedabad,
    map: "https://maps.app.goo.gl/8T1iVTcR4UojBTHZ9",
  },
  {
    city: "Pune",
    address: "Near Tarun Steel, Bhawani Peth – 411002",
    phone: phones.pune,
    map: "https://www.google.com/maps/search/?api=1&query=Shree+Profile+and+Glass+Bhawani+Peth+Pune+411002",
  },
];

export type Service = {
  name: string;
  summary: string;
  image: string;
  stock?: boolean;
  listTitle: string;
  list: string[];
  extraTitle: string;
  extra: string;
};

export const services: Service[] = [
  {
    name: "Wardrobe profiles",
    summary: "Sliding and framed wardrobe shutters in glass, mirror or leather finish.",
    image: "/work/img2.webp",
    listTitle: "Wardrobe series",
    list: [
      "Luna: elegant and contemporary",
      "Terra: bold and sophisticated",
      "Elio: sleek and minimalist",
      "Stellar: premium modern profile",
      "Luxe Leather: leather-finish design",
      "Enigma: distinctive and stylish",
    ],
    extraTitle: "Panel options",
    extra: "Mirror, clear, tinted, frosted, decorative glass, leather finish",
  },
  {
    name: "Slim partitions",
    summary: "Slim aluminium and glass that divides a room without closing it in.",
    image: "/work/img12.webp",
    listTitle: "Profile series",
    list: ["16 × 45 mm Ultra Slim", "10 × 45 mm Premium Slim", "7 × 45 mm Minimal", "10 × 40 mm Compact"],
    extraTitle: "Suited to",
    extra: "Living rooms, bedrooms, office cabins, workstations, showrooms and commercial spaces. Clear, tinted, frosted, mirror or decorative glass.",
  },
  {
    name: "Kitchen profiles",
    summary: "A sleek, durable alternative to traditional shutter framing.",
    image: "/work/img17.webp",
    listTitle: "Used for",
    list: ["Kitchen shutters", "Glass shutters", "Wall cabinets", "Tall units", "Display cabinets", "Modular kitchen frames"],
    extraTitle: "Panel options",
    extra: "Clear, tinted, frosted, mirror, back-painted glass",
  },
  {
    name: "Office partitions",
    summary: "Aluminium and glass systems for cabins, meeting rooms and reception.",
    image: "/stock/office-partition.webp",
    stock: true,
    listTitle: "Profile options",
    list: ["Slim aluminium profiles", "16 × 45 mm", "10 × 45 mm", "7 × 45 mm", "10 × 40 mm", "Customised profiles"],
    extraTitle: "Applications",
    extra: "Cabins, meeting rooms, reception areas, workstations, conference rooms, manager cabins",
  },
  {
    name: "LED mirrors",
    summary: "Made-to-size mirrors with warm, cool or neutral light.",
    image: "/stock/led-mirror.webp",
    stock: true,
    listTitle: "Options",
    list: ["Backlit", "Front-lit", "Custom shape", "Touch sensor", "Custom size and design", "Warm, cool or neutral light"],
    extraTitle: "Suited to",
    extra: "Bathrooms, bedrooms, dressing areas, salons, hotels, showrooms, commercial interiors",
  },
];

export const categories = ["All", "Wardrobes", "Kitchens", "Doors & partitions", "Bathrooms"] as const;
export type Category = (typeof categories)[number];

const w = (n: number, category: Category, title: string) => ({ src: `/work/img${n}.webp`, category, title });

// Order is display order.
export const projects = [
  w(2, "Wardrobes", "Black glass wardrobe with cove lighting"),
  w(6, "Doors & partitions", "Textured glass double door"),
  w(15, "Kitchens", "Island kitchen with glass wall units"),
  w(16, "Wardrobes", "Fluted black glass, gridded frame"),
  w(5, "Bathrooms", "Black-framed shower enclosure"),
  w(10, "Wardrobes", "Leather finish with dark glass"),
  w(14, "Wardrobes", "Fluted glass dressing wardrobe"),
  w(12, "Doors & partitions", "Pooja room doors"),
  w(8, "Wardrobes", "Full-height tinted glass wardrobe"),
  w(4, "Bathrooms", "Framed vanity mirror"),
  w(3, "Wardrobes", "Tall shutters with loft storage"),
  w(17, "Kitchens", "Corner kitchen with glass shutters"),
  w(7, "Wardrobes", "Five-door grey glass wardrobe"),
  w(13, "Wardrobes", "Printed glass sliding shutters"),
  w(1, "Wardrobes", "Glass pull-out trays"),
  w(9, "Wardrobes", "Dark glass tall unit"),
  w(11, "Doors & partitions", "Fluted glass pooja room screen"),
];

export const steps = [
  ["Enquiry", "Tell us what you need. We talk through your requirements and first ideas."],
  ["Site measurement", "We visit, measure precisely and assess the space."],
  ["Design and quote", "You get design options and a transparent quotation."],
  ["Fabrication and fitting", "We fabricate off-site with premium materials and install on-site."],
  ["Handover", "A final inspection before we hand over the finished space."],
];
