import React from 'react';
import { ShoppingCart, Plus, Minus, Heart } from 'lucide-react';
import { useCart, Product } from '../context/CartContext';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, removeFromCart, cart } = useCart();
  const cartItem = cart.find((item) => item.id === product.id);

  const handleAdd = () => {
    addToCart(product);
    toast.success(`Añadido: ${product.name}`, {
      duration: 1500,
      icon: <ShoppingCart className="w-4 h-4" style={{ color: '#00d4ff' }} />,
    });
  };

  const categoryColor =
    product.category === 'Carnes'
      ? { border: 'rgba(239,68,68,0.4)', badge: 'rgba(239,68,68,0.15)', text: '#f87171' }
      : product.category === 'Lácteos'
      ? { border: 'rgba(234,179,8,0.4)', badge: 'rgba(234,179,8,0.15)', text: '#fbbf24' }
      : product.category === 'Verduras'
      ? { border: 'rgba(16,185,129,0.4)', badge: 'rgba(16,185,129,0.15)', text: '#34d399' }
      : { border: 'rgba(0,212,255,0.4)', badge: 'rgba(0,212,255,0.15)', text: '#00d4ff' };

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="relative overflow-hidden rounded-2xl p-4 border transition-all duration-300 group"
      style={{
        background: 'rgba(8, 22, 50, 0.9)',
        borderColor: 'rgba(0,212,255,0.12)',
        backdropFilter: 'blur(10px)',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = categoryColor.border;
        (e.currentTarget as HTMLElement).style.boxShadow = `0 0 25px ${categoryColor.border}`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,212,255,0.12)';
        (e.currentTarget as HTMLElement).style.boxShadow = 'none';
      }}
    >
      {/* Hover glow bg */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at top left, ${categoryColor.border.replace('0.4', '0.06')} 0%, transparent 60%)`,
        }}
      />

      {/* Image */}
      <div className="relative h-44 rounded-xl overflow-hidden mb-4 bg-[#0a1628]">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(8,22,50,0.8) 0%, transparent 50%)' }} />

        {/* Category badge */}
        <div
          className="absolute bottom-2 left-2 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border"
          style={{
            background: categoryColor.badge,
            borderColor: categoryColor.border,
            color: categoryColor.text,
          }}
        >
          {product.category}
        </div>

        {/* Wishlist */}
        <button
          className="absolute top-2 right-2 p-1.5 rounded-full border transition-all hover:scale-110"
          style={{
            background: 'rgba(8,22,50,0.8)',
            borderColor: 'rgba(255,255,255,0.1)',
            color: 'rgba(255,255,255,0.4)',
          }}
        >
          <Heart className="w-4 h-4" />
        </button>
      </div>

      {/* Content */}
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h3
            className="font-bold text-white group-hover:text-[#00d4ff] transition-colors line-clamp-1 text-sm"
          >
            {product.name}
          </h3>
          <span
            className="font-black text-sm shrink-0"
            style={{
              background: 'linear-gradient(135deg, #00d4ff, #00ff88)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            ${product.price.toFixed(2)}
          </span>
        </div>

        <p className="text-xs line-clamp-2 h-8" style={{ color: 'rgba(148,163,184,0.6)' }}>
          {product.description || 'Producto fresco y de alta calidad para tu mesa.'}
        </p>

        {/* Add to cart */}
        <div className="flex items-center gap-2 pt-1">
          {cartItem ? (
            <div className="flex items-center gap-1 flex-1">
              <button
                onClick={() => removeFromCart(cartItem.id)}
                className="w-9 h-9 rounded-lg flex items-center justify-center border transition-all hover:scale-110 active:scale-95"
                style={{
                  background: 'rgba(239,68,68,0.1)',
                  borderColor: 'rgba(239,68,68,0.3)',
                  color: '#f87171',
                }}
              >
                <Minus className="w-4 h-4" />
              </button>
              <div
                className="flex-1 h-9 rounded-lg flex items-center justify-center font-bold text-sm border"
                style={{
                  background: 'rgba(0,212,255,0.08)',
                  borderColor: 'rgba(0,212,255,0.2)',
                  color: '#00d4ff',
                }}
              >
                {cartItem.quantity}
              </div>
              <button
                onClick={handleAdd}
                className="w-9 h-9 rounded-lg flex items-center justify-center border transition-all hover:scale-110 active:scale-95"
                style={{
                  background: 'rgba(16,185,129,0.1)',
                  borderColor: 'rgba(16,185,129,0.3)',
                  color: '#34d399',
                }}
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleAdd}
              className="flex-1 py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-95"
              style={{
                background: 'linear-gradient(135deg, rgba(14,165,233,0.2), rgba(16,185,129,0.2))',
                border: '1px solid rgba(0,212,255,0.25)',
                color: '#00d4ff',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'linear-gradient(135deg, #0ea5e9, #10b981)';
                (e.currentTarget as HTMLElement).style.color = 'white';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 0 20px rgba(0,212,255,0.3)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'linear-gradient(135deg, rgba(14,165,233,0.2), rgba(16,185,129,0.2))';
                (e.currentTarget as HTMLElement).style.color = '#00d4ff';
                (e.currentTarget as HTMLElement).style.boxShadow = 'none';
              }}
            >
              <Plus className="w-4 h-4" />
              Añadir
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};
