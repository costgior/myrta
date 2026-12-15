import { PageHeader } from "@/components/catalog/page-header";

/** Layout for text pages (policies, help). */
export function InfoPage({ title, eyebrow, intro, children, template, prose = true }: { title: string; eyebrow?: string; intro?: string; children: React.ReactNode; template?: boolean; prose?: boolean }) {
  return (
    <>
      <PageHeader crumbs={[{ href: "/", label: "Αρχική" }, { label: title }]} eyebrow={eyebrow} title={title} text={intro} />
      <div className="container-x">
        <div className={prose ? "max-w-3xl" : "max-w-5xl"}>
          {template && (
            <p className="mb-8 border-l-2 border-taupe bg-ivory px-4 py-3 text-[13px] text-charcoal">
              Πρότυπο κείμενο: πρέπει να συμπληρωθεί με τα στοιχεία της επιχείρησης και να ελεγχθεί από νομικό σύμβουλο πριν από τη δημοσίευση.
            </p>
          )}
          <div className={prose ? "prose-shop" : undefined}>{children}</div>
        </div>
      </div>
    </>
  );
}

/** Renders a configured business value, or a visible placeholder if it is missing. */
export function BizValue({ value, placeholder }: { value: string; placeholder: string }) {
  return value ? <>{value}</> : <span className="bg-sand px-1 text-muted">[{placeholder}]</span>;
}
