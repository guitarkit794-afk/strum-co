import React, { useState, useEffect, lazy, Suspense } from 'react';
import { CartProvider } from './CartContext';
import { AuthProvider } from './AuthContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import AuthModal from './components/AuthModal';
import { products as mockProducts } from './data';
import { ProductService } from './lib/services';
import { Product } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from './AuthContext';

// Lazy load non-critical components
const AdminPortal = lazy(() => import('./components/AdminPortal'));
const UserProfile = lazy(() => import('./components/UserProfile'));
const LegalContent = lazy(() => import('./components/LegalContent'));

const LoadingState = () => (
   <div className="min-h-screen bg-paper flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-2 border-accent/20 border-t-accent rounded-full animate-spin" />
        <span className="label-tiny animate-pulse uppercase">Syncing Protocol...</span>
      </div>
   </div>
);

type ViewType = 'shop' | 'privacy' | 'terms' | 'contact' | 'admin' | 'profile';

function ShopContent() {
  const { user, isAdmin } = useAuth();
  const [activeCategory, setActiveCategory] = useState('All');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [view, setView] = useState<ViewType>('shop');
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetchProducts();
  }, [isAdmin]);

  useEffect(() => {
    if (view === 'admin' && !isAdmin) {
      setView('shop');
    }
  }, [isAdmin, view]);

  const fetchProducts = async () => {
    try {
      // Seed if empty and user is admin (first run)
      if (isAdmin) {
        await ProductService.seedFromMock(mockProducts);
      }
      const data = await ProductService.getProducts();
      if (data.length === 0 && !isAdmin) {
        setProducts(mockProducts);
      } else {
        setProducts(data);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      setProducts(mockProducts); // Fallback
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const handleLogoClick = () => {
    setView('shop');
    setActiveCategory('All');
  };

  return (
    <div className="min-h-screen">
      <Navbar 
        onOpenCart={() => setIsCartOpen(true)} 
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onLogoClick={handleLogoClick}
        activeCategory={activeCategory}
        setActiveCategory={(cat) => {
          setView('shop');
          setActiveCategory(cat);
        }}
        onProfileClick={() => setView('profile')}
      />
      
      <main>
        <AnimatePresence mode="wait">
          {view === 'shop' ? (
            <motion.div
              key="shop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {activeCategory === 'All' && <Hero />}
              
              <div className={`max-w-7xl mx-auto px-6 pb-24 ${activeCategory !== 'All' ? 'pt-40' : 'pt-24'}`}>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-24 border-b border-white/10 pb-12">
                  <div className="space-y-4">
                    <span className="label-tiny text-accent">Section // 01</span>
                    <h2 className="text-5xl sm:text-7xl md:text-8xl font-display leading-[0.85] m-0 uppercase">
                      {activeCategory === 'All' ? 'Collection' : activeCategory}
                    </h2>
                    <p className="text-white/40 font-bold uppercase tracking-tight text-sm max-w-lg">
                      {activeCategory === 'All' && "Hand-picked instruments from the global gear archive. Quality over quantity, always."}
                      {activeCategory === 'Acoustic' && "Natural resonance. Solid woods. The pure acoustic experience."}
                      {activeCategory === 'Electric' && "High output. Precision electronics. Built for the stage."}
                      {activeCategory === 'Accessories' && "The peripheral essentials. Straps, cases, and premium strings."}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    {isAdmin && (
                      <button 
                         onClick={() => setView('admin')}
                         className="px-6 py-2 border border-accent text-accent text-[10px] font-black uppercase tracking-widest hover:bg-accent hover:text-white transition-all transform active:scale-95 mr-6"
                      >
                         Admin Archive
                      </button>
                    )}
                    <div className="h-[2px] w-32 bg-accent" />
                    <span className="label-tiny">
                      {products.filter(p => activeCategory === 'All' || p.category === activeCategory).length} Registered Items
                    </span>
                  </div>
                </div>

                <ProductList products={products} category={activeCategory} />
              </div>
            </motion.div>
          ) : (view === 'admin' && isAdmin) ? (
            <Suspense fallback={<LoadingState />}>
              <motion.div
                key="admin"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <AdminPortal />
              </motion.div>
            </Suspense>
          ) : view === 'profile' ? (
            <Suspense fallback={<LoadingState />}>
              <motion.div
                key="profile"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <UserProfile onBack={() => setView('shop')} />
              </motion.div>
            </Suspense>
          ) : (
            <Suspense fallback={<LoadingState />}>
              <motion.div
                key={view}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <LegalContent type={view as 'privacy' | 'terms' | 'contact'} onBack={() => setView('shop')} />
              </motion.div>
            </Suspense>
          )}
        </AnimatePresence>
      </main>

      {view === 'shop' && (
        <footer className="border-t border-white/10 py-24 bg-card-bg">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-16">
            <div className="space-y-6 col-span-1 md:col-span-2">
              <h3 className="text-4xl font-display">Strum & Co.</h3>
              <p className="text-sm text-white/40 font-bold uppercase tracking-tight max-w-sm leading-relaxed">
                Serving the global music community since 1994. Our vault is open 24/7 for the seekers of tone and truth.
              </p>
            </div>
            
            <div className="space-y-6">
              <p className="label-tiny">Digital Archive</p>
              <p className="text-sm font-bold uppercase tracking-tight leading-relaxed">
                Online Exclusive // Global Delivery<br />
                Direct Dispatch Protocol<br />
                Operated via WhatsApp
              </p>
            </div>

            <div className="space-y-6">
              <p className="label-tiny">Protocol</p>
              <p className="text-sm font-bold uppercase tracking-tight leading-relaxed">
                Ordering is handled via secure WhatsApp link for individual verification.
              </p>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-6 mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="label-tiny">
              &copy; 1994-2026 STRUM & CO. ARCHIVE. ALL RIGHTS RESERVED.
            </p>
            <div className="flex gap-8">
              <span 
                onClick={() => setView('privacy')}
                className="label-tiny hover:text-accent cursor-pointer transition-colors"
              >
                Privacy
              </span>
              <span 
                onClick={() => setView('terms')}
                className="label-tiny hover:text-accent cursor-pointer transition-colors"
              >
                Terms
              </span>
              <span 
                onClick={() => setView('contact')}
                className="label-tiny hover:text-accent cursor-pointer transition-colors"
              >
                Contact
              </span>
            </div>
          </div>
        </footer>
      )}

      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} onOpenAuth={() => setIsAuthModalOpen(true)} />
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        onOpenPrivacy={() => {
          setIsAuthModalOpen(false);
          setView('privacy');
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <ShopContent />
      </CartProvider>
    </AuthProvider>
  );
}
