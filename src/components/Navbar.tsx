import React from 'react';
import { ShoppingCart, Menu, X, Guitar, User as UserIcon, LogOut } from 'lucide-react';
import { useCart } from '../CartContext';
import { useAuth } from '../AuthContext';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onOpenCart: () => void;
  onOpenAuth: () => void;
  onLogoClick: () => void;
  onProfileClick: () => void;
  activeCategory: string;
  setActiveCategory: (category: string) => void;
}

export default function Navbar({ onOpenCart, onOpenAuth, onLogoClick, onProfileClick, activeCategory, setActiveCategory }: NavbarProps) {
  const { totalItems } = useCart();
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const categories = ['All', 'Acoustic', 'Electric', 'Accessories'];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-paper/90 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={onLogoClick}>
          <div className="w-10 h-10 bg-accent rounded-sm flex items-center justify-center">
            <Guitar className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-3xl font-display tracking-tighter">Strum & Co.</h1>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[11px] tracking-[0.2em] uppercase transition-all hover:text-accent font-bold ${
                activeCategory === cat ? 'text-accent border-b-2 border-accent' : 'text-white/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="hidden lg:flex items-center gap-6 mr-4">
               <button 
                  onClick={onProfileClick}
                  className="flex flex-col items-end group transition-colors"
               >
                  <span className="label-tiny text-accent group-hover:text-white transition-colors">Active User</span>
                  <div className="flex items-center gap-2">
                    <UserIcon className="w-3 h-3 text-white/20 group-hover:text-accent" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-white group-hover:text-accent">{user.displayName}</span>
                  </div>
               </button>
               <button 
                  onClick={logout}
                  className="p-2 text-white/20 hover:text-accent transition-colors"
                  title="Logout"
               >
                  <LogOut className="w-4 h-4" />
               </button>
            </div>
          ) : (
            <button 
              onClick={onOpenAuth}
              className="hidden lg:flex items-center gap-2 px-6 py-2 bg-white text-black text-[10px] font-black uppercase tracking-widest hover:bg-accent hover:text-white transition-all transform active:scale-95"
            >
              Sign In
            </button>
          )}

          <button 
            onClick={onOpenCart}
            className="flex items-center gap-3 px-4 py-2 border border-white/20 hover:border-accent transition-colors group"
          >
            <ShoppingCart className="w-5 h-5 group-hover:text-accent" />
            <span className="text-[12px] font-bold text-accent">{totalItems}</span>
          </button>
          
          <button 
            className="lg:hidden p-2 text-white hover:text-accent"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden absolute top-24 left-0 w-full bg-paper/95 backdrop-blur-2xl border-b border-white/10 overflow-hidden shadow-2xl"
          >
            <div className="px-6 py-12 flex flex-col gap-8">
              <div className="space-y-6">
                <p className="label-tiny text-accent">Categories</p>
                <div className="flex flex-col gap-4">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        setActiveCategory(cat);
                        setIsMenuOpen(false);
                      }}
                      className={`text-4xl font-display text-left uppercase ${
                        activeCategory === cat ? 'text-accent' : 'text-white/60'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-8 border-t border-white/5 space-y-6">
                {user ? (
                  <div className="flex flex-col gap-6">
                    <button 
                      onClick={() => {
                        onProfileClick();
                        setIsMenuOpen(false);
                      }}
                      className="flex items-center justify-between group"
                    >
                      <div className="flex flex-col">
                        <span className="label-tiny text-accent">Active User</span>
                        <span className="text-sm font-black uppercase tracking-widest group-hover:text-accent">{user.displayName}</span>
                      </div>
                      <UserIcon className="w-5 h-5 text-accent" />
                    </button>
                    <button 
                      onClick={() => {
                        logout();
                        setIsMenuOpen(false);
                      }}
                      className="flex items-center gap-2 text-white/40 hover:text-accent label-tiny"
                    >
                      <LogOut className="w-4 h-4" /> Disconnect
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => {
                      onOpenAuth();
                      setIsMenuOpen(false);
                    }}
                    className="w-full py-5 bg-white text-black font-black uppercase tracking-widest hover:bg-accent hover:text-white transition-all"
                  >
                    Identity Check / Sign In
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
