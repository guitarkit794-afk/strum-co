import React from 'react';
import { useCart } from '../CartContext';
import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, Trash2, ShoppingBag, Lock, Ticket, MapPin, Phone, User as UserIcon, CreditCard, ArrowLeft } from 'lucide-react';
import { useAuth } from '../AuthContext';
import { collection, addDoc, serverTimestamp, getDocs, query, where } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Discount } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAuth: () => void;
}

export default function Cart({ isOpen, onClose, onOpenAuth }: CartProps) {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems, clearCart } = useCart();
  const { user } = useAuth();
  
  const [isCheckout, setIsCheckout] = React.useState(false);
  const [discountCode, setDiscountCode] = React.useState('');
  const [activeDiscount, setActiveDiscount] = React.useState<Discount | null>(null);
  const [discountError, setDiscountError] = React.useState('');
  
  const [shippingInfo, setShippingInfo] = React.useState({
    fullName: '',
    address: '',
    phone: '',
    pincode: '',
    state: '',
    paymentMethod: 'Prepaid by WhatsApp'
  });

  const [isSubmitting, setIsSubmitting] = React.useState(false);

  React.useEffect(() => {
    if (!isOpen) {
      setIsCheckout(false);
      setDiscountError('');
    }
  }, [isOpen]);

  const finalPrice = activeDiscount 
    ? totalPrice * (1 - activeDiscount.percentage / 100) 
    : totalPrice;

  const handleApplyDiscount = async () => {
    if (!discountCode.trim()) return;
    setDiscountError('');
    
    try {
      const q = query(
        collection(db, 'discounts'), 
        where('code', '==', discountCode.toUpperCase()),
        where('active', '==', true)
      );
      const snapshot = await getDocs(q);
      
      if (snapshot.empty) {
        setDiscountError('Invalid or expired protocol code.');
        setActiveDiscount(null);
      } else {
        const data = snapshot.docs[0].data() as Discount;
        setActiveDiscount({ ...data, id: snapshot.docs[0].id });
      }
    } catch (error) {
      console.error("Error applying discount:", error);
      setDiscountError("Encryption mismatch. Try again.");
    }
  };

  const handleCheckout = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    if (!user) {
      onOpenAuth();
      return;
    }

    if (!isCheckout) {
      setIsCheckout(true);
      return;
    }

    setIsSubmitting(true);
    try {
      // Store order in Firestore with shipping details
      const orderRef = await addDoc(collection(db, 'orders'), {
        userId: user.uid,
        customerEmail: user.email,
        items: cart.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        })),
        totalAmount: finalPrice,
        status: 'pending',
        shippingInfo: {
          ...shippingInfo,
          discountApplied: activeDiscount?.code || 'none'
        },
        createdAt: serverTimestamp()
      });

      const phoneNumber = '918967854537'; // Secured Archive Terminal Number
      const itemsList = cart
        .map((item) => `${item.quantity}x ${item.name} (₹${item.price})`)
        .join('%0A'); 
      
      const message = `*NEW ARCHIVAL ORDER PROTOCOL*%0A%0A*Order ID:* ${orderRef.id.slice(0, 8).toUpperCase()}%0A%0A*Items:*%0A${itemsList}%0A%0A*Total:* ₹${finalPrice.toLocaleString()}%0A%0A*Client Info:*%0A- Name: ${shippingInfo.fullName}%0A- Phone: ${shippingInfo.phone}%0A- Address: ${shippingInfo.address}, ${shippingInfo.state} - ${shippingInfo.pincode}%0A%0A*Payment:* ${shippingInfo.paymentMethod}%0A%0APlease confirm the procurement protocol.`;
      
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
      window.open(whatsappUrl, '_blank');
      
      clearCart();
      setActiveDiscount(null);
      setDiscountCode('');
      setShippingInfo({
        fullName: '',
        address: '',
        phone: '',
        pincode: '',
        state: '',
        paymentMethod: 'Prepaid by WhatsApp'
      });
      setIsCheckout(false);
      onClose();
    } catch (error) {
      console.error("Error creating order:", error);
      alert("CRITICAL: Failed to initiate order encryption. Archive integrity compromised.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-stone-900/40 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-paper z-[70] shadow-2xl flex flex-col border-l border-white/10"
          >
            <div className="p-8 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {isCheckout ? (
                  <button 
                    onClick={() => setIsCheckout(false)}
                    className="flex items-center gap-2 group"
                  >
                    <ArrowLeft className="w-5 h-5 text-accent group-hover:-translate-x-1 transition-transform" />
                    <h2 className="text-2xl font-display tracking-tighter">Checkout</h2>
                  </button>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5 text-accent" />
                    <h2 className="text-2xl font-display tracking-tighter">Cart</h2>
                  </>
                )}
                <div className="bg-accent px-2 py-0.5 rounded-sm ml-2">
                   <span className="text-[10px] font-black text-white">{totalItems}</span>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-white/5 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8">
              <AnimatePresence mode="wait">
                {!isCheckout ? (
                  <motion.div
                    key="cart-items"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                    {cart.length === 0 ? (
                      <div className="h-64 flex flex-col items-center justify-center text-white/20 space-y-6">
                        <div className="w-24 h-24 border-2 border-dashed border-white/10 rounded-full flex items-center justify-center">
                          <ShoppingBag className="w-8 h-8 opacity-20" />
                        </div>
                        <p className="label-tiny">The archive is currently empty.</p>
                      </div>
                    ) : (
                      cart.map((item) => (
                        <div key={item.id} className="flex gap-6 group">
                          <div className="w-24 h-24 bg-stone-900 overflow-hidden shrink-0 border border-white/5 group-hover:border-accent transition-colors">
                            <img 
                              src={item.image} 
                              alt={item.name} 
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all" 
                            />
                          </div>
                          <div className="flex-1 space-y-2">
                            <div className="flex justify-between items-start">
                              <h3 className="font-display text-lg leading-[0.9]">{item.name}</h3>
                              <button 
                                onClick={() => removeFromCart(item.id)}
                                className="text-white/20 hover:text-accent transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="label-tiny text-accent">[{item.id.slice(0,6)}]</span>
                              <span className="text-lg font-black tracking-tighter">₹{(item.price * item.quantity).toLocaleString()}</span>
                            </div>
                            
                            <div className="flex items-center gap-4 pt-2">
                              <div className="flex items-center gap-4 border border-white/10 px-3 py-1 bg-white/5">
                                <button 
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  className="text-white/40 hover:text-white transition-colors"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="text-[12px] font-black w-4 text-center">{item.quantity}</span>
                                <button 
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  className="text-white/40 hover:text-white transition-colors"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </motion.div>
                ) : (
                  <motion.form
                    key="checkout-form"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    onSubmit={handleCheckout}
                    className="space-y-6"
                  >
                    <div className="space-y-4">
                      <p className="label-tiny text-accent">Archival Logistics // Data Entry</p>
                      
                      <div className="space-y-2">
                        <label className="label-tiny opacity-40">Client Full Name</label>
                        <div className="relative">
                          <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                          <input 
                            required
                            type="text"
                            placeholder="OPERATIVE NAME"
                            className="w-full bg-stone-900 border border-white/10 pl-10 pr-4 py-3 text-[10px] font-black tracking-widest outline-none focus:border-accent uppercase"
                            value={shippingInfo.fullName}
                            onChange={(e) => setShippingInfo({...shippingInfo, fullName: e.target.value})}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="label-tiny opacity-40">Secure Delivery Address</label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-4 w-4 h-4 text-white/20" />
                          <textarea 
                            required
                            placeholder="ARCHIVAL DESTINATION"
                            className="w-full bg-stone-900 border border-white/10 pl-10 pr-4 py-3 text-[10px] font-black tracking-widest outline-none focus:border-accent uppercase min-h-[100px]"
                            value={shippingInfo.address}
                            onChange={(e) => setShippingInfo({...shippingInfo, address: e.target.value})}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="label-tiny opacity-40">Pincode</label>
                          <input 
                            required
                            type="text"
                            placeholder="INDEX"
                            className="w-full bg-stone-900 border border-white/10 px-4 py-3 text-[10px] font-black tracking-widest outline-none focus:border-accent uppercase"
                            value={shippingInfo.pincode}
                            onChange={(e) => setShippingInfo({...shippingInfo, pincode: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="label-tiny opacity-40">State / Territory</label>
                          <input 
                            required
                            type="text"
                            placeholder="LOCATION"
                            className="w-full bg-stone-900 border border-white/10 px-4 py-3 text-[10px] font-black tracking-widest outline-none focus:border-accent uppercase"
                            value={shippingInfo.state}
                            onChange={(e) => setShippingInfo({...shippingInfo, state: e.target.value})}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="label-tiny opacity-40">Communication Line</label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                          <input 
                            required
                            type="tel"
                            placeholder="+91-0000000000"
                            className="w-full bg-stone-900 border border-white/10 pl-10 pr-4 py-3 text-[10px] font-black tracking-widest outline-none focus:border-accent uppercase"
                            value={shippingInfo.phone}
                            onChange={(e) => setShippingInfo({...shippingInfo, phone: e.target.value})}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="label-tiny opacity-40">Settlement Protocol</label>
                        <div className="relative">
                          <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                          <select 
                            className="w-full bg-stone-900 border border-white/10 pl-10 pr-4 py-3 text-[10px] font-black tracking-widest outline-none focus:border-accent uppercase appearance-none"
                            value={shippingInfo.paymentMethod}
                            onChange={(e) => setShippingInfo({...shippingInfo, paymentMethod: e.target.value})}
                          >
                            <option value="Prepaid by WhatsApp">Prepaid via WhatsApp</option>
                          </select>
                        </div>
                        <p className="text-[9px] text-accent font-bold uppercase tracking-widest italic pt-2">
                          Payment credentials will be processed via secured WhatsApp dialogue.
                        </p>
                      </div>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {cart.length > 0 && (
              <div className="p-8 border-t border-white/10 space-y-6 bg-card-bg">
                {!isCheckout && (
                  <div className="space-y-3">
                    <p className="label-tiny opacity-40">Identity Auth / Promotion</p>
                    <div className="flex gap-2">
                       <div className="relative flex-1">
                         <Ticket className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                         <input 
                           type="text"
                           placeholder="ENTER CODE"
                           value={discountCode}
                           onChange={(e) => setDiscountCode(e.target.value.toUpperCase())}
                           className="w-full bg-paper border border-white/10 pl-10 pr-4 py-3 text-[10px] font-black tracking-widest outline-none focus:border-accent uppercase"
                         />
                       </div>
                       <button 
                         onClick={handleApplyDiscount}
                         disabled={!discountCode}
                         className="px-6 py-2 border border-white/10 hover:border-accent label-tiny disabled:opacity-20 transition-all"
                       >
                         Verify
                       </button>
                    </div>
                    {discountError && <p className="text-[8px] font-bold text-red-500 uppercase tracking-widest">{discountError}</p>}
                    {activeDiscount && (
                      <p className="text-[8px] font-bold text-accent uppercase tracking-widest">
                        Protocol Applied: {activeDiscount.percentage}% Reduction Secured
                      </p>
                    )}
                  </div>
                )}

                <div className="flex justify-between items-end">
                  <span className="label-tiny">Total Valuation</span>
                  <div className="text-right">
                    {activeDiscount && (
                      <p className="text-xs text-white/20 line-through mb-1">₹{totalPrice.toLocaleString()}</p>
                    )}
                    <span className="text-4xl font-display leading-[0.8]">₹{finalPrice.toLocaleString()}</span>
                  </div>
                </div>

                {isCheckout ? (
                  <button 
                    onClick={handleCheckout}
                    disabled={isSubmitting || !shippingInfo.fullName || !shippingInfo.address || !shippingInfo.phone}
                    className="w-full py-5 bg-[#25D366] text-white font-black uppercase tracking-widest active:scale-[0.98] transition-all flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(37,211,102,0.2)] disabled:opacity-50 disabled:grayscale"
                  >
                    {isSubmitting ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                      />
                    ) : (
                      <Lock className="w-4 h-4" />
                    )}
                    {isSubmitting ? 'Encrypting Protocol...' : 'Confirm Archival Order'}
                  </button>
                ) : (
                  <button 
                    onClick={handleCheckout}
                    className="w-full py-5 bg-white text-black font-black uppercase tracking-widest hover:bg-accent hover:text-white transition-all active:scale-[0.98] flex items-center justify-center gap-3"
                  >
                    {!user && <Lock className="w-4 h-4" />}
                    {user ? 'Initiate Logistics Protocol' : 'Identify to Proceed'}
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
