/**
 * DEMO DATA — categories.
 * Replace with data from your database/CMS. Add new categories by appending
 * to this array (or by inserting rows once a database is connected).
 */
import type { Category } from "@/lib/types";
import { unsplash } from "./images";

export const demoCategories: Category[] = [
  {
    id: "women",
    slug: "gynaika",
    name: "Γυναίκα",
    description: "Παλτά, πλεκτά, φορέματα και παντελόνια για κάθε μέρα και κάθε περίσταση.",
    image: { src: unsplash("1598554747436-c9293d6a588f"), alt: "Γυναίκα με λευκό top και τζιν" },
    position: 1,
    children: [
      { slug: "panoforia", name: "Πανωφόρια" },
      { slug: "foremata", name: "Φορέματα" },
      { slug: "pleka", name: "Πλεκτά" },
      { slug: "pantelonia", name: "Παντελόνια & Τζιν" },
    ],
  },
  {
    id: "men",
    slug: "andras",
    name: "Άνδρας",
    description: "Ραπτική, δερμάτινα, πουκάμισα και βασικά κομμάτια με διαχρονικές γραμμές.",
    image: { src: unsplash("1617127365659-c47fa864d8bc"), alt: "Άνδρας με σκούρο κοστούμι" },
    position: 2,
    children: [
      { slug: "kostoumia", name: "Κοστούμια & Σακάκια" },
      { slug: "panoforia", name: "Πανωφόρια" },
      { slug: "poukamisa", name: "Πουκάμισα & T-shirts" },
      { slug: "pantelonia", name: "Παντελόνια & Τζιν" },
    ],
  },
  {
    id: "accessories",
    slug: "axesouar",
    name: "Αξεσουάρ",
    description: "Τσάντες, γυαλιά ηλίου, δερμάτινα είδη και υποδήματα που ολοκληρώνουν το σύνολο.",
    image: { src: unsplash("1584917865442-de89df76afd3"), alt: "Κόκκινη δερμάτινη τσάντα χειρός" },
    position: 3,
    children: [
      { slug: "tsantes", name: "Τσάντες" },
      { slug: "gyalia", name: "Γυαλιά ηλίου" },
      { slug: "dermatina", name: "Δερμάτινα είδη" },
      { slug: "ypodimata", name: "Υποδήματα" },
    ],
  },
];
