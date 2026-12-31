import { useEffect, useRef } from 'react';
import { RouterProvider, useRouter } from './router';
import { applyHeadMetaClient } from './seo';
import { WaitlistProvider } from './components/WaitlistContext';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { MobileStickyBar } from './components/MobileStickyBar';
import { WaitlistModal } from './components/WaitlistModal';
import { HomePage } from './pages/HomePage';
import { FaqPage } from './pages/FaqPage';
import { HowWeCalculatePage } from './pages/HowWeCalculatePage';
import { CalorieGuidePage } from './pages/CalorieGuidePage';
import { FoodDetailPage } from './pages/FoodDetailPage';
import { SubscriptionPage } from './pages/SubscriptionPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { NotFoundPage } from './pages/NotFoundPage';

function PageContent() {
  const { pathname } = useRouter();
  const prevPathRef = useRef(pathname);
  const hasNavigatedRef = useRef(false);

  if (prevPathRef.current !== pathname) {
    hasNavigatedRef.current = true;
    prevPathRef.current = pathname;
  }

  useEffect(() => {
    applyHeadMetaClient(pathname);
  }, [pathname]);

  let view = <NotFoundPage />;
  if (pathname === '/') {
    view = <HomePage />;
  } else if (pathname === '/sss') {
    view = <FaqPage />;
  } else if (pathname === '/nasil-hesapliyoruz') {
    view = <HowWeCalculatePage />;
  } else if (pathname === '/kalori') {
    view = <CalorieGuidePage />;
  } else if (pathname.startsWith('/kalori/')) {
    const slug = pathname.slice('/kalori/'.length);
    view = <FoodDetailPage slug={slug} />;
  } else if (pathname === '/abonelik') {
    view = <SubscriptionPage />;
  } else if (pathname === '/privacy') {
    view = <PrivacyPolicyPage />;
  } else if (pathname === '/gizlilik') {
    view = <PrivacyPage />;
  } else if (pathname === '/kosullar') {
    view = <TermsPage />;
  }

  return (
    <div className="min-h-screen w-full max-w-full flex flex-col bg-cream text-charcoal overflow-x-clip">
      <SiteHeader />
      <main className="flex-1 min-w-0 w-full max-w-full overflow-x-clip">
        <div key={pathname} className={hasNavigatedRef.current ? 'page-enter' : undefined}>
          {view}
        </div>
      </main>
      <SiteFooter />
      <MobileStickyBar />
      <WaitlistModal />
    </div>
  );
}

export default function App({ initialPath }: { initialPath?: string }) {
  return (
    <RouterProvider initialPath={initialPath}>
      <WaitlistProvider>
        <PageContent />
      </WaitlistProvider>
    </RouterProvider>
  );
}
