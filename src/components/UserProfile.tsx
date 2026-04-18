import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Package, Clock, CheckCircle, Truck, ShoppingBag, ArrowLeft, User as UserIcon, Check, XCircle } from 'lucide-react';
import { useAuth } from '../AuthContext';
import { OrderService } from '../lib/services';
import { Order } from '../types';

interface UserProfileProps {
  onBack: () => void;
}

export default function UserProfile({ onBack }: UserProfileProps) {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchUserOrders();
    }
  }, [user]);

  const fetchUserOrders = async () => {
    try {
      const data = await OrderService.getUserOrders(user!.uid);
      setOrders(data as Order[]);
    } catch (error) {
      console.error("Error fetching user orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4 text-amber-500" />;
      case 'confirmed': return <Check className="w-4 h-4 text-accent" />;
      case 'processing': return <Package className="w-4 h-4 text-blue-500" />;
      case 'shipped': return <Truck className="w-4 h-4 text-accent" />;
      case 'delivered': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'cancelled': return <XCircle className="w-4 h-4 text-red-500" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'confirmed': return 'bg-accent/10 text-accent border-accent/20';
      case 'processing': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'shipped': return 'bg-accent/10 text-accent border-accent/20';
      case 'delivered': return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'cancelled': return 'bg-red-500/10 text-red-500 border-red-500/20';
      default: return 'bg-white/5 text-white/40 border-white/10';
    }
  };

  return (
    <div className="min-h-screen bg-paper pt-32 pb-24 px-6">
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="space-y-8">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-white/40 hover:text-accent label-tiny transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Archive
          </button>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4">
              <span className="label-tiny text-accent">Protocol // User Identity</span>
              <h1 className="text-6xl md:text-8xl font-display uppercase leading-[0.85] tracking-tighter">
                Profile
              </h1>
            </div>
            
            <div className="p-6 border border-white/10 bg-card-bg flex items-center gap-6">
              <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center">
                <UserIcon className="w-8 h-8 text-accent" />
              </div>
              <div className="space-y-1">
                <p className="text-xl font-bold uppercase tracking-tight">{user?.displayName}</p>
                <p className="label-tiny opacity-40">{user?.email}</p>
              </div>
            </div>
          </div>
        </header>

        <section className="space-y-8">
          <div className="flex items-center gap-4">
            <div className="h-[2px] w-12 bg-accent" />
            <h2 className="text-2xl font-display uppercase italic">Activity // Order History</h2>
          </div>

          {loading ? (
            <div className="py-24 text-center">
              <span className="label-tiny animate-pulse">Decrypting Order History...</span>
            </div>
          ) : orders.length === 0 ? (
            <div className="py-24 border border-dashed border-white/10 flex flex-col items-center justify-center gap-6">
              <ShoppingBag className="w-12 h-12 text-white/5" />
              <div className="text-center space-y-2">
                <p className="label-tiny opacity-20">No active procurement logs found.</p>
                <button 
                  onClick={onBack}
                  className="text-accent underline underline-offset-8 font-black uppercase text-[10px] tracking-widest hover:text-white transition-colors"
                >
                  Start Collection
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  key={order.id} 
                  className="border border-white/10 p-8 space-y-8 bg-card-bg group hover:border-accent/40 transition-colors"
                >
                  <div className="flex flex-col md:flex-row justify-between items-start gap-6">
                    <div className="space-y-1">
                      <p className="label-tiny text-accent">Archival ID // {order.id.slice(0, 12).toUpperCase()}</p>
                      <p className="text-[10px] text-white/30 uppercase font-black tracking-widest leading-none">
                        Timestamp: {new Date(order.createdAt?.toDate?.() || order.createdAt).toLocaleString()}
                      </p>
                    </div>
                    
                    <div className={`flex items-center gap-3 px-4 py-2 border rounded-sm ${getStatusColor(order.status)}`}>
                      {getStatusIcon(order.status)}
                      <span className="text-[10px] font-black uppercase tracking-[0.2em]">{order.status}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {order.items.map((item: any, idx: number) => (
                      <div key={idx} className="bg-white/5 p-4 border border-white/5 group-hover:border-accent/10 transition-colors">
                        <p className="label-tiny opacity-40 mb-2">Unit // 0{idx + 1}</p>
                        <p className="text-sm font-bold uppercase tracking-tight">{item.name}</p>
                        <div className="flex justify-between items-end mt-2">
                          <span className="text-[10px] text-accent font-black">Quantity: {item.quantity}</span>
                          <span className="text-sm font-black tracking-tighter">₹{item.price.toLocaleString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-end gap-6">
                    <div className="space-y-2">
                      <p className="label-tiny opacity-40">Tracking Protocol</p>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-white/70">
                        {order.status === 'pending' && "Awaiting archival confirmation..."}
                        {order.status === 'confirmed' && "Unit verified by high-level archivist."}
                        {order.status === 'processing' && "Encryption and packaging underway..."}
                        {order.status === 'shipped' && "Unit in transit to secure location."}
                        {order.status === 'delivered' && "Archival transfer complete."}
                        {order.status === 'cancelled' && "Procurement protocol terminated."}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="label-tiny opacity-40 mb-1">Total Valuation</p>
                      <p className="text-3xl font-display tracking-tighter">₹{order.totalAmount.toLocaleString()}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
