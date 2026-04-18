import React from 'react';
import { Product } from '../types';
import { useCart } from '../CartContext';
import { motion } from 'motion/react';
import { Plus } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = React.memo(({ product }: { product: Product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div 
      layout
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "100px" }}
      className="group relative border border-white/10 p-6 hover:border-accent transition-colors bg-card-bg"
    >
      <div className="relative aspect-square overflow-hidden bg-stone-900 mb-6">
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 grayscale group-hover:grayscale-0 group-hover:scale-105"
        />
        <div className="absolute top-0 left-0 w-full h-full bg-accent/0 group-hover:bg-accent/5 transition-colors pointer-events-none" />
      </div>
      
      <div className="space-y-4">
        <div className="flex justify-between items-start">
          <span className="label-tiny">{product.category}</span>
        </div>
        
        <div className="space-y-1">
          <h3 className="text-2xl font-display leading-[0.9]">
            {product.name}
          </h3>
          <p className="text-white/40 text-[11px] uppercase tracking-tight leading-relaxed line-clamp-2">
            {product.description}
          </p>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          <p className="text-2xl font-bold tracking-tighter">
            ₹{product.price.toLocaleString()}
          </p>
          <button 
            onClick={() => addToCart(product)}
            className="px-4 py-2 bg-white text-black text-[10px] font-black uppercase tracking-widest hover:bg-accent hover:text-white transition-all transform active:scale-95"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
});

interface ProductListProps {
  products: Product[];
  category: string;
}

export default function ProductList({ products, category }: ProductListProps) {
  const filtered = React.useMemo(() => 
    category === 'All' 
      ? products 
      : products.filter(p => p.category === category)
  , [products, category]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
      {filtered.map((product) => (
        <div key={product.id}>
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}
