import React, { useState, useEffect, lazy, Suspense } from 'react';
import { AppProvider } from './context/AppContext';

import { Header } from './components/layout/Header';
import { MobileNavbar } from './components/layout/MobileNavbar';
import { Footer } from './components/layout/Footer';
import { ToastContainer } from './components/common/ToastContainer';
import { FloatingCartBar } from './components/common/FloatingCartBar';
import { CartDrawer } from './components/cart/CartDrawer';
import { LocationModal } from './components/common/LocationModal';
import { AuthModal } from './components/common/AuthModal';
import { PageSkeleton } from './components/common/SkeletonLoader';

// Direct import for initial homepage LCP
import { HomePage } from './pages/HomePage';

// Lazy load secondary route chunks for optimal initial load speed
const ProductsPage = lazy(() => import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage })));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage })));
const SearchPage = lazy(() => import('./pages/SearchPage').then((m) => ({ default: m.SearchPage })));
const OffersPage = lazy(() => import('./pages/OffersPage').then((m) => ({ default: m.OffersPage })));
const CombosPage = lazy(() => import('./pages/CombosPage').then((m) => ({ default: m.CombosPage })));
const CleaningPlannerPage = lazy(() => import('./pages/CleaningPlannerPage').then((m) => ({ default: m.CleaningPlannerPage })));
const HomeCareScorePage = lazy(() => import('./pages/HomeCareScorePage').then((m) => ({ default: m.HomeCareScorePage })));
const BuyAgainPage = lazy(() => import('./pages/BuyAgainPage').then((m) => ({ default: m.BuyAgainPage })));
const CartPage = lazy(() => import('./pages/CartPage').then((m) => ({ default: m.CartPage })));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage })));
const OrderConfirmationPage = lazy(() => import('./pages/OrderConfirmationPage').then((m) => ({ default: m.OrderConfirmationPage })));
const OrderTrackingPage = lazy(() => import('./pages/OrderTrackingPage').then((m) => ({ default: m.OrderTrackingPage })));
const AccountPage = lazy(() => import('./pages/AccountPage').then((m) => ({ default: m.AccountPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const FAQPage = lazy(() => import('./pages/FAQPage').then((m) => ({ default: m.FAQPage })));
const LegalPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.LegalPage })));
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage })));

const MainContent: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [pageParam, setPageParam] = useState<string | undefined>(undefined);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage, pageParam]);

  const handleNavigate = (page: string, param?: string) => {
    setCurrentPage(page);
    setPageParam(param);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
      {/* Toast Overlay */}
      <ToastContainer />

      {/* Sticky Header */}
      <Header currentTab={currentPage} onNavigate={handleNavigate} />

      {/* Main Page Routing Switch with Suspense Fallback */}
      <main className="flex-1">
        <Suspense fallback={<PageSkeleton />}>
          {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
          {currentPage === 'products' && (
            <ProductsPage selectedCategoryId={pageParam} onNavigate={handleNavigate} />
          )}
          {currentPage === 'product-detail' && (
            <ProductDetailPage productSlug={pageParam} onNavigate={handleNavigate} />
          )}
          {currentPage === 'search' && (
            <SearchPage initialQuery={pageParam} onNavigate={handleNavigate} />
          )}
          {currentPage === 'offers' && <OffersPage onNavigate={handleNavigate} />}
          {currentPage === 'combos' && <CombosPage onNavigate={handleNavigate} />}
          {currentPage === 'planner' && <CleaningPlannerPage onNavigate={handleNavigate} />}
          {currentPage === 'score' && <HomeCareScorePage onNavigate={handleNavigate} />}
          {currentPage === 'buy-again' && <BuyAgainPage onNavigate={handleNavigate} />}
          {currentPage === 'cart' && <CartPage onNavigate={handleNavigate} />}
          {currentPage === 'checkout' && <CheckoutPage onNavigate={handleNavigate} />}
          {currentPage === 'order-confirmation' && (
            <OrderConfirmationPage orderId={pageParam} onNavigate={handleNavigate} />
          )}
          {currentPage === 'order-tracking' && (
            <OrderTrackingPage orderId={pageParam} onNavigate={handleNavigate} />
          )}
          {currentPage === 'account' && (
            <AccountPage initialTab={pageParam || 'orders'} onNavigate={handleNavigate} />
          )}
          {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
          {currentPage === 'contact' && <ContactPage onNavigate={handleNavigate} />}
          {currentPage === 'faq' && <FAQPage onNavigate={handleNavigate} />}
          {currentPage === 'privacy' && <LegalPage type="privacy" onNavigate={handleNavigate} />}
          {currentPage === 'terms' && <LegalPage type="terms" onNavigate={handleNavigate} />}
          {currentPage === 'admin' && <AdminDashboardPage onNavigate={handleNavigate} />}
        </Suspense>
      </main>

      {/* Floating Cart Bar (Desktop & Mobile) */}
      <FloatingCartBar />

      {/* Cart Drawer Slide-Over */}
      <CartDrawer onNavigateCheckout={() => handleNavigate('checkout')} />

      {/* Location Selector Modal */}
      <LocationModal />

      {/* Auth Modal */}
      <AuthModal />

      {/* Bottom Navigation for Mobile Viewports */}
      <MobileNavbar currentTab={currentPage} onNavigate={handleNavigate} />

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}

export default App;
