import type { Metadata } from "next";
import { InfoPage, BizValue } from "@/components/content/info-page";
import { ContactForm } from "@/components/forms/contact-form";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Επικοινωνία", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  const b = siteConfig.business;
  return (
    <InfoPage title="Επικοινωνία" eyebrow="Είμαστε εδώ για εσάς" prose={false} intro="Στείλτε μας μήνυμα για οποιαδήποτε ερώτηση σχετικά με παραγγελίες, μεγέθη ή επιστροφές.">
      <div className="grid gap-12 md:grid-cols-[1fr_260px]">
        <ContactForm />
        <aside className="space-y-6 text-[14px]">
          <div>
            <p className="label mb-2">ΚΑΤΑΣΤΗΜΑ</p>
            <p><BizValue value={b.address} placeholder="Διεύθυνση καταστήματος" /></p>
            <p>{b.city}</p>
          </div>
          <div>
            <p className="label mb-2">ΤΗΛΕΦΩΝΟ</p>
            {b.phone ? <a href={`tel:${b.phone.replace(/\s/g, "")}`} className="link-hover">{b.phone}</a> : <BizValue value="" placeholder="Τηλέφωνο" />}
          </div>
          <div>
            <p className="label mb-2">EMAIL</p>
            {b.email ? <a href={`mailto:${b.email}`} className="link-hover">{b.email}</a> : <BizValue value="" placeholder="Email" />}
          </div>
          <div>
            <p className="label mb-2">ΩΡΑΡΙΟ</p>
            {b.hours.length ? b.hours.map((h) => <p key={h.days}>{h.days}: {h.hours}</p>) : <BizValue value="" placeholder="Ωράριο λειτουργίας" />}
          </div>
        </aside>
      </div>
    </InfoPage>
  );
}
