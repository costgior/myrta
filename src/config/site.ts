import type { PaymentMethod, ShippingMethod } from "@/lib/types";

/**
 * Business configuration.
 *
 * Every value marked TODO is a placeholder: replace it with the real business
 * details before going live. Nothing here is invented company information.
 */
export const siteConfig = {
  name: "MYRTA",
  tagline: "Atelier · Λάρισα",
  description:
    "Σύγχρονη γυναικεία και ανδρική ένδυση και αξεσουάρ, επιλεγμένα με προσοχή στη Λάρισα. Αγορές online με αποστολή σε όλη την Ελλάδα.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "el-GR",
  currency: "EUR",

  /** TODO: real legal / contact details. Leave empty to hide them in the UI. */
  business: {
    legalName: "", // e.g. "ΕΠΩΝΥΜΙΑ Ι.Κ.Ε."
    vatNumber: "", // ΑΦΜ
    taxOffice: "", // ΔΟΥ
    gemiNumber: "", // Αρ. ΓΕΜΗ
    address: "", // e.g. "Οδός 00, 412 22 Λάρισα"
    city: "Λάρισα",
    phone: "", // e.g. "+30 2410 000000"
    email: "", // e.g. "info@example.gr"
    hours: [] as { days: string; hours: string }[], // e.g. [{ days: "Δευ–Παρ", hours: "09:00–21:00" }]
    mapUrl: "",
  },

  social: {
    instagram: "",
    facebook: "",
    tiktok: "",
  },

  /** Messages rotated in the announcement bar. Empty array hides the bar. */
  announcements: [
    "Δωρεάν αποστολή για αγορές άνω των 50 €",
    "Δωρεάν παραλαβή από το κατάστημα στη Λάρισα",
    "Επιστροφές και αλλαγές εντός 30 ημερών",
  ],

  /** Policy values reused across pages, checkout and product details. */
  policies: {
    returnDays: 30,
    deliveryDays: "1–3 εργάσιμες",
    remoteAreaDeliveryDays: "2–5 εργάσιμες",
  },
};

/** Shipping methods. Prices in cents. */
export const shippingMethods: ShippingMethod[] = [
  {
    id: "courier",
    name: "Courier στη διεύθυνσή σας",
    description: "Παράδοση σε 1–3 εργάσιμες σε όλη την Ελλάδα",
    price: 390,
    freeOver: 5000,
    enabled: true,
  },
  {
    id: "locker",
    name: "Παραλαβή από θυρίδα (locker)",
    description: "Παραλαβή 24/7 από αυτόματη θυρίδα της επιλογής σας",
    price: 290,
    freeOver: 5000,
    enabled: true,
  },
  {
    id: "store-pickup",
    name: "Παραλαβή από το κατάστημα",
    description: "Δωρεάν παραλαβή από το κατάστημά μας στη Λάρισα",
    price: 0,
    freeOver: null,
    enabled: true,
  },
];

/**
 * Payment methods. Online card/wallet payments are listed but disabled
 * (requiresProvider) until a real payment provider is integrated.
 */
export const paymentMethods: PaymentMethod[] = [
  {
    id: "cod",
    name: "Αντικαταβολή",
    description: "Πληρωμή με μετρητά ή κάρτα κατά την παράδοση",
    fee: 200,
    enabled: true,
    requiresProvider: false,
  },
  {
    id: "bank-transfer",
    name: "Τραπεζική κατάθεση",
    description: "Θα λάβετε τα στοιχεία λογαριασμού με email μετά την παραγγελία",
    fee: 0,
    enabled: true,
    requiresProvider: false,
  },
  {
    id: "pay-in-store",
    name: "Πληρωμή στο κατάστημα",
    description: "Μόνο για παραλαβή από το κατάστημα",
    fee: 0,
    enabled: true,
    requiresProvider: false,
  },
  {
    id: "card",
    name: "Χρεωστική / Πιστωτική κάρτα",
    description: "Σύντομα διαθέσιμο — απαιτείται σύνδεση με πάροχο πληρωμών",
    fee: 0,
    enabled: false,
    requiresProvider: true,
  },
];

/** Greek regions for the address form. */
export const greekRegions = [
  "Αττική",
  "Θεσσαλία",
  "Κεντρική Μακεδονία",
  "Ανατολική Μακεδονία και Θράκη",
  "Δυτική Μακεδονία",
  "Ήπειρος",
  "Στερεά Ελλάδα",
  "Δυτική Ελλάδα",
  "Πελοπόννησος",
  "Ιόνια Νησιά",
  "Βόρειο Αιγαίο",
  "Νότιο Αιγαίο",
  "Κρήτη",
];

export const FREE_SHIPPING_THRESHOLD = 5000;
