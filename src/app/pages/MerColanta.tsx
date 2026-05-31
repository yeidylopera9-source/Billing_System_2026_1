import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Package, Beef, Milk, Leaf, Sparkles, Filter } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { Product } from '../context/CartContext';

const ALL_PRODUCTS: Product[] = [
  // Carnes
  {
    id: 'c1',
    name: 'Filete de Ternera',
    price: 18.5,
    category: 'Carnes',
    image: 'https://images.unsplash.com/photo-1560781290-7dc94c0f8f4f?w=600',
    description: 'Corte premium de ternera alimentada con pasto natural.',
  },
  {
    id: 'c2',
    name: 'Pechuga de Pollo',
    price: 9.9,
    category: 'Carnes',
    image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=600',
    description: 'Pollo fresco de granja, sin hormonas ni antibióticos.',
  },
  {
    id: 'c3',
    name: 'Costillas de Cerdo',
    price: 14.2,
    category: 'Carnes',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600',
    description: 'Ideales para barbecoa o asado lento con especias.',
  },
  {
    id: 'c4',
    name: 'Carne Molida Premium',
    price: 11.5,
    category: 'Carnes',
    image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=600',
    description: 'Mezcla selecta de cortes para hamburguesas o salsas.',
  },
  // Lácteos
  {
    id: 'l1',
    name: 'Leche Entera 1L',
    price: 1.5,
    category: 'Lácteos',
    image: 'https://tse1.mm.bing.net/th/id/OIP.YYiEqzojMKBI76LkjRBrFgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
    description: 'Leche fresca pasteurizada de vacas de montaña colombiana.',
  },
  {
    id: 'l2',
    name: 'Queso Campesino',
    price: 8.0,
    category: 'Lácteos',
    image: 'https://prodcdnmobisoft.oxxodomicilios.com/01HSCBA4HMG8RTP5P1MQEM6C0Q.jpg',
    description: 'Queso fresco artesanal, suave y delicioso.',
  },
  {
    id: 'l3',
    name: 'Yogurt Natural 1kg',
    price: 4.5,
    category: 'Lácteos',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600',
    description: 'Textura cremosa, alto contenido proteico, sin azúcar.',
  },
  {
    id: 'l4',
    name: 'Mantequilla 250g',
    price: 3.2,
    category: 'Lácteos',
    image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=600',
    description: 'Mantequilla sin sal, ideal para repostería y cocina.',
  },
  // Verduras
  {
    id: 'v1',
    name: 'Brócoli Orgánico',
    price: 2.3,
    category: 'Verduras',
    image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=600',
    description: 'Brócoli fresco recién cosechado, rico en vitaminas.',
  },
  {
    id: 'v2',
    name: 'Zanahorias 1kg',
    price: 1.8,
    category: 'Verduras',
    image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=600',
    description: 'Zanahorias dulces y crujientes, cultivadas localmente.',
  },
  {
    id: 'v3',
    name: 'Tomate Chonto',
    price: 2.5,
    category: 'Verduras',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=600',
    description: 'Tomates maduros seleccionados, perfectos para salsas.',
  },
  {
    id: 'v4',
    name: 'Espinaca Fresca',
    price: 2.0,
    category: 'Verduras',
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600',
    description: 'Espinaca tierna y fresca, alta en hierro y antioxidantes.',
  },
];

const CATEGORIES = [
  { key: 'Todos', label: 'Todos', icon: Package, color: '#00d4ff' },
  { key: 'Carnes', label: 'Carnes', icon: Beef, color: '#f87171' },
  { key: 'Lácteos', label: 'Lácteos', icon: Milk, color: '#fbbf24' },
  { key: 'Verduras', label: 'Verduras', icon: Leaf, color: '#34d399' },
];

export const MerColanta = () => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = ALL_PRODUCTS.filter((p) => {
    const matchesCat = selectedCategory === 'Todos' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const activeCategory = CATEGORIES.find((c) => c.key === selectedCategory);

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-5"
      >
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #06b6d4, #0ea5e9)',
              boxShadow: '0 0 20px rgba(6,182,212,0.3)',
            }}
          >
            <Package className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">MerColanta</h1>
            <p className="text-xs" style={{ color: 'rgba(0,212,255,0.5)' }}>
              {filteredProducts.length} productos disponibles
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="relative group w-full sm:w-72">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors"
            style={{ color: 'rgba(0,212,255,0.4)' }}
          />
          <input
            type="text"
            placeholder="Buscar productos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl outline-none text-sm transition-all text-white placeholder:text-slate-500"
            style={{
              background: 'rgba(8,22,50,0.9)',
              border: '1px solid rgba(0,212,255,0.15)',
            }}
            onFocus={(e) => {
              e.currentTarget.style.border = '1px solid rgba(0,212,255,0.4)';
              e.currentTarget.style.boxShadow = '0 0 20px rgba(0,212,255,0.1)';
            }}
            onBlur={(e) => {
              e.currentTarget.style.border = '1px solid rgba(0,212,255,0.15)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          />
        </div>
      </motion.div>

      {/* Category tabs */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex gap-3 overflow-x-auto pb-1"
      >
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.key;
          return (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm whitespace-nowrap border transition-all hover:scale-105 active:scale-95 shrink-0"
              style={
                isActive
                  ? {
                      background: `${cat.color}20`,
                      borderColor: `${cat.color}60`,
                      color: cat.color,
                      boxShadow: `0 0 15px ${cat.color}20`,
                    }
                  : {
                      background: 'rgba(8,22,50,0.8)',
                      borderColor: 'rgba(0,212,255,0.12)',
                      color: 'rgba(148,163,184,0.6)',
                    }
              }
            >
              <cat.icon className="w-4 h-4" />
              {cat.label}
            </button>
          );
        })}
      </motion.div>

      {/* Productos */}
      <AnimatePresence mode="wait">
        {filteredProducts.length > 0 ? (
          <motion.div
            key={selectedCategory + searchQuery}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {filteredProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.85, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: i * 0.06, type: 'spring', stiffness: 150 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-24 text-center space-y-5"
          >
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center mx-auto"
              style={{
                background: 'rgba(0,212,255,0.08)',
                border: '1px solid rgba(0,212,255,0.15)',
              }}
            >
              <Package className="w-10 h-10" style={{ color: 'rgba(0,212,255,0.3)' }} />
            </div>
            <h3 className="text-xl font-bold text-white">Sin resultados</h3>
            <p className="text-sm" style={{ color: 'rgba(148,163,184,0.5)' }}>
              Prueba con otra búsqueda o categoría.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
