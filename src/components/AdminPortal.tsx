import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Package, 
  ShoppingBag, 
  Tag, 
  Plus, 
  Trash2, 
  Pencil,
  CheckCircle, 
  Clock, 
  Truck, 
  ChevronRight,
  Save,
  X
} from 'lucide-react';
import { ProductService, OrderService, DiscountService } from '../lib/services';
import { Product } from '../types';
import { useAuth } from '../AuthContext';

type Tab = 'products' | 'orders' | 'discounts';

export default function AdminPortal() {
  const { isAdmin, loading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>('products');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [discounts, setDiscounts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [isEditingProduct, setIsEditingProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: 0,
    category: 'Acoustic',
    image: ''
  });

  const [newDiscount, setNewDiscount] = useState({ code: '', percentage: 0 });

  useEffect(() => {
    if (!authLoading && isAdmin) {
      fetchData();
    }
  }, [activeTab, isAdmin, authLoading]);

  if (authLoading) return null;
  if (!isAdmin) return (
    <div className="min-h-screen flex items-center justify-center bg-paper">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-display text-accent uppercase">Access Denied</h2>
        <p className="label-tiny text-white/40">Unauthorized access to the archival terminal is strictly forbidden [P-403].</p>
      </div>
    </div>
  );

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'products') {
        const data = await ProductService.getProducts();
        setProducts(data);
      } else if (activeTab === 'orders') {
        const data = await OrderService.getAllOrders();
        setOrders(data);
      } else if (activeTab === 'discounts') {
        const data = await DiscountService.getDiscounts();
        setDiscounts(data);
      }
    } catch (error) {
      console.error("Error fetching admin data:", error);
    }
    setLoading(false);
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    await ProductService.addProduct(newProduct);
    setIsAddingProduct(false);
    setNewProduct({ name: '', description: '', price: 0, category: 'Acoustic', image: '' });
    fetchData();
  };

  const handleUpdateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    const { id, ...data } = editingProduct;
    await ProductService.updateProduct(id, data);
    setIsEditingProduct(false);
    setEditingProduct(null);
    fetchData();
  };

  const handleRemoveProduct = async (id: string) => {
    try {
      await ProductService.removeProduct(id);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateOrderStatus = async (orderId: string, status: string) => {
    await OrderService.updateOrderStatus(orderId, status);
    fetchData();
  };

  const handleAddDiscount = async (e: React.FormEvent) => {
    e.preventDefault();
    await DiscountService.addDiscount(newDiscount.code, newDiscount.percentage);
    setNewDiscount({ code: '', percentage: 0 });
    fetchData();
  };

  const handleRemoveDiscount = async (id: string) => {
    await DiscountService.removeDiscount(id);
    fetchData();
  };

  return (
    <div className="min-h-screen bg-paper pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto space-y-12">
        <header className="space-y-4">
          <span className="label-tiny text-accent">Protocol // Administrative Access</span>
          <h1 className="text-6xl md:text-8xl font-display uppercase leading-[0.85]">Archive Control</h1>
        </header>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Nav */}
          <div className="w-full lg:w-64 flex flex-col gap-2">
            {(['products', 'orders', 'discounts'] as Tab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center gap-4 px-6 py-4 border transition-all uppercase text-[10px] font-black tracking-widest ${
                  activeTab === tab 
                    ? 'bg-accent border-accent text-white' 
                    : 'border-white/10 text-white/40 hover:border-white/30'
                }`}
              >
                {tab === 'products' && <Package className="w-4 h-4" />}
                {tab === 'orders' && <ShoppingBag className="w-4 h-4" />}
                {tab === 'discounts' && <Tag className="w-4 h-4" />}
                {tab}
              </button>
            ))}
          </div>

          {/* Main Content */}
          <div className="flex-1 min-h-[600px] border border-white/10 p-8 bg-card-bg relative">
            {loading && (
              <div className="absolute inset-0 bg-paper/50 backdrop-blur-sm flex items-center justify-center z-50">
                <span className="label-tiny animate-pulse">Synchronizing Data...</span>
              </div>
            )}

            <AnimatePresence mode="wait">
              {activeTab === 'products' && (
                <motion.div
                  key="products"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8"
                >
                  <div className="flex justify-between items-center">
                    <h2 className="text-3xl font-display uppercase italic">Inventory Units</h2>
                    <button 
                      onClick={() => { setIsAddingProduct(true); setIsEditingProduct(false); }}
                      className="px-6 py-2 bg-white text-black text-[10px] font-black uppercase tracking-widest hover:bg-accent hover:text-white transition-all"
                    >
                      <Plus className="w-4 h-4 inline-block mr-2" /> New Unit
                    </button>
                  </div>

                  {isAddingProduct && (
                    <form onSubmit={handleAddProduct} className="p-8 border border-accent/20 bg-accent/5 space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="label-tiny opacity-40">Unit Name</label>
                          <input 
                            required
                            type="text" 
                            className="w-full bg-paper border border-white/10 p-3 text-sm focus:border-accent outline-none"
                            value={newProduct.name}
                            onChange={e => setNewProduct({...newProduct, name: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="label-tiny opacity-40">Category</label>
                          <select 
                            className="w-full bg-paper border border-white/10 p-3 text-sm focus:border-accent outline-none"
                            value={newProduct.category}
                            onChange={e => setNewProduct({...newProduct, category: e.target.value})}
                          >
                            <option>Acoustic</option>
                            <option>Electric</option>
                            <option>Accessories</option>
                          </select>
                        </div>
                        <div className="space-y-2 md:col-span-2">
                          <label className="label-tiny opacity-40">Description</label>
                          <textarea 
                            required
                            className="w-full bg-paper border border-white/10 p-3 text-sm focus:border-accent outline-none h-24"
                            value={newProduct.description}
                            onChange={e => setNewProduct({...newProduct, description: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="label-tiny opacity-40">Price (USD)</label>
                          <input 
                            required
                            type="number" 
                            className="w-full bg-paper border border-white/10 p-3 text-sm focus:border-accent outline-none"
                            value={newProduct.price}
                            onChange={e => setNewProduct({...newProduct, price: Number(e.target.value)})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="label-tiny opacity-40">Image URL</label>
                          <input 
                            required
                            type="url" 
                            className="w-full bg-paper border border-white/10 p-3 text-sm focus:border-accent outline-none"
                            value={newProduct.image}
                            onChange={e => setNewProduct({...newProduct, image: e.target.value})}
                          />
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <button type="submit" className="px-8 py-3 bg-accent text-white label-tiny font-black">Verify & Commit</button>
                        <button type="button" onClick={() => setIsAddingProduct(false)} className="px-8 py-3 border border-white/10 label-tiny opacity-40 hover:opacity-100">Abort</button>
                      </div>
                    </form>
                  )}

                  {isEditingProduct && editingProduct && (
                    <form onSubmit={handleUpdateProduct} className="p-8 border border-accent/20 bg-accent/5 space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="label-tiny opacity-40">Unit Name</label>
                          <input 
                            required
                            type="text" 
                            className="w-full bg-paper border border-white/10 p-3 text-sm focus:border-accent outline-none"
                            value={editingProduct.name}
                            onChange={e => setEditingProduct({...editingProduct, name: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="label-tiny opacity-40">Category</label>
                          <select 
                            className="w-full bg-paper border border-white/10 p-3 text-sm focus:border-accent outline-none"
                            value={editingProduct.category}
                            onChange={e => setEditingProduct({...editingProduct, category: e.target.value as any})}
                          >
                            <option>Acoustic</option>
                            <option>Electric</option>
                            <option>Accessories</option>
                          </select>
                        </div>
                        <div className="space-y-2 md:col-span-2">
                          <label className="label-tiny opacity-40">Description</label>
                          <textarea 
                            required
                            className="w-full bg-paper border border-white/10 p-3 text-sm focus:border-accent outline-none h-24"
                            value={editingProduct.description}
                            onChange={e => setEditingProduct({...editingProduct, description: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="label-tiny opacity-40">Price (USD)</label>
                          <input 
                            required
                            type="number" 
                            className="w-full bg-paper border border-white/10 p-3 text-sm focus:border-accent outline-none"
                            value={editingProduct.price}
                            onChange={e => setEditingProduct({...editingProduct, price: Number(e.target.value)})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="label-tiny opacity-40">Image URL</label>
                          <input 
                            required
                            type="url" 
                            className="w-full bg-paper border border-white/10 p-3 text-sm focus:border-accent outline-none"
                            value={editingProduct.image}
                            onChange={e => setEditingProduct({...editingProduct, image: e.target.value})}
                          />
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <button type="submit" className="px-8 py-3 bg-accent text-white label-tiny font-black">Verify & Modify</button>
                        <button type="button" onClick={() => { setIsEditingProduct(false); setEditingProduct(null); }} className="px-8 py-3 border border-white/10 label-tiny opacity-40 hover:opacity-100">Abort</button>
                      </div>
                    </form>
                  )}

                  <div className="border border-white/10 divide-y divide-white/5">
                    {products.map((p) => (
                      <div key={p.id} className="flex items-center gap-6 p-4 hover:bg-white/[0.02]">
                        <img src={p.image} className="w-16 h-16 object-cover grayscale" referrerPolicy="no-referrer" />
                        <div className="flex-1">
                          <p className="label-tiny text-accent">[{p.category}]</p>
                          <p className="text-lg font-bold uppercase tracking-tight">{p.name}</p>
                          <p className="text-[10px] text-white/40 uppercase">${p.price}</p>
                        </div>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => {
                              setIsEditingProduct(true);
                              setIsAddingProduct(false);
                              setEditingProduct(p);
                            }}
                            className="p-3 text-white/20 hover:text-white transition-colors"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleRemoveProduct(p.id)}
                            className="p-3 text-white/20 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'orders' && (
                <motion.div
                  key="orders"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8"
                >
                  <h2 className="text-3xl font-display uppercase italic">Dispatch Portfolio</h2>
                  
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order.id} className="border border-white/10 p-6 space-y-4">
                        <div className="flex justify-between items-start">
                          <div className="space-y-1">
                            <p className="label-tiny text-accent">Order // {order.id.slice(0, 8)}</p>
                            <p className="text-sm font-bold uppercase">{order.customerEmail}</p>
                            {order.shippingInfo && (
                              <div className="mt-2 p-3 bg-white/5 border border-white/10 space-y-2">
                                <p className="text-[10px] font-black uppercase text-accent tracking-widest">Archival Logistics Data:</p>
                                <div className="grid grid-cols-2 gap-4 text-[9px] uppercase tracking-wider text-white/60">
                                  <div>
                                    <p className="opacity-40">Name</p>
                                    <p className="text-white font-bold">{order.shippingInfo.fullName}</p>
                                  </div>
                                  <div>
                                    <p className="opacity-40">Phone</p>
                                    <p className="text-white font-bold">{order.shippingInfo.phone}</p>
                                  </div>
                                  <div className="col-span-2">
                                    <p className="opacity-40">Destination</p>
                                    <p className="text-white font-bold">
                                      {order.shippingInfo.address}, {order.shippingInfo.state} - {order.shippingInfo.pincode}
                                    </p>
                                  </div>
                                  <div>
                                    <p className="opacity-40">Settlement</p>
                                    <p className="text-white font-bold">{order.shippingInfo.paymentMethod}</p>
                                  </div>
                                  {order.shippingInfo.discountApplied && order.shippingInfo.discountApplied !== 'none' && (
                                    <div>
                                      <p className="opacity-40">Protocol Code</p>
                                      <p className="text-accent font-bold">{order.shippingInfo.discountApplied}</p>
                                    </div>
                                  )}
                                </div>
                              </div>
                            )}
                            <p className="text-[10px] text-white/30 uppercase mt-2">
                              {new Date(order.createdAt?.toDate()).toLocaleString()}
                            </p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            {(['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'] as const).map((s) => (
                              <button
                                key={s}
                                onClick={() => handleUpdateOrderStatus(order.id, s)}
                                className={`px-3 py-1 text-[8px] font-black uppercase tracking-widest border transition-all ${
                                  order.status === s 
                                    ? s === 'cancelled' ? 'bg-red-500 border-red-500 text-white' : 'bg-accent border-accent text-white'
                                    : 'border-white/10 text-white/20 hover:border-white/30'
                                }`}
                              >
                                {s}
                              </button>
                            ))}
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-4 pt-4 border-t border-white/5">
                          {order.items.map((item: any, idx: number) => (
                            <div key={idx} className="bg-white/5 px-3 py-1 rounded-sm">
                              <p className="text-[10px] font-bold uppercase tracking-tighter">
                                {item.name} <span className="text-accent ml-2">x{item.quantity}</span>
                              </p>
                            </div>
                          ))}
                        </div>

                        <p className="text-xl font-bold tracking-tighter text-right">
                          Total: ${order.totalAmount.toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'discounts' && (
                <motion.div
                  key="discounts"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8"
                >
                  <h2 className="text-3xl font-display uppercase italic">Promotion Logic</h2>

                  <form onSubmit={handleAddDiscount} className="p-6 border border-white/10 flex flex-col md:flex-row gap-6 items-end">
                    <div className="flex-1 space-y-2">
                      <label className="label-tiny opacity-40">Coupon Code</label>
                      <input 
                        required
                        type="text" 
                        placeholder="SUMMER24"
                        className="w-full bg-paper border border-white/10 p-3 text-sm focus:border-accent outline-none uppercase"
                        value={newDiscount.code}
                        onChange={e => setNewDiscount({...newDiscount, code: e.target.value})}
                      />
                    </div>
                    <div className="w-full md:w-32 space-y-2">
                      <label className="label-tiny opacity-40">Reduction %</label>
                      <input 
                        required
                        type="number" 
                        placeholder="15"
                        className="w-full bg-paper border border-white/10 p-3 text-sm focus:border-accent outline-none"
                        value={newDiscount.percentage}
                        onChange={e => setNewDiscount({...newDiscount, percentage: Number(e.target.value)})}
                      />
                    </div>
                    <button type="submit" className="px-10 py-3 bg-white text-black label-tiny font-black uppercase">Inject Code</button>
                  </form>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {discounts.map((d) => (
                      <div key={d.id} className="p-6 border border-accent/20 bg-accent/5 flex justify-between items-center group">
                        <div>
                          <p className="text-2xl font-display text-accent uppercase leading-none">{d.code}</p>
                          <p className="label-tiny opacity-50">{d.percentage}% Discount Value</p>
                        </div>
                        <button 
                          onClick={() => handleRemoveDiscount(d.id)}
                          className="opacity-0 group-hover:opacity-100 p-2 text-white/20 hover:text-red-500 transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
