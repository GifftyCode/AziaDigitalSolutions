import { Header } from "@/components/layout/header";

/**
 * Layout for all public marketing pages.
 * The footer is mounted here in the next feature.
 */
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main">{children}</main>
    </>
  );
}
