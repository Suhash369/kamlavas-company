import React, { useState, useEffect } from 'react';
import { AppProvider } from './context/AppContext';

import { Header } from './components/layout/Header';
import { MobileNavbar } from './components/layout/MobileNavbar';
import { Footer } from './components/layout/Footer';
import { ToastContainer } from './components/common/ToastContainer';
import { FloatingCartBar } from './components/common/FloatingCartBar';
import { CartDrawer } from './components/cart/CartDrawer';
import { LocationModal } from './components/common/LocationModal';
import { AuthModal } from './components/common/AuthModal';

// Pages
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { SearchPage } from './pages/SearchPage';
import { OffersPage } from './pages/OffersPage';
import { CombosPage } from './pages/CombosPage';
import { CleaningPlannerPage } from './pages/CleaningPlannerPage';
import { HomeCareScorePage } from './pages/HomeCareScorePage';
import { BuyAgainPage } from './pages/BuyAgainPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { OrderTrackingPage } from './pages/OrderTrackingPage';
import { AccountPage } from './pages/AccountPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FAQPage } from './pages/FAQPage';
import { LegalPage } from './pages/LegalPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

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

      {/* Main Page Routing Switch */}
      <main className="flex-1">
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
