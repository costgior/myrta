import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/content/info-page";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Συχνές ερωτήσεις", alternates: { canonical: "/faq" } };

const FAQ: { q: string; a: React.ReactNode; text: string }[] = [
  { q: "Πόσο κοστίζει η αποστολή;", text: "Η αποστολή με courier κοστίζει 3,90 € και είναι δωρεάν για αγορές άνω των 50 €. Η παραλαβή από το κατάστημα στη Λάρισα είναι πάντα δωρεάν.", a: <>Η αποστολή με courier κοστίζει 3,90 € και είναι <strong>δωρεάν για αγορές άνω των 50 €</strong>. Η παραλαβή από το κατάστημα στη Λάρισα είναι πάντα δωρεάν. Δείτε όλες τις επιλογές στη σελίδα <Link href="/shipping">Αποστολές</Link>.</> },
  { q: "Πότε θα παραλάβω την παραγγελία μου;", text: `Συνήθως σε ${siteConfig.policies.deliveryDays} για την ηπειρωτική Ελλάδα.`, a: <>Συνήθως σε {siteConfig.policies.deliveryDays} για την ηπειρωτική Ελλάδα και σε {siteConfig.policies.remoteAreaDeliveryDays} για νησιά και δυσπρόσιτες περιοχές.</> },
  { q: "Ποιοι τρόποι πληρωμής υπάρχουν;", text: "Αντικαταβολή, τραπεζική κατάθεση και πληρωμή στο κατάστημα. Η πληρωμή με κάρτα online θα είναι σύντομα διαθέσιμη.", a: <>Αντικαταβολή, τραπεζική κατάθεση και πληρωμή στο κατάστημα (για παραλαβή από εκεί). Η πληρωμή με κάρτα online θα είναι σύντομα διαθέσιμη.</> },
  { q: "Μπορώ να αλλάξω ή να επιστρέψω ένα προϊόν;", text: `Ναι, εντός ${siteConfig.policies.returnDays} ημερών, εφόσον είναι αφόρετο και με τις ετικέτες του.`, a: <>Ναι, εντός {siteConfig.policies.returnDays} ημερών, εφόσον είναι αφόρετο και με τις ετικέτες του. Δείτε τη σελίδα <Link href="/returns">Επιστροφές & αλλαγές</Link>.</> },
  { q: "Πώς βρίσκω το σωστό μέγεθος;", text: "Σε κάθε προϊόν θα βρείτε τον οδηγό μεγεθών με αναλυτικές μετρήσεις.", a: <>Σε κάθε προϊόν θα βρείτε τον «Οδηγό μεγεθών» με αναλυτικές μετρήσεις. Αν είστε ανάμεσα σε δύο μεγέθη, προτείνουμε το μεγαλύτερο — και η αλλαγή στο κατάστημα είναι δωρεάν.</> },
  { q: "Χρειάζομαι λογαριασμό για να αγοράσω;", text: "Όχι. Μπορείτε να ολοκληρώσετε την αγορά ως επισκέπτης.", a: <>Όχι. Μπορείτε να ολοκληρώσετε την αγορά ως επισκέπτης.</> },
  { q: "Μπορώ να δω τα προϊόντα στο κατάστημα;", text: "Ναι, στο κατάστημά μας στη Λάρισα.", a: <>Ναι, θα σας περιμένουμε στο κατάστημά μας στη Λάρισα. Δείτε τα στοιχεία στη σελίδα <Link href="/contact">Επικοινωνία</Link>.</> },
];

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.text } })),
  };
  return (
    <InfoPage title="Συχνές ερωτήσεις" eyebrow="Εξυπηρέτηση" intro="Οι απαντήσεις στις πιο συνηθισμένες ερωτήσεις για παραγγελίες, αποστολές και επιστροφές.">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="border-t border-sand">
        {FAQ.map((f) => (
          <details key={f.q} className="group border-b border-sand py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-medium text-ink [&::-webkit-details-marker]:hidden">
              {f.q}
              <span className="text-xl leading-none transition-transform group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p className="mt-3 mb-0">{f.a}</p>
          </details>
        ))}
      </div>
      <p className="mt-10">Δεν βρήκατε αυτό που ψάχνετε; <Link href="/contact">Επικοινωνήστε μαζί μας</Link>.</p>
    </InfoPage>
  );
}
