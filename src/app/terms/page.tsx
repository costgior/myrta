import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage, BizValue } from "@/components/content/info-page";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Όροι χρήσης", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  const b = siteConfig.business;
  return (
    <InfoPage title="Όροι χρήσης" eyebrow="Νομικά" template>
      <h2>Στοιχεία επιχείρησης</h2>
      <p>
        <BizValue value={b.legalName} placeholder="Επωνυμία" /> · ΑΦΜ <BizValue value={b.vatNumber} placeholder="ΑΦΜ" /> · ΔΟΥ <BizValue value={b.taxOffice} placeholder="ΔΟΥ" /> · Αρ. ΓΕΜΗ <BizValue value={b.gemiNumber} placeholder="ΓΕΜΗ" /> · <BizValue value={b.address} placeholder="Διεύθυνση" />
      </p>
      <h2>Γενικά</h2>
      <p>Η χρήση του ηλεκτρονικού καταστήματος προϋποθέτει την αποδοχή των παρόντων όρων. Η επιχείρηση διατηρεί το δικαίωμα να τους τροποποιεί· οι αλλαγές ισχύουν από τη δημοσίευσή τους.</p>
      <h2>Τιμές</h2>
      <p>Όλες οι τιμές είναι σε ευρώ (€) και περιλαμβάνουν ΦΠΑ. Τα έξοδα αποστολής και τυχόν χρέωση αντικαταβολής εμφανίζονται πριν από την ολοκλήρωση της παραγγελίας.</p>
      <h2>Παραγγελίες</h2>
      <p>Η σύμβαση ολοκληρώνεται με την επιβεβαίωση της παραγγελίας από το κατάστημα. Σε περίπτωση μη διαθεσιμότητας θα επικοινωνήσουμε μαζί σας για αντικατάσταση ή ακύρωση.</p>
      <h2>Αποστολή, επιστροφές, υπαναχώρηση</h2>
      <p>Δείτε τις σελίδες <Link href="/shipping">Αποστολές</Link> και <Link href="/returns">Επιστροφές & αλλαγές</Link>.</p>
      <h2>Πνευματική ιδιοκτησία</h2>
      <p>Το περιεχόμενο του ιστοτόπου (κείμενα, φωτογραφίες, λογότυπα) προστατεύεται από τη νομοθεσία περί πνευματικής ιδιοκτησίας.</p>
      <h2>Επίλυση διαφορών</h2>
      <p>Για κάθε διαφορά εφαρμόζεται το ελληνικό δίκαιο. Ο καταναλωτής μπορεί να απευθυνθεί στον Συνήγορο του Καταναλωτή ή να χρησιμοποιήσει την ευρωπαϊκή πλατφόρμα ηλεκτρονικής επίλυσης διαφορών (ΗΕΔ).</p>
    </InfoPage>
  );
}
