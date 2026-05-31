import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldCheck,
  Lock,
  Eye,
  EyeOff,
  Plus,
  Trash2,
  Edit3,
  Package,
  TrendingUp,
  Users,
  Receipt,
  Sparkles,
  ChevronRight,
  Save,
  X,
  AlertTriangle,
} from 'lucide-react';
import { toast } from 'sonner';

const ADMIN_PASSWORD = 'admin123';

interface ProductItem {
  id: string;
  name: string;
  price: number;
  category: string;
  stock: number;
}

const INITIAL_PRODUCTS: ProductItem[] = [
  { id: 'p1', name: 'Filete de Ternera', price: 18.5, category: 'Carnes', stock: 45 },
  { id: 'p2', name: 'Pechuga de Pollo', price: 9.9, category: 'Carnes', stock: 120 },
  { id: 'p3', name: 'Leche Entera 1L', price: 1.5, category: 'Lácteos', stock: 200 },
  { id: 'p4', name: 'Queso Campesino', price: 8.0, category: 'Lácteos', stock: 60 },
  { id: 'p5', name: 'Brócoli Orgánico', price: 2.3, category: 'Verduras', stock: 80 },
  { id: 'p6', name: 'Tomate Chonto', price: 2.5, category: 'Verduras', stock: 150 },
];

const STATS = [
  { label: 'Productos Activos', value: '6', icon: Package, color: '#00d4ff', change: '+2 este mes' },
  { label: 'Ventas Hoy', value: '$1,248', icon: TrendingUp, color: '#00ff88', change: '+12%' },
  { label: 'Usuarios', value: '348', icon: Users, color: '#a78bfa', change: '+28 nuevos' },
  { label: 'Facturas', value: '91', icon: Receipt, color: '#fb923c', change: 'Este mes' },
];

const categoryColors: Record<string, string> = {
  Carnes: '#f87171',
  Lácteos: '#fbbf24',
  Verduras: '#34d399',
};

/* ===== LOGIN SCREEN ===== */
const AdminLogin = ({ onLogin }: { onLogin: () => void }) => {
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');
  const [attempts, setAttempts] = useState(0);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      onLogin();
      toast.success('Acceso concedido', { description: 'Bienvenido al panel de administración.' });
    } else {
      setAttempts((a) => a + 1);
      setError('Contraseña incorrecta. Inténtalo de nuevo.');
      setPassword('');
    }
  };

  return (
    <div className="max-w-md mx-auto py-16 space-y-8">
      {/* Icon */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200 }}
        className="flex flex-col items-center gap-4"
      >
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center relative"
          style={{
            background: 'linear-gradient(135deg, rgba(99,102,241,0.3), rgba(139,92,246,0.2))',
            border: '1px solid rgba(139,92,246,0.4)',
            boxShadow: '0 0 40px rgba(139,92,246,0.2)',
          }}
        >
          <ShieldCheck className="w-10 h-10" style={{ color: '#a78bfa' }} />
          <Sparkles
            className="absolute -top-1 -right-1 w-5 h-5"
            style={{ color: '#00ff88' }}
          />
        </div>
        <div className="text-center">
          <h1 className="text-2xl font-black text-white">Administración</h1>
          <p className="text-sm mt-1" style={{ color: 'rgba(148,163,184,0.6)' }}>
            Solo personal autorizado
          </p>
        </div>
      </motion.div>

      {/* Form */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-2xl p-8 border space-y-6"
        style={{
          background: 'rgba(8,22,50,0.95)',
          borderColor: 'rgba(139,92,246,0.25)',
        }}
      >
        {attempts >= 3 && (
          <div
            className="flex items-center gap-3 p-3 rounded-xl text-sm"
            style={{
              background: 'rgba(239,68,68,0.1)',
              border: '1px solid rgba(239,68,68,0.3)',
              color: '#f87171',
            }}
          >
            <AlertTriangle className="w-4 h-4 shrink-0" />
            Demasiados intentos fallidos. Contacta al administrador.
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-2">
            <label
              className="text-xs font-bold uppercase tracking-wider"
              style={{ color: 'rgba(139,92,246,0.7)' }}
            >
              Contraseña de Acceso
            </label>
            <div className="relative">
              <Lock
                className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4"
                style={{ color: 'rgba(139,92,246,0.5)' }}
              />
              <input
                type={showPwd ? 'text' : 'password'}
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(''); }}
                placeholder="••••••••"
                className="w-full pl-10 pr-11 py-3.5 rounded-xl outline-none text-sm text-white"
                style={{
                  background: 'rgba(99,102,241,0.08)',
                  border: `1px solid ${error ? 'rgba(239,68,68,0.5)' : 'rgba(139,92,246,0.2)'}`,
                }}
                onFocus={(e) => {
                  e.currentTarget.style.border = '1px solid rgba(139,92,246,0.5)';
                  e.currentTarget.style.boxShadow = '0 0 20px rgba(139,92,246,0.1)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.border = `1px solid ${error ? 'rgba(239,68,68,0.5)' : 'rgba(139,92,246,0.2)'}`;
                  e.currentTarget.style.boxShadow = 'none';
                }}
              />
              <button
                type="button"
                onClick={() => setShowPwd(!showPwd)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 transition-opacity"
                style={{ color: 'rgba(139,92,246,0.5)' }}
              >
                {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {error && (
              <p className="text-xs" style={{ color: '#f87171' }}>
                {error}
              </p>
            )}
            <p className="text-xs" style={{ color: 'rgba(148,163,184,0.4)' }}>
              Contraseña demo: <span style={{ color: 'rgba(167,139,250,0.6)' }}>admin123</span>
            </p>
          </div>

          <button
            type="submit"
            disabled={attempts >= 5}
            className="w-full py-3.5 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-40"
            style={{
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              boxShadow: '0 0 25px rgba(99,102,241,0.3)',
            }}
          >
            <ShieldCheck className="w-4 h-4" />
            Ingresar al Panel
            <ChevronRight className="w-4 h-4" />
          </button>
        </form>
      </motion.div>
    </div>
  );
};

/* ===== PRODUCT FORM MODAL ===== */
const ProductForm = ({
  product,
  onSave,
  onClose,
}: {
  product?: ProductItem | null;
  onSave: (p: ProductItem) => void;
  onClose: () => void;
}) => {
  const [form, setForm] = useState<Omit<ProductItem, 'id'>>({
    name: product?.name ?? '',
    price: product?.price ?? 0,
    category: product?.category ?? 'Carnes',
    stock: product?.stock ?? 0,
  });

  const handleSave = () => {
    if (!form.name.trim()) return;
    onSave({
      id: product?.id ?? `p${Date.now()}`,
      ...form,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(3,11,26,0.85)', backdropFilter: 'blur(10px)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ scale: 0.8, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 30 }}
        className="w-full max-w-md rounded-2xl p-7 border space-y-5"
        style={{
          background: 'rgba(8,22,50,0.99)',
          borderColor: 'rgba(0,212,255,0.2)',
        }}
      >
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-white">
            {product ? 'Editar Producto' : 'Nuevo Producto'}
          </h3>
          <button onClick={onClose} className="p-1 rounded-lg" style={{ color: 'rgba(255,255,255,0.4)' }}>
            <X className="w-5 h-5" />
          </button>
        </div>

        {[
          { label: 'Nombre', key: 'name', type: 'text', placeholder: 'Ej: Filete de Res' },
          { label: 'Precio ($)', key: 'price', type: 'number', placeholder: '0.00' },
          { label: 'Stock', key: 'stock', type: 'number', placeholder: '0' },
        ].map((field) => (
          <div key={field.key} className="space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider" style={{ color: 'rgba(0,212,255,0.5)' }}>
              {field.label}
            </label>
            <input
              type={field.type}
              value={(form as any)[field.key]}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  [field.key]: field.type === 'number' ? parseFloat(e.target.value) || 0 : e.target.value,
                }))
              }
              placeholder={field.placeholder}
              className="w-full px-4 py-3 rounded-xl outline-none text-sm text-white"
              style={{
                background: 'rgba(0,212,255,0.05)',
                border: '1px solid rgba(0,212,255,0.15)',
              }}
              onFocus={(e) => { e.currentTarget.style.border = '1px solid rgba(0,212,255,0.4)'; }}
              onBlur={(e) => { e.currentTarget.style.border = '1px solid rgba(0,212,255,0.15)'; }}
            />
          </div>
        ))}

        <div className="space-y-1">
          <label className="text-xs font-bold uppercase tracking-wider" style={{ color: 'rgba(0,212,255,0.5)' }}>
            Categoría
          </label>
          <select
            value={form.category}
            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            className="w-full px-4 py-3 rounded-xl outline-none text-sm text-white"
            style={{
              background: 'rgba(0,212,255,0.05)',
              border: '1px solid rgba(0,212,255,0.15)',
            }}
          >
            {['Carnes', 'Lácteos', 'Verduras', 'Menú del Día'].map((cat) => (
              <option key={cat} value={cat} style={{ background: '#0a1628' }}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl font-bold text-sm border transition-all hover:scale-[1.02]"
            style={{ borderColor: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.5)' }}
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-3 rounded-xl font-bold text-sm text-white flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
            style={{
              background: 'linear-gradient(135deg, #0ea5e9, #10b981)',
              boxShadow: '0 0 20px rgba(0,212,255,0.25)',
            }}
          >
            <Save className="w-4 h-4" />
            Guardar
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

/* ===== ADMIN DASHBOARD ===== */
const AdminDashboard = ({ onLogout }: { onLogout: () => void }) => {
  const [products, setProducts] = useState<ProductItem[]>(INITIAL_PRODUCTS);
  const [editingProduct, setEditingProduct] = useState<ProductItem | null | undefined>(undefined);
  // undefined = closed, null = new, ProductItem = editing

  const handleSave = (p: ProductItem) => {
    setProducts((prev) => {
      const exists = prev.find((x) => x.id === p.id);
      if (exists) return prev.map((x) => (x.id === p.id ? p : x));
      return [...prev, p];
    });
    setEditingProduct(undefined);
    toast.success(editingProduct ? 'Producto actualizado' : 'Producto creado');
  };

  const handleDelete = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    toast.error('Producto eliminado');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              boxShadow: '0 0 20px rgba(99,102,241,0.3)',
            }}
          >
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Panel de Administración</h1>
            <p className="text-xs" style={{ color: 'rgba(139,92,246,0.6)' }}>
              Gestión de productos e inventario
            </p>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm border transition-all hover:scale-[1.02]"
          style={{
            borderColor: 'rgba(239,68,68,0.3)',
            color: '#f87171',
            background: 'rgba(239,68,68,0.08)',
          }}
        >
          <Lock className="w-4 h-4" />
          Cerrar Sesión
        </button>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="rounded-2xl p-5 border"
            style={{
              background: 'rgba(8,22,50,0.9)',
              borderColor: `${stat.color}25`,
            }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
              style={{
                background: `${stat.color}15`,
                border: `1px solid ${stat.color}30`,
              }}
            >
              <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
            </div>
            <p
              className="text-2xl font-black"
              style={{ color: stat.color }}
            >
              {stat.value}
            </p>
            <p className="text-xs mt-1 text-white font-medium">{stat.label}</p>
            <p className="text-xs mt-0.5" style={{ color: 'rgba(148,163,184,0.5)' }}>
              {stat.change}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Product management */}
      <div
        className="rounded-2xl border overflow-hidden"
        style={{
          background: 'rgba(8,22,50,0.9)',
          borderColor: 'rgba(0,212,255,0.15)',
        }}
      >
        {/* Table header */}
        <div
          className="flex items-center justify-between px-6 py-4 border-b"
          style={{ borderColor: 'rgba(0,212,255,0.1)' }}
        >
          <div className="flex items-center gap-2">
            <Package className="w-5 h-5" style={{ color: '#00d4ff' }} />
            <span className="font-bold text-white">Gestión de Productos</span>
            <span
              className="px-2 py-0.5 rounded-full text-xs font-bold"
              style={{ background: 'rgba(0,212,255,0.1)', color: '#00d4ff' }}
            >
              {products.length}
            </span>
          </div>
          <button
            onClick={() => setEditingProduct(null)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-white transition-all hover:scale-[1.02]"
            style={{
              background: 'linear-gradient(135deg, #0ea5e9, #10b981)',
              boxShadow: '0 0 15px rgba(0,212,255,0.25)',
            }}
          >
            <Plus className="w-4 h-4" />
            Añadir Producto
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(0,212,255,0.08)' }}>
                {['Nombre', 'Categoría', 'Precio', 'Stock', 'Acciones'].map((col) => (
                  <th
                    key={col}
                    className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider"
                    style={{ color: 'rgba(0,212,255,0.4)' }}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {products.map((p, i) => (
                  <motion.tr
                    key={p.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: i * 0.05 }}
                    className="group transition-colors"
                    style={{ borderBottom: '1px solid rgba(0,212,255,0.05)' }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(0,212,255,0.03)')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                  >
                    <td className="px-6 py-4 font-medium text-white">{p.name}</td>
                    <td className="px-6 py-4">
                      <span
                        className="px-2.5 py-1 rounded-full text-xs font-bold"
                        style={{
                          background: `${categoryColors[p.category] ?? '#00d4ff'}15`,
                          color: categoryColors[p.category] ?? '#00d4ff',
                          border: `1px solid ${categoryColors[p.category] ?? '#00d4ff'}30`,
                        }}
                      >
                        {p.category}
                      </span>
                    </td>
                    <td
                      className="px-6 py-4 font-bold"
                      style={{
                        background: 'transparent',
                        color: '#00d4ff',
                      }}
                    >
                      ${p.price.toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className="font-mono font-bold"
                        style={{ color: p.stock > 50 ? '#34d399' : p.stock > 20 ? '#fbbf24' : '#f87171' }}
                      >
                        {p.stock}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => setEditingProduct(p)}
                          className="p-2 rounded-lg border transition-all hover:scale-110"
                          style={{
                            background: 'rgba(0,212,255,0.08)',
                            borderColor: 'rgba(0,212,255,0.2)',
                            color: '#00d4ff',
                          }}
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(p.id)}
                          className="p-2 rounded-lg border transition-all hover:scale-110"
                          style={{
                            background: 'rgba(239,68,68,0.08)',
                            borderColor: 'rgba(239,68,68,0.2)',
                            color: '#f87171',
                          }}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      {/* Product Form Modal */}
      <AnimatePresence>
        {editingProduct !== undefined && (
          <ProductForm
            product={editingProduct}
            onSave={handleSave}
            onClose={() => setEditingProduct(undefined)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

/* ===== MAIN ADMIN PAGE ===== */
export const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <AnimatePresence mode="wait">
      {!isAuthenticated ? (
        <motion.div key="login" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <AdminLogin onLogin={() => setIsAuthenticated(true)} />
        </motion.div>
      ) : (
        <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <AdminDashboard onLogout={() => setIsAuthenticated(false)} />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
