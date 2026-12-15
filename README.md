# MYRTA — e-shop ένδυσης (Λάρισα)

Λειτουργικό MVP ηλεκτρονικού καταστήματος μόδας: κατάλογος με φίλτρα, σελίδες προϊόντων, καλάθι, δοκιμαστικό ταμείο, λίστα επιθυμιών, σελίδες πληροφοριών και cookie consent. Όλο το περιεχόμενο για τους πελάτες είναι στα ελληνικά, οι τιμές σε € με ελληνική μορφοποίηση.

> **Σημαντικό:** τα προϊόντα, οι τιμές, το απόθεμα και οι φωτογραφίες είναι **δοκιμαστικά (demo)**. Το ταμείο **δεν χρεώνει** και **δεν αποθηκεύει** παραγγελίες. Τα στοιχεία της επιχείρησης είναι κενά μέχρι να τα συμπληρώσετε.

## Τεχνολογίες

- Next.js 16 (App Router, Turbopack), React 19, TypeScript
- Tailwind CSS v4 (design tokens στο `src/app/globals.css`)
- lucide-react (εικονίδια)
- Καμία άλλη εξάρτηση

## Εγκατάσταση & εκτέλεση

Χρειάζεστε Node.js 20.9 ή νεότερο.

```powershell
npm install
```

```powershell
npm run dev
```

Ανοίξτε http://localhost:3000.

Production build:

```powershell
npm run build
```

```powershell
npm start
```

Έλεγχος τύπων:

```powershell
npm run lint
```

Προαιρετική μεταβλητή περιβάλλοντος (για canonical URLs, sitemap, structured data):

```
NEXT_PUBLIC_SITE_URL=https://www.to-domain-sas.gr
```

## Δημοσίευση

### GitHub Pages (στατική έκδοση)

Κάθε push στο `main` χτίζει και δημοσιεύει το site μέσω του `.github/workflows/pages.yml` στη διεύθυνση `https://<user>.github.io/<repo>/`.

Εφάπαξ ρύθμιση στο GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Τοπικά:

```powershell
npm run build:pages
```

```powershell
npm run preview:pages
```

Στη στατική έκδοση δεν υπάρχει server: τα API routes παραλείπονται και η ίδια δοκιμαστική λογική (ταμείο, αναζήτηση, φόρμες) εκτελείται στον browser (`src/lib/services/client.ts`). Για πραγματικές πληρωμές, βάση δεδομένων και email χρειάζεται server (π.χ. Vercel).

### Vercel / Node server (πλήρης έκδοση)

Εισαγωγή του repo στο Vercel ή `npm run build` και `npm start`. Τα API routes είναι τα αρχεία `src/app/api/**/route.api.ts`.

## Δομή

```
src/
  app/                    Σελίδες (App Router) και API routes
    page.tsx              Αρχική
    shop/, shop/[category]  Κατάλογος (φίλτρα & ταξινόμηση στο URL)
    product/[slug]        Σελίδα προϊόντος (+ JSON-LD Product)
    cart/, checkout/      Καλάθι, ταμείο, επιβεβαίωση
    wishlist/, account/, search/
    about, contact, faq, shipping, returns, privacy, terms
    admin/                Προεπισκόπηση διαχείρισης (μόνο ανάγνωση)
    api/products          GET κατάλογος/αναζήτηση · POST → 501 μέχρι να υπάρξει DB
    api/orders            Δοκιμαστική παραγγελία (έλεγχος στον server)
    api/newsletter, api/contact   Έλεγχος φόρμας (δεν αποθηκεύεται / δεν αποστέλλεται)
  components/             Επαναχρησιμοποιήσιμα components (layout, product, cart, catalog, checkout, …)
  config/site.ts          ⚙️ Ρυθμίσεις επιχείρησης, ανακοινώσεις, αποστολές, πληρωμές
  data/demo/              🧪 Δοκιμαστικά δεδομένα (κατηγορίες, προϊόντα, φωτογραφίες)
  lib/
    types.ts              Τύποι domain (Product, Variant, Order, …)
    repository/           Επίπεδο δεδομένων (interface + demo υλοποίηση)
    checkout.ts           Κόστη αποστολής/πληρωμής, επικύρωση (κοινή σε client & server)
    format.ts             Μορφοποίηση τιμών (el-GR, EUR) και κεφαλαία χωρίς τόνους
    image-loader.ts       Loader για next/image
```

## Ρυθμίσεις (χωρίς κώδικα)

Όλα στο `src/config/site.ts`:

- **Στοιχεία επιχείρησης** (επωνυμία, ΑΦΜ, ΔΟΥ, ΓΕΜΗ, διεύθυνση, τηλέφωνο, email, ωράριο). Όσα λείπουν εμφανίζονται ως `[placeholder]` στις σελίδες Επικοινωνία, Όροι και Απόρρητο, ώστε να φαίνεται τι πρέπει να συμπληρωθεί.
- **Announcement bar**: λίστα μηνυμάτων (κενή λίστα = κρυφή μπάρα).
- **Τρόποι αποστολής**: όνομα, κόστος, όριο δωρεάν αποστολής, ενεργοποίηση.
- **Τρόποι πληρωμής**: αντικαταβολή (με χρέωση), τραπεζική κατάθεση, πληρωμή στο κατάστημα. Η κάρτα εμφανίζεται ως «Σύντομα» και είναι απενεργοποιημένη μέχρι να συνδεθεί πάροχος.
- **Πολιτικές**: ημέρες επιστροφής, χρόνοι παράδοσης.

Το brand («MYRTA») είναι προσωρινό: αλλάξτε `siteConfig.name` και το `components/brand/logo.tsx` (ή βάλτε SVG λογότυπο).

## Δοκιμαστικά δεδομένα

- `src/data/demo/products.ts`: 22 προϊόντα σε 3 κατηγορίες, με χρώματα, μεγέθη, απόθεμα ανά παραλλαγή (SKU), εκπτώσεις και badges (ΝΕΟ / ΕΚΠΤΩΣΗ / BEST SELLER). Όλα έχουν `isDemo: true` και εμφανίζουν την ένδειξη «Δοκιμαστικό προϊόν (demo)».
- Φωτογραφίες: royalty-free από το [Unsplash](https://unsplash.com/license). Η δεύτερη φωτογραφία πολλών προϊόντων είναι κοντινό κάδρο της ίδιας εικόνας. Αντικαταστήστε τες με δικές σας φωτογραφίες προϊόντων.
- Προσθήκη κατηγορίας: νέο αντικείμενο στο `src/data/demo/categories.ts` (εμφανίζεται αυτόματα σε μενού, footer, φίλτρα και sitemap).

## Λειτουργίες

- Καλάθι (side drawer + σελίδα) με αποθήκευση στο `localStorage`, συγχρονισμό μεταξύ καρτελών και όριο ποσότητας ανά απόθεμα.
- Γρήγορη προσθήκη από την κάρτα προϊόντος, λίστα επιθυμιών, ζωντανή αναζήτηση (χωρίς τόνους).
- Φίλτρα μεγέθους / χρώματος / τιμής / κατηγορίας / συλλογής, ταξινόμηση, φίλτρα σε drawer για κινητά. Τα φίλτρα αποθηκεύονται στο URL, οπότε μπορείτε να μοιραστείτε μια φιλτραρισμένη σελίδα.
- Ταμείο: επικύρωση ελληνικού τηλεφώνου και Τ.Κ., περιφέρειες, παραλαβή από κατάστημα, χρέωση αντικαταβολής, πρόοδος για δωρεάν αποστολή. Ο server ξαναϋπολογίζει τιμές και ελέγχει απόθεμα· δεν εμπιστεύεται τις τιμές του browser.
- Cookie consent (Αποδοχή / Απόρριψη / Προτιμήσεις), με επαναφορά από το footer. Το `useCookieConsent()` δίνει την τρέχουσα επιλογή, ώστε να φορτώνετε analytics μόνο με συγκατάθεση.
- SEO: metadata ανά σελίδα, canonical, Open Graph, `sitemap.xml`, `robots.txt`, JSON-LD (Product, FAQPage).
- Προσβασιμότητα: skip link, ARIA σε dialogs/drawers, focus trap, Escape, `prefers-reduced-motion`.

## Από το MVP στην παραγωγή

### 1. Βάση δεδομένων
Υλοποιήστε το `CatalogRepository` (και το `CatalogAdminRepository`) στο `src/lib/repository/types.ts` με τη βάση της επιλογής σας (π.χ. PostgreSQL + Prisma/Drizzle, Supabase) και αλλάξτε μία γραμμή στο `src/lib/repository/index.ts`. Οι σελίδες δεν χρειάζονται αλλαγές. Τα demo δεδομένα μπορούν να χρησιμοποιηθούν ως seed.

### 2. Διαχείριση (admin)
Το `/admin` είναι προεπισκόπηση μόνο για ανάγνωση. Για πλήρη διαχείριση:
1. Προσθέστε πιστοποίηση (π.χ. Auth.js) και προστατέψτε τα `/admin` και `/api/admin/*`.
2. Υλοποιήστε τα `createProduct`, `updateProduct`, `deleteProduct`, `updateStock`, `upsertCategory`, `deleteCategory`.
3. Για φωτογραφίες: object storage (S3/R2/Supabase Storage/Cloudinary) και ένας κλάδος στο `src/lib/image-loader.ts` για resize από το CDN.

### 3. Πληρωμές
Συνδέστε πάροχο (π.χ. Stripe, Viva Wallet, Everypay) στο `src/app/api/orders/route.ts`: αποθήκευση παραγγελίας → δημιουργία payment session → επιβεβαίωση **μόνο μέσω webhook**. Μετά ενεργοποιήστε τη μέθοδο `card` στο `site.ts`. Τα στοιχεία κάρτας δεν πρέπει να περνούν ποτέ από τον δικό σας server.

### 4. Email, newsletter, φόρμα επικοινωνίας
Συνδέστε υπηρεσία email (π.χ. Brevo, Mailchimp, Resend) στα `api/newsletter` και `api/contact`, και αποστολή επιβεβαίωσης παραγγελίας.

### 5. Πριν από τη δημοσίευση
- Συμπληρώστε τα στοιχεία της επιχείρησης στο `site.ts`.
- Ζητήστε από νομικό να ελέγξει τα κείμενα Όρων, Απορρήτου και Επιστροφών (είναι πρότυπα).
- Αντικαταστήστε τα demo προϊόντα και τις φωτογραφίες.
- Ορίστε `NEXT_PUBLIC_SITE_URL`.
