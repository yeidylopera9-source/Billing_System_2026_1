import React, { useState } from 'react';
import { NavLink, Link } from 'react-router';
import {
  ShoppingCart,
  LayoutDashboard,
  UserPlus,
  UtensilsCrossed,
  Package,
  Home,
  Menu as MenuIcon,
  X,
  Zap,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar = () => {
  const { itemsCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: '/', label: 'Inicio', icon: Home, end: true },
    { to: '/register', label: 'Registro', icon: UserPlus, end: false },
    { to: '/menu', label: 'Menú del Día', icon: UtensilsCrossed, end: false },
    { to: '/mercolanta', label: 'MerColanta', icon: Package, end: false },
    { to: '/cart', label: 'Carrito', icon: ShoppingCart, end: false, badge: itemsCount },
    { to: '/admin', label: 'Admin', icon: LayoutDashboard, end: false },
  ];

  const activeStyle: React.CSSProperties = {
    background: 'rgba(0,212,255,0.1)',
    color: '#00d4ff',
    borderColor: 'rgba(0,212,255,0.3)',
  };

  return (
    <nav
      className="sticky top-0 z-50 border-b"
      style={{
        background: 'rgba(3, 11, 26, 0.95)',
        borderColor: 'rgba(0,212,255,0.15)',
        backdropFilter: 'blur(20px)',
      }}
    >
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110"
            style={{
              background: 'linear-gradient(135deg, #0ea5e9, #10b981)',
              boxShadow: '0 0 20px rgba(0,212,255,0.3)',
            }}
          >
            <Zap className="w-5 h-5 text-white" fill="white" fillOpacity={0.9} />
          </div>
          <span
            className="font-black text-xl tracking-wider"
            style={{
              background: 'linear-gradient(135deg, #00d4ff, #00ff88)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            BILLFLOW
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className="relative flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-sm font-medium border border-transparent"
              style={({ isActive }) =>
                isActive
                  ? activeStyle
                  : { color: 'rgba(255,255,255,0.55)' }
              }
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.color = 'rgba(0,212,255,0.8)';
                el.style.background = 'rgba(0,212,255,0.05)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                // Check if active
                if (!el.getAttribute('aria-current')) {
                  el.style.color = 'rgba(255,255,255,0.55)';
                  el.style.background = 'transparent';
                }
              }}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
              {item.badge != null && item.badge > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="ml-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-bold text-white"
                  style={{ background: 'linear-gradient(135deg, #0ea5e9, #10b981)' }}
                >
                  {item.badge}
                </motion.span>
              )}
            </NavLink>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-lg border transition-colors"
          style={{
            borderColor: 'rgba(0,212,255,0.2)',
            color: '#00d4ff',
            background: 'rgba(0,212,255,0.05)',
          }}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t overflow-hidden"
            style={{ borderColor: 'rgba(0,212,255,0.1)' }}
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-1">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <NavLink
                    to={item.to}
                    end={item.end}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium border border-transparent"
                    style={({ isActive }) =>
                      isActive
                        ? { ...activeStyle, borderColor: 'rgba(0,212,255,0.2)' }
                        : { color: 'rgba(255,255,255,0.6)' }
                    }
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                    {item.badge != null && item.badge > 0 && (
                      <span
                        className="ml-auto px-2 py-0.5 rounded-full text-[10px] font-bold text-white"
                        style={{ background: 'linear-gradient(135deg, #0ea5e9, #10b981)' }}
                      >
                        {item.badge}
                      </span>
                    )}
                  </NavLink>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
