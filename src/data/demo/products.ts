/**
 * DEMO DATA — products.
 *
 * Every product here has `isDemo: true` and its name/description is for
 * demonstration only. Prices, stock and photos are illustrative.
 * In production, products come from the repository layer
 * (src/lib/repository) backed by a database.
 */
import type { Badge, ColorOption, Product, ProductVariant } from "@/lib/types";
import { unsplash, unsplashDetail } from "./images";

const C = {
  black: { id: "black", name: "Μαύρο", hex: "#1c1c1c" },
  white: { id: "white", name: "Λευκό", hex: "#f7f5f0" },
  ecru: { id: "ecru", name: "Εκρού", hex: "#ece4d4" },
  camel: { id: "camel", name: "Καμηλό", hex: "#b88a5a" },
  navy: { id: "navy", name: "Μπλε navy", hex: "#1f2a44" },
  grey: { id: "grey", name: "Γκρι μελανζέ", hex: "#9a9a98" },
  red: { id: "red", name: "Κόκκινο", hex: "#a8232b" },
  rose: { id: "rose", name: "Σάπιο μήλο", hex: "#d9a39a" },
  orange: { id: "orange", name: "Πορτοκαλί", hex: "#d9782f" },
  denim: { id: "denim", name: "Μπλε denim", hex: "#5a7398" },
  darkDenim: { id: "dark-denim", name: "Σκούρο denim", hex: "#2e3a52" },
  brown: { id: "brown", name: "Καφέ", hex: "#6b4429" },
  tortoise: { id: "tortoise", name: "Ταρταρούγα", hex: "#7a5230" },
  check: { id: "check", name: "Καρό", hex: "#4a4f5c" },
  olive: { id: "olive", name: "Λαδί", hex: "#6b6b47" },
} satisfies Record<string, ColorOption>;

const CLOTHING_W = ["XS", "S", "M", "L", "XL"];
const CLOTHING_M = ["S", "M", "L", "XL", "XXL"];
const ONE_SIZE = ["Ένα μέγεθος"];

/**
 * Deterministic pseudo-random stock so demo data is stable between builds.
 * Some variants are intentionally sold out or low in stock to demonstrate
 * availability states.
 */
function buildVariants(code: string, colors: ColorOption[], sizes: string[], seed: number): ProductVariant[] {
  const out: ProductVariant[] = [];
  let n = seed;
  for (const color of colors) {
    for (const size of sizes) {
      n = (n * 9301 + 49297) % 233280;
      const r = n / 233280;
      const stock = r < 0.12 ? 0 : r < 0.3 ? Math.ceil(r * 10) % 3 + 1 : Math.floor(r * 14) + 4;
      out.push({ sku: `${code}-${color.id}-${size}`.toUpperCase().replace(/\s+/g, ""), colorId: color.id, size, stock });
    }
  }
  return out;
}

type Seed = Omit<Product, "variants" | "isDemo" | "id"> & { code: string; seed: number };

function product(p: Seed): Product {
  const { code, seed, ...rest } = p;
  return { ...rest, id: code, variants: buildVariants(code, p.colors, p.sizes, seed), isDemo: true };
}

const b = (...badges: Badge[]) => badges;

export const demoProducts: Product[] = [
  // ───────────── ΓΥΝΑΙΚΑ ─────────────
  product({
    code: "W-COAT-01",
    seed: 11,
    slug: "mallino-palto-kamilo",
    name: "Μάλλινο παλτό σε καμηλό",
    categoryId: "women",
    subcategory: "panoforia",
    price: 18900,
    description:
      "Μακρύ παλτό με ίσια γραμμή και πέτο, σε πυκνή μάλλινη ύφανση. Κλείνει με κρυφά κουμπιά και έχει δύο πλαϊνές τσέπες με καπάκι. Φοριέται εξίσου όμορφα πάνω από πλεκτό ή φόρεμα.",
    materials: "70% μαλλί, 30% πολυαμίδιο. Φόδρα: 100% βισκόζη.",
    care: ["Μόνο στεγνό καθάρισμα", "Μη χρησιμοποιείτε λευκαντικό", "Σιδέρωμα σε χαμηλή θερμοκρασία"],
    colors: [C.camel, C.black],
    sizes: CLOTHING_W,
    images: [
      { src: unsplash("1539533018447-63fcce2678e3"), alt: "Μάλλινο παλτό σε καμηλό — εμπρός" },
      { src: unsplashDetail("1539533018447-63fcce2678e3", 0.5, 0.35), alt: "Μάλλινο παλτό σε καμηλό — λεπτομέρεια ύφανσης" },
      { src: unsplash("1558769132-cb1aea458c5e"), alt: "Μάλλινο παλτό — στο ατελιέ" },
    ],
    badges: b("new"),
    popularity: 88,
    createdAt: "2026-11-28",
  }),
  product({
    code: "W-COAT-02",
    seed: 23,
    slug: "palto-karo-oversized",
    name: "Oversized παλτό καρό",
    categoryId: "women",
    subcategory: "panoforia",
    price: 16900,
    compareAtPrice: 21900,
    description:
      "Χαλαρή γραμμή με πεσμένους ώμους και διακριτικό καρό μοτίβο. Ένα πανωφόρι με χαρακτήρα που ζεσταίνει χωρίς να βαραίνει.",
    materials: "60% μαλλί, 35% πολυεστέρας, 5% άλλες ίνες.",
    care: ["Μόνο στεγνό καθάρισμα", "Αποθήκευση σε κρεμάστρα"],
    colors: [C.check],
    sizes: CLOTHING_W,
    images: [
      { src: unsplash("1485968579580-b6d095142e6e"), alt: "Oversized παλτό καρό — σε κίνηση" },
      { src: unsplashDetail("1485968579580-b6d095142e6e", 0.5, 0.4), alt: "Oversized παλτό καρό — λεπτομέρεια" },
    ],
    badges: b("sale"),
    popularity: 64,
    createdAt: "2026-10-02",
  }),
  product({
    code: "W-DRS-01",
    seed: 37,
    slug: "satin-forema-midi-kokkino",
    name: "Σατέν φόρεμα midi",
    categoryId: "women",
    subcategory: "foremata",
    price: 5995,
    compareAtPrice: 7995,
    description:
      "Ρευστό φόρεμα σε μήκος midi με λεπτές τιράντες και λοξό κόψιμο που ακολουθεί τη σιλουέτα. Ιδανικό για βραδινές εμφανίσεις και γιορτές.",
    materials: "100% πολυεστέρας με σατινέ υφή.",
    care: ["Πλύσιμο στο χέρι στους 30°C", "Μην στύβετε", "Σιδέρωμα από την ανάποδη"],
    colors: [C.red, C.black],
    sizes: CLOTHING_W,
    images: [
      { src: unsplash("1595777457583-95e059d581b8"), alt: "Σατέν φόρεμα midi σε κόκκινο" },
      { src: unsplashDetail("1595777457583-95e059d581b8", 0.5, 0.4, 2), alt: "Σατέν φόρεμα midi — λεπτομέρεια υφάσματος" },
    ],
    badges: b("sale", "bestseller"),
    popularity: 95,
    createdAt: "2026-09-15",
  }),
  product({
    code: "W-KNT-01",
    seed: 41,
    slug: "plekto-pontso-ekrou",
    name: "Πλεκτό πόντσο με κρόσσια",
    categoryId: "women",
    subcategory: "pleka",
    price: 4995,
    description:
      "Αέρινο πλεκτό σε χαλαρή ύφανση με κρόσσια στο τελείωμα. Ρίχνεται πάνω από τους ώμους ή φοριέται πάνω από απλό top.",
    materials: "55% βαμβάκι, 45% ακρυλικό.",
    care: ["Πλύσιμο στο χέρι σε κρύο νερό", "Στέγνωμα σε οριζόντια θέση", "Όχι στεγνωτήριο"],
    colors: [C.ecru],
    sizes: ONE_SIZE,
    images: [
      { src: unsplash("1434389677669-e08b4cac3105"), alt: "Πλεκτό πόντσο σε εκρού σε κρεμάστρα" },
      { src: unsplashDetail("1434389677669-e08b4cac3105", 0.5, 0.55, 2.2), alt: "Πλεκτό πόντσο — λεπτομέρεια πλέξης" },
    ],
    badges: b("bestseller"),
    popularity: 91,
    createdAt: "2026-08-20",
  }),
  product({
    code: "W-KNT-02",
    seed: 53,
    slug: "poulover-plekto-portokali",
    name: "Πουλόβερ με στρογγυλή λαιμόκοψη",
    categoryId: "women",
    subcategory: "pleka",
    price: 3995,
    description:
      "Μαλακό πουλόβερ με ελαφρώς χαλαρή γραμμή και ριμπ τελειώματα. Ένα ζεστό χρώμα για τις γκρίζες μέρες του χειμώνα.",
    materials: "50% μαλλί merino, 50% ακρυλικό.",
    care: ["Πλύσιμο στο πρόγραμμα μάλλινων στους 30°C", "Στέγνωμα σε οριζόντια θέση"],
    colors: [C.orange, C.ecru, C.grey],
    sizes: CLOTHING_W,
    images: [
      { src: unsplash("1578587018452-892bacefd3f2"), alt: "Πουλόβερ σε πορτοκαλί" },
      { src: unsplashDetail("1578587018452-892bacefd3f2", 0.5, 0.5, 2), alt: "Πουλόβερ — λεπτομέρεια πλέξης" },
    ],
    badges: b("new"),
    popularity: 72,
    createdAt: "2026-12-05",
  }),
  product({
    code: "W-PNT-01",
    seed: 67,
    slug: "tzin-mom-fit",
    name: "Τζιν mom fit ψηλόμεσο",
    categoryId: "women",
    subcategory: "pantelonia",
    price: 4995,
    description:
      "Ψηλόμεσο τζιν με χαλαρή γραμμή στους γοφούς και ίσιο πόδι που στενεύει ελαφρώς στον αστράγαλο. Πέντε τσέπες, κλείσιμο με φερμουάρ και κουμπί.",
    materials: "100% βαμβάκι denim.",
    care: ["Πλύσιμο στους 30°C από την ανάποδη", "Πλύσιμο με παρόμοια χρώματα"],
    colors: [C.denim, C.darkDenim],
    sizes: ["24", "26", "28", "30", "32"],
    images: [
      { src: unsplash("1598554747436-c9293d6a588f"), alt: "Τζιν mom fit με λευκό top" },
      { src: unsplashDetail("1598554747436-c9293d6a588f", 0.5, 0.65, 2), alt: "Τζιν mom fit — λεπτομέρεια" },
    ],
    badges: b("bestseller"),
    popularity: 93,
    createdAt: "2026-07-10",
  }),
  product({
    code: "W-PNT-02",
    seed: 79,
    slug: "pantaloni-jogger-saten",
    name: "Παντελόνι jogger με λάστιχο",
    categoryId: "women",
    subcategory: "pantelonia",
    price: 4595,
    description:
      "Άνετο παντελόνι με λάστιχο και κορδόνι στη μέση, πιέτες μπροστά και λάστιχο στο τελείωμα. Συνδυάζεται με αθλητικά ή με ψηλοτάκουνα.",
    materials: "68% βισκόζη, 28% πολυεστέρας, 4% ελαστάνη.",
    care: ["Πλύσιμο στους 30°C", "Σιδέρωμα σε μέτρια θερμοκρασία"],
    colors: [C.rose, C.black],
    sizes: CLOTHING_W,
    images: [
      { src: unsplash("1594633312681-425c7b97ccd1"), alt: "Παντελόνι jogger σε σάπιο μήλο" },
      { src: unsplashDetail("1594633312681-425c7b97ccd1", 0.5, 0.4, 2), alt: "Παντελόνι jogger — λεπτομέρεια μέσης" },
    ],
    badges: [],
    popularity: 55,
    createdAt: "2026-06-01",
  }),

  // ───────────── ΑΝΔΡΑΣ ─────────────
  product({
    code: "M-SUIT-01",
    seed: 83,
    slug: "kostoumi-slim-navy",
    name: "Κοστούμι slim fit σε navy",
    categoryId: "men",
    subcategory: "kostoumia",
    price: 28900,
    description:
      "Κοστούμι δύο τεμαχίων με σακάκι δύο κουμπιών και στενό παντελόνι. Ελαφριά, ευέλικτη ύφανση για όλη την ημέρα, από το γραφείο ως το βράδυ.",
    materials: "Κύριο ύφασμα: 98% μαλλί, 2% ελαστάνη. Φόδρα: 100% βισκόζη.",
    care: ["Μόνο στεγνό καθάρισμα", "Αποθήκευση σε κρεμάστρα με θήκη"],
    colors: [C.navy, C.black],
    sizes: ["46", "48", "50", "52", "54", "56"],
    images: [
      { src: unsplash("1617137968427-85924c800a22"), alt: "Κοστούμι slim fit σε navy" },
      { src: unsplash("1507679799987-c73779587ccf"), alt: "Κοστούμι slim fit — λεπτομέρεια σακακιού" },
    ],
    badges: b("new"),
    popularity: 80,
    createdAt: "2026-11-20",
  }),
  product({
    code: "M-SUIT-02",
    seed: 97,
    slug: "kostoumi-karo-trimero",
    name: "Κοστούμι καρό τριών τεμαχίων",
    categoryId: "men",
    subcategory: "kostoumia",
    price: 24900,
    compareAtPrice: 31900,
    description:
      "Σακάκι, γιλέκο και παντελόνι σε μπλε καρό. Δομημένοι ώμοι και ελαφριά μέση για μια σύγχρονη εκδοχή της κλασικής ραπτικής.",
    materials: "70% μαλλί, 30% πολυεστέρας.",
    care: ["Μόνο στεγνό καθάρισμα"],
    colors: [C.check],
    sizes: ["46", "48", "50", "52", "54"],
    images: [
      { src: unsplash("1594938298603-c8148c4dae35"), alt: "Κοστούμι καρό τριών τεμαχίων" },
      { src: unsplashDetail("1594938298603-c8148c4dae35", 0.5, 0.35, 2), alt: "Κοστούμι καρό — λεπτομέρεια γιλέκου" },
    ],
    badges: b("sale"),
    popularity: 58,
    createdAt: "2026-09-01",
  }),
  product({
    code: "M-BLZ-01",
    seed: 101,
    slug: "sakaki-blazer-gkri",
    name: "Σακάκι blazer μελανζέ",
    categoryId: "men",
    subcategory: "kostoumia",
    price: 17900,
    description:
      "Μονόπετο blazer σε γκρι μελανζέ, με μαλακούς ώμους χωρίς βάτες. Συνδυάζεται με τζιν ή chinos για ένα smart casual σύνολο.",
    materials: "60% μαλλί, 40% πολυεστέρας.",
    care: ["Μόνο στεγνό καθάρισμα"],
    colors: [C.grey],
    sizes: ["46", "48", "50", "52", "54"],
    images: [
      { src: unsplash("1608234808654-2a8875faa7fd"), alt: "Σακάκι blazer σε γκρι μελανζέ" },
      { src: unsplashDetail("1608234808654-2a8875faa7fd", 0.5, 0.4, 2), alt: "Σακάκι blazer — λεπτομέρεια πέτου" },
    ],
    badges: [],
    popularity: 47,
    createdAt: "2026-10-12",
  }),
  product({
    code: "M-JKT-01",
    seed: 113,
    slug: "dermatino-biker-jacket",
    name: "Δερμάτινο biker jacket",
    categoryId: "men",
    subcategory: "panoforia",
    price: 22900,
    description:
      "Κλασικό biker από μαλακό δέρμα με λοξό φερμουάρ, μεταλλικά εξαρτήματα και τσέπες με φερμουάρ. Αποκτά χαρακτήρα με τον χρόνο.",
    materials: "100% δέρμα αιγοπροβάτων. Φόδρα: 100% πολυεστέρας.",
    care: ["Ειδικός καθαρισμός δέρματος", "Αποφύγετε την παρατεταμένη υγρασία"],
    colors: [C.black, C.brown],
    sizes: CLOTHING_M,
    images: [
      { src: unsplash("1551028719-00167b16eac5"), alt: "Δερμάτινο biker jacket σε μαύρο" },
      { src: unsplash("1520975954732-35dd22299614"), alt: "Δερμάτινο biker jacket — styling" },
    ],
    badges: b("bestseller"),
    popularity: 97,
    createdAt: "2026-09-25",
  }),
  product({
    code: "M-JKT-02",
    seed: 127,
    slug: "bomber-jacket-kamilo",
    name: "Bomber jacket σουέτ αίσθησης",
    categoryId: "men",
    subcategory: "panoforia",
    price: 11900,
    description:
      "Ελαφρύ bomber με ριμπ γιακά, μανσέτες και τελείωμα. Μαλακή, βελουδένια αίσθηση και εσωτερική τσέπη.",
    materials: "100% πολυεστέρας με υφή σουέτ.",
    care: ["Πλύσιμο στο χέρι σε κρύο νερό", "Όχι στεγνωτήριο"],
    colors: [C.camel, C.olive],
    sizes: CLOTHING_M,
    images: [
      { src: unsplash("1591047139829-d91aecb6caea"), alt: "Bomber jacket σε καμηλό" },
      { src: unsplashDetail("1591047139829-d91aecb6caea", 0.5, 0.3, 2), alt: "Bomber jacket — λεπτομέρεια γιακά" },
    ],
    badges: b("new"),
    popularity: 69,
    createdAt: "2026-12-01",
  }),
  product({
    code: "M-SHT-01",
    seed: 131,
    slug: "poukamiso-tzin",
    name: "Πουκάμισο denim",
    categoryId: "men",
    subcategory: "poukamisa",
    price: 4995,
    description:
      "Πουκάμισο από μαλακό denim με κλασικό γιακά και δύο τσέπες στο στήθος. Φοριέται κλειστό ή ανοιχτό σαν ελαφρύ overshirt.",
    materials: "100% βαμβάκι.",
    care: ["Πλύσιμο στους 30°C", "Σιδέρωμα σε μέτρια θερμοκρασία"],
    colors: [C.denim],
    sizes: CLOTHING_M,
    images: [
      { src: unsplash("1596755094514-f87e34085b2c"), alt: "Πουκάμισο denim σε κρεμάστρα" },
      { src: unsplashDetail("1596755094514-f87e34085b2c", 0.5, 0.3, 2.2), alt: "Πουκάμισο denim — λεπτομέρεια γιακά" },
    ],
    badges: [],
    popularity: 61,
    createdAt: "2026-08-05",
  }),
  product({
    code: "M-TEE-01",
    seed: 139,
    slug: "vamvakero-t-shirt",
    name: "Βαμβακερό t-shirt heavyweight",
    categoryId: "men",
    subcategory: "poukamisa",
    price: 1995,
    description:
      "Βασικό t-shirt από πυκνό βαμβακερό ζέρσεϊ με στρογγυλή λαιμόκοψη και ίσια γραμμή. Κρατά το σχήμα του πλύση με την πλύση.",
    materials: "100% οργανικό βαμβάκι, 220 g/m².",
    care: ["Πλύσιμο στους 30°C", "Σιδέρωμα από την ανάποδη"],
    colors: [C.white, C.black, C.grey],
    sizes: CLOTHING_M,
    images: [
      { src: unsplash("1521572163474-6864f9cf17ab"), alt: "Βαμβακερό t-shirt σε λευκό" },
      { src: unsplash("1618354691373-d851c5c3a990"), alt: "Βαμβακερό t-shirt σε μαύρο" },
      { src: unsplash("1564584217132-2271feaeb3c5"), alt: "Βαμβακερό t-shirt σε γκρι" },
    ],
    badges: b("bestseller"),
    popularity: 99,
    createdAt: "2026-05-15",
  }),
  product({
    code: "M-JNS-01",
    seed: 151,
    slug: "tzin-straight-skouro",
    name: "Τζιν straight fit",
    categoryId: "men",
    subcategory: "pantelonia",
    price: 5995,
    description:
      "Τζιν με ίσια γραμμή από τον γοφό ως το τελείωμα και κλασικό σκούρο ξέβαμμα. Ελαφριά ελαστικότητα για άνεση όλη μέρα.",
    materials: "98% βαμβάκι, 2% ελαστάνη.",
    care: ["Πλύσιμο στους 30°C από την ανάποδη", "Πλύσιμο με σκούρα χρώματα"],
    colors: [C.darkDenim],
    sizes: ["30", "31", "32", "33", "34", "36"],
    images: [
      { src: unsplash("1542272604-787c3835535d"), alt: "Τζιν straight fit διπλωμένο" },
      { src: unsplash("1624378439575-d8705ad7ae80"), alt: "Τζιν straight fit — εμπρός" },
    ],
    badges: [],
    popularity: 74,
    createdAt: "2026-07-22",
  }),

  // ───────────── ΑΞΕΣΟΥΑΡ ─────────────
  product({
    code: "A-BAG-01",
    seed: 163,
    slug: "dermatini-tsanta-xeiros",
    name: "Δερμάτινη τσάντα χειρός",
    categoryId: "accessories",
    subcategory: "tsantes",
    price: 12900,
    description:
      "Δομημένη τσάντα χειρός με κοντή λαβή και αποσπώμενο λουράκι ώμου. Εσωτερικές θήκες για κινητό και κάρτες.",
    materials: "Εξωτερικό: 100% βοδινό δέρμα. Φόδρα: 100% βαμβάκι.",
    care: ["Καθαρισμός με στεγνό, μαλακό πανί", "Φύλαξη στη θήκη σκόνης"],
    colors: [C.red, C.black],
    sizes: ONE_SIZE,
    images: [
      { src: unsplash("1584917865442-de89df76afd3"), alt: "Δερμάτινη τσάντα χειρός σε κόκκινο" },
      { src: unsplashDetail("1584917865442-de89df76afd3", 0.5, 0.45, 2), alt: "Δερμάτινη τσάντα — λεπτομέρεια κουμπώματος" },
    ],
    badges: b("new", "bestseller"),
    popularity: 90,
    createdAt: "2026-11-10",
  }),
  product({
    code: "A-BAG-02",
    seed: 173,
    slug: "sakidio-navy",
    name: "Σακίδιο πλάτης minimal",
    categoryId: "accessories",
    subcategory: "tsantes",
    price: 7900,
    description:
      "Αδιάβροχο σακίδιο με καθαρές γραμμές, θήκη laptop έως 15'' και κρυφή πίσω τσέπη. Για την πόλη και τα ταξίδια.",
    materials: "100% πολυεστέρας με αδιάβροχη επίστρωση.",
    care: ["Καθαρισμός με υγρό πανί"],
    colors: [C.navy, C.black],
    sizes: ONE_SIZE,
    images: [
      { src: unsplash("1553062407-98eeb64c6a62"), alt: "Σακίδιο πλάτης σε navy" },
      { src: unsplashDetail("1553062407-98eeb64c6a62", 0.5, 0.4, 2), alt: "Σακίδιο πλάτης — λεπτομέρεια" },
    ],
    badges: [],
    popularity: 52,
    createdAt: "2026-06-18",
  }),
  product({
    code: "A-SUN-01",
    seed: 181,
    slug: "gyalia-iliou-strogyla",
    name: "Στρογγυλά γυαλιά ηλίου",
    categoryId: "accessories",
    subcategory: "gyalia",
    price: 6900,
    description:
      "Στρογγυλός μεταλλικός σκελετός με πράσινους φακούς. Προστασία UV400 και θήκη μεταφοράς.",
    materials: "Σκελετός: μέταλλο. Φακοί: πολυκαρβονικό, UV400.",
    care: ["Καθαρισμός με το πανάκι μικροϊνών", "Φύλαξη στη θήκη"],
    colors: [C.tortoise],
    sizes: ONE_SIZE,
    images: [
      { src: unsplash("1511499767150-a48a237f0083"), alt: "Στρογγυλά γυαλιά ηλίου" },
      { src: unsplashDetail("1511499767150-a48a237f0083", 0.5, 0.5, 2.2), alt: "Στρογγυλά γυαλιά ηλίου — λεπτομέρεια" },
    ],
    badges: b("sale"),
    compareAtPrice: 8900,
    popularity: 66,
    createdAt: "2026-05-02",
  }),
  product({
    code: "A-SUN-02",
    seed: 191,
    slug: "gyalia-iliou-mavra",
    name: "Γυαλιά ηλίου με κοκάλινο σκελετό",
    categoryId: "accessories",
    subcategory: "gyalia",
    price: 5900,
    description:
      "Διαχρονικό σχήμα με κοκάλινο μαύρο σκελετό και σκούρους φακούς. Ταιριάζει σε σχεδόν κάθε πρόσωπο.",
    materials: "Σκελετός: οξική κυτταρίνη. Φακοί: πολυκαρβονικό, UV400.",
    care: ["Καθαρισμός με το πανάκι μικροϊνών"],
    colors: [C.black],
    sizes: ONE_SIZE,
    images: [
      { src: unsplash("1572635196237-14b3f281503f"), alt: "Μαύρα γυαλιά ηλίου" },
      { src: unsplashDetail("1572635196237-14b3f281503f", 0.5, 0.5, 2), alt: "Μαύρα γυαλιά ηλίου — λεπτομέρεια" },
    ],
    badges: [],
    popularity: 70,
    createdAt: "2026-04-11",
  }),
  product({
    code: "A-WAL-01",
    seed: 197,
    slug: "dermatino-portofoli",
    name: "Δερμάτινο πορτοφόλι",
    categoryId: "accessories",
    subcategory: "dermatina",
    price: 4500,
    description:
      "Λεπτό πορτοφόλι από φυτικά δεψασμένο δέρμα με οκτώ θήκες καρτών και θήκη χαρτονομισμάτων.",
    materials: "100% βοδινό δέρμα, φυτική δέψη.",
    care: ["Καθαρισμός με στεγνό πανί", "Περιποίηση με κρέμα δέρματος κατά διαστήματα"],
    colors: [C.brown, C.black],
    sizes: ONE_SIZE,
    images: [
      { src: unsplash("1627123424574-724758594e93"), alt: "Δερμάτινο πορτοφόλι σε καφέ" },
      { src: unsplashDetail("1627123424574-724758594e93", 0.5, 0.5, 2), alt: "Δερμάτινο πορτοφόλι — λεπτομέρεια ραφής" },
    ],
    badges: b("new"),
    popularity: 63,
    createdAt: "2026-12-08",
  }),
  product({
    code: "A-SHO-01",
    seed: 211,
    slug: "dermatina-brogues",
    name: "Δερμάτινα παπούτσια brogue",
    categoryId: "accessories",
    subcategory: "ypodimata",
    price: 13900,
    description:
      "Κλασικά brogues με διάτρητες λεπτομέρειες, δερμάτινη φόδρα και σόλα από καουτσούκ για σταθερό βήμα.",
    materials: "Επάνω μέρος και φόδρα: 100% δέρμα. Σόλα: καουτσούκ.",
    care: ["Γυάλισμα με κρέμα παπουτσιών", "Χρήση καλαποδιών για τη διατήρηση του σχήματος"],
    colors: [C.brown],
    sizes: ["40", "41", "42", "43", "44", "45"],
    images: [
      { src: unsplash("1614252235316-8c857d38b5f4"), alt: "Δερμάτινα παπούτσια brogue σε καφέ" },
      { src: unsplashDetail("1614252235316-8c857d38b5f4", 0.5, 0.5, 2), alt: "Brogues — λεπτομέρεια διάτρησης" },
    ],
    badges: [],
    popularity: 57,
    createdAt: "2026-10-28",
  }),
  product({
    code: "W-TOP-01",
    seed: 223,
    slug: "plekti-zaketa-ekrou",
    name: "Πλεκτή ζακέτα με κουμπιά",
    categoryId: "women",
    subcategory: "pleka",
    price: 5495,
    description:
      "Ζακέτα σε χοντρή πλέξη με κουμπιά από ταρταρούγα και χαλαρή γραμμή. Το κομμάτι που θα φοράτε από το φθινόπωρο ως την άνοιξη.",
    materials: "45% μαλλί, 40% ακρυλικό, 15% αλπακά.",
    care: ["Πλύσιμο στο χέρι σε κρύο νερό", "Στέγνωμα σε οριζόντια θέση"],
    colors: [C.ecru, C.camel],
    sizes: CLOTHING_W,
    images: [
      { src: unsplash("1475180098004-ca77a66827be"), alt: "Πλεκτή ζακέτα σε εκρού" },
      { src: unsplashDetail("1475180098004-ca77a66827be", 0.5, 0.45, 2), alt: "Πλεκτή ζακέτα — λεπτομέρεια πλέξης" },
    ],
    badges: b("new"),
    popularity: 77,
    createdAt: "2026-11-30",
  }),
];
