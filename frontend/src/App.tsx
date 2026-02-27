import { SummaryDashboard } from '@/components/SummaryDashboard';
import { PicklesSalesSection } from '@/components/PicklesSalesSection';
import { InvestmentsSection } from '@/components/InvestmentsSection';
import { ProductsSection } from '@/components/ProductsSection';
import { CustomerOrdersSection } from '@/components/CustomerOrdersSection';
import { Separator } from '@/components/ui/separator';
import { Heart } from 'lucide-react';

export default function App() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'keino-app');

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* ── Header ─────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-30 bg-card/90 backdrop-blur-sm border-b border-border shadow-xs">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <span className="font-serif italic text-2xl font-normal tracking-tight text-foreground select-none">
            Keino
          </span>
          <nav className="flex items-center gap-5 text-sm text-muted-foreground">
            <a
              href="#overview"
              className="hover:text-foreground transition-colors hidden sm:inline"
            >
              Overview
            </a>
            <a
              href="#pickles"
              className="hover:text-foreground transition-colors hidden sm:inline"
            >
              Pickles
            </a>
            <a
              href="#investments"
              className="hover:text-foreground transition-colors hidden sm:inline"
            >
              Investments
            </a>
            <a
              href="#products"
              className="hover:text-foreground transition-colors hidden sm:inline"
            >
              Products
            </a>
            <a
              href="#customer-orders"
              className="hover:text-foreground transition-colors hidden sm:inline"
            >
              Orders
            </a>
          </nav>
        </div>
      </header>

      {/* ── Main Content ───────────────────────────────────────────────── */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-10 space-y-12">
        {/* Summary Dashboard */}
        <div id="overview">
          <SummaryDashboard />
        </div>

        <Separator className="opacity-60" />

        {/* Pickles Sales */}
        <div id="pickles">
          <PicklesSalesSection />
        </div>

        <Separator className="opacity-60" />

        {/* Investments */}
        <div id="investments">
          <InvestmentsSection />
        </div>

        <Separator className="opacity-60" />

        {/* Products */}
        <div id="products">
          <ProductsSection />
        </div>

        <Separator className="opacity-60" />

        {/* Customer Orders */}
        <div id="customer-orders">
          <CustomerOrdersSection />
        </div>
      </main>

      {/* ── Footer ─────────────────────────────────────────────────────── */}
      <footer className="border-t border-border bg-card mt-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>© {year} Keino. All rights reserved.</span>
          <span className="flex items-center gap-1">
            Built with{' '}
            <Heart
              size={12}
              className="text-primary fill-primary mx-0.5"
              aria-label="love"
            />{' '}
            using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-foreground transition-colors"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
