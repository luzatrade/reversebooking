export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      {/* SiteHeader via ConditionalSiteHeader; SiteFooter via AppFooter in root layout */}
      <main className="flex-1">{children}</main>
    </div>
  );
}