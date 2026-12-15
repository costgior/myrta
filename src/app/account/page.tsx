import type { Metadata } from "next";
import { AccountView } from "@/components/checkout/account-view";
import { PageHeader } from "@/components/catalog/page-header";

export const metadata: Metadata = { title: "Ο λογαριασμός μου", robots: { index: false } };

export default function AccountPage() {
  return (
    <>
      <PageHeader crumbs={[{ href: "/", label: "Αρχική" }, { label: "Λογαριασμός" }]} title="Ο λογαριασμός μου" />
      <AccountView />
    </>
  );
}
