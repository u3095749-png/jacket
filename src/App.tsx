import React, { useState } from 'react';
import { AboutModal } from './components/AboutModal';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { CollectionBrowserModal } from './components/CollectionBrowserModal';
import { ContactModal } from './components/ContactModal';
import { IntroVideo } from './components/IntroVideo';
import { MainStorefrontView } from './components/MainStorefrontView';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SizeGuideModal } from './components/SizeGuideModal';
import { Toast } from './components/Toast';
import { VideoModal } from './components/VideoModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { StoreProvider, useStore } from './context/StoreContext';

function VeloraApp() {
  const { setSelectedCategory } = useStore();
  const [isShopModalOpen, setIsShopModalOpen] = useState(false);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isIntroActive, setIsIntroActive] = useState(false);

  const handleOpenShop = (category = 'all') => {
    setSelectedCategory(category);
    setIsShopModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#061C20] text-[#F4EBDD] font-sans antialiased overflow-x-hidden selection:bg-[#B96F48] selection:text-white">
      <IntroVideo onVisibilityChange={setIsIntroActive} />

      <div
        className={`transition-opacity duration-700 ease-out ${
          isIntroActive ? 'opacity-0 pointer-events-none select-none' : 'opacity-100'
        }`}
        aria-hidden={isIntroActive}
      >
        <MainStorefrontView
          onOpenShop={handleOpenShop}
          onOpenAbout={() => setIsAboutModalOpen(true)}
          onOpenContact={() => setIsContactModalOpen(true)}
        />
      </div>

      <CollectionBrowserModal
        isOpen={isShopModalOpen}
        onClose={() => setIsShopModalOpen(false)}
      />
      <AboutModal
        isOpen={isAboutModalOpen}
        onClose={() => setIsAboutModalOpen(false)}
      />
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />
      <ProductDetailModal />
      <CartDrawer />
      <WishlistDrawer />
      <CheckoutModal />
      <AdminDashboardModal />
      <VideoModal />
      <SizeGuideModal />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <VeloraApp />
    </StoreProvider>
  );
}
