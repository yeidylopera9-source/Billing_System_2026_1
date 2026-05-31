import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  UtensilsCrossed,
  Clock,
  Star,
  Flame,
  CreditCard,
  Wallet,
  Smartphone,
  Banknote,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { Product } from '../context/CartContext';

const DAILY_MENU: Product[] = [
  {
    id: 'm1',
    name: 'Almuerzo Ejecutivo: Salmón',
    price: 15.0,
    category: 'Menú del Día',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600',
    description: 'Salmón a la plancha con puré de papas y espárragos frescos.',
  },
  {
    id: 'm2',
    name: 'Bowl Saludable de Quinoa',
    price: 12.5,
    category: 'Menú del Día',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600',
    description: 'Quinoa orgánica, aguacate, garbanzos y aderezo cítrico.',
  },
  {
    id: 'm3',
    name: 'Pasta Carbonara Auténtica',
    price: 11.0,
    category: 'Menú del Día',
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600',
    description: 'Pasta fresca con tocino, huevo, pecorino y pimienta negra.',
  },
  {
    id: 'm4',
    name: 'Hamburguesa Artesana',
    price: 14.0,
    category: 'Menú del Día',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600',
    description: 'Carne 100% res con queso cheddar fundido y patatas fritas.',
  },
  {
    id: 'm5',
    name: 'Pollo al Limón',
    price: 13.0,
    category: 'Menú del Día',
    image: 'https://thesavorycipolla.com/wp-content/uploads/2025/02/pollo-al-limone-14-180x270.jpg',
    description: 'Pechuga al horno con hierbas frescas y arroz integral.',
  },
  {
    id: 'm6',
    name: 'Ensalada César Premium',
    price: 10.5,
    category: 'Menú del Día',
    image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=600',
    description: 'Lechuga romana, crutones, anchoas y aderezo casero.',
  },
];

const PAYMENT_METHODS = [
  {
    icon: CreditCard,
    name: 'Tarjeta de Crédito/Débito',
    desc: 'Visa, MasterCard, American Express',
    color: '#0ea5e9',
  },
  {
    icon: Smartphone,
    name: 'Pago Digital',
    desc: 'PSE, Nequi, Daviplata, Bancolombia',
    color: '#10b981',
  },
  {
    icon: Wallet,
    name: 'Billetera Virtual',
    desc: 'PayPal, Mercado Pago',
    color: '#8b5cf6',
  },
  {
    icon: Banknote,
    name: 'Efectivo',
    desc: 'Pago en caja al retirar el pedido',
    color: '#f59e0b',
  },
];

type Tab = 'menu' | 'payment';

export const Menu = () => {
  const [activeTab, setActiveTab] = useState<Tab>('menu');

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #10b981, #34d399)', boxShadow: '0 0 20px rgba(16,185,129,0.3)' }}
        >
          <UtensilsCrossed className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Menú del Día</h1>
          <p className="text-xs" style={{ color: 'rgba(16,185,129,0.6)' }}>
            Platos frescos preparados hoy · Disponible 06:00 – 19:00
          </p>
        </div>
      </motion.div>

      {/* Banner */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative overflow-hidden rounded-2xl p-8 border"
        style={{
          background: 'linear-gradient(135deg, rgba(16,185,129,0.15) 0%, rgba(14,165,233,0.1) 100%)',
          borderColor: 'rgba(16,185,129,0.25)',
        }}
      >
        <div
          className="absolute top-0 right-0 w-64 h-64 pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 70%)',
            filter: 'blur(30px)',
          }}
        />
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest border"
              style={{
                background: 'rgba(239,68,68,0.1)',
                borderColor: 'rgba(239,68,68,0.3)',
                color: '#f87171',
              }}
            >
              <Flame className="w-3 h-3 fill-current" />
              Sugerencia del Chef
            </div>
            <h2 className="text-4xl font-black text-white">Platos del Día</h2>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" style={{ color: '#34d399' }} />
                <span className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  06:00 – 19:00
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 fill-current" style={{ color: '#fbbf24' }} />
                <span className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  4.9 / 5.0
                </span>
              </div>
            </div>
          </div>
          <div
            className="w-28 h-28 rounded-2xl flex items-center justify-center border shrink-0"
            style={{
              background: 'rgba(16,185,129,0.1)',
              borderColor: 'rgba(16,185,129,0.3)',
              boxShadow: '0 0 40px rgba(16,185,129,0.2)',
            }}
          >
            <UtensilsCrossed className="w-14 h-14" style={{ color: 'rgba(52,211,153,0.7)' }} />
          </div>
        </div>
      </motion.section>

      {/* Tabs */}
      <div
        className="flex rounded-xl p-1 border w-fit"
        style={{ background: 'rgba(8,22,50,0.8)', borderColor: 'rgba(0,212,255,0.15)' }}
      >
        {[
          { key: 'menu', label: 'Comidas a Seleccionar', icon: UtensilsCrossed },
          { key: 'payment', label: 'Métodos de Pago', icon: CreditCard },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as Tab)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold transition-all"
            style={
              activeTab === tab.key
                ? {
                    background: 'linear-gradient(135deg, #0ea5e9, #10b981)',
                    color: 'white',
                    boxShadow: '0 0 20px rgba(0,212,255,0.3)',
                  }
                : { color: 'rgba(148,163,184,0.6)' }
            }
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'menu' ? (
          <motion.div
            key="menu"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {DAILY_MENU.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="payment"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            {PAYMENT_METHODS.map((method, i) => (
              <motion.div
                key={method.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-5 p-6 rounded-2xl border group cursor-pointer transition-all"
                style={{
                  background: 'rgba(8,22,50,0.9)',
                  borderColor: 'rgba(0,212,255,0.12)',
                }}
                whileHover={{
                  scale: 1.02,
                  borderColor: `${method.color}66`,
                  boxShadow: `0 0 20px ${method.color}22`,
                }}
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: `${method.color}20`,
                    border: `1px solid ${method.color}40`,
                  }}
                >
                  <method.icon className="w-7 h-7" style={{ color: method.color }} />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-white">{method.name}</h4>
                  <p className="text-sm mt-0.5" style={{ color: 'rgba(148,163,184,0.6)' }}>
                    {method.desc}
                  </p>
                </div>
                <ChevronRight
                  className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: method.color }}
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
