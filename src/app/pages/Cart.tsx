import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  Receipt,
  CreditCard,
  ChevronRight,
  CheckCircle2,
  Sparkles,
  FileText,
  ArrowRight,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { toast } from 'sonner';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const PAYMENT_OPTIONS = [
  { id: 'card', label: 'Tarjeta •••• 4242', icon: CreditCard },
  { id: 'nequi', label: 'Nequi', icon: CreditCard },
  { id: 'pse', label: 'PSE', icon: CreditCard },
];

export const Cart = () => {
  const { cart, removeFromCart, addToCart, clearCart, total } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [invoiceNumber] = useState(`INV-2026-${String(Math.floor(Math.random() * 9000) + 1000)}`);
  const [selectedPayment, setSelectedPayment] = useState('card');
  const navigate = useNavigate();

  const iva = total * 0.19;
  const grandTotal = total + iva;

  const handleCheckout = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      clearCart();
      toast.success('¡Compra realizada con éxito!', {
        description: 'Tu factura ha sido generada y enviada a tu correo.',
      });
    }, 2500);
  };

  /* ===== SUCCESS SCREEN ===== */
  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-lg mx-auto text-center py-16 space-y-8"
      >
        {/* Success icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
          className="w-28 h-28 rounded-full flex items-center justify-center mx-auto relative"
          style={{
            background: 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(0,212,255,0.1))',
            border: '1px solid rgba(16,185,129,0.4)',
            boxShadow: '0 0 50px rgba(16,185,129,0.3)',
          }}
        >
          <CheckCircle2 className="w-14 h-14" style={{ color: '#34d399' }} />
          <Sparkles
            className="absolute -top-2 -right-2 w-6 h-6"
            style={{ color: '#00ff88' }}
          />
        </motion.div>

        <div className="space-y-3">
          <h1 className="text-4xl font-black text-white">¡Factura Generada!</h1>
          <p className="text-sm" style={{ color: 'rgba(148,163,184,0.7)' }}>
            Tu pedido ha sido procesado correctamente.
          </p>
        </div>

        {/* Invoice card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-2xl p-6 text-left space-y-4 border"
          style={{
            background: 'rgba(8,22,50,0.9)',
            borderColor: 'rgba(0,212,255,0.2)',
          }}
        >
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-5 h-5" style={{ color: '#00d4ff' }} />
            <span className="font-bold text-white">Detalle de Factura</span>
          </div>
          {[
            { label: 'Número de Factura', value: `#${invoiceNumber}`, mono: true },
            { label: 'Fecha', value: '16 Abril, 2026' },
            { label: 'Método de Pago', value: 'Tarjeta •••• 4242' },
            { label: 'Estado', value: '✓ Pagado', green: true },
          ].map((row) => (
            <div
              key={row.label}
              className="flex justify-between items-center py-2 border-b text-sm"
              style={{ borderColor: 'rgba(0,212,255,0.08)' }}
            >
              <span style={{ color: 'rgba(148,163,184,0.6)' }}>{row.label}</span>
              <span
                className={row.mono ? 'font-mono' : 'font-bold'}
                style={{ color: row.green ? '#34d399' : 'white' }}
              >
                {row.value}
              </span>
            </div>
          ))}
        </motion.div>

        <div className="flex gap-3 justify-center">
          <Link
            to="/mercolanta"
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white text-sm transition-all hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #0ea5e9, #10b981)',
              boxShadow: '0 0 20px rgba(0,212,255,0.3)',
            }}
          >
            Seguir Comprando <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </motion.div>
    );
  }

  /* ===== EMPTY CART ===== */
  if (cart.length === 0) {
    return (
      <div className="text-center py-32 space-y-7">
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center mx-auto"
          style={{
            background: 'rgba(0,212,255,0.06)',
            border: '1px solid rgba(0,212,255,0.15)',
          }}
        >
          <ShoppingCart className="w-12 h-12" style={{ color: 'rgba(0,212,255,0.3)' }} />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-black text-white">Carrito vacío</h2>
          <p className="text-sm" style={{ color: 'rgba(148,163,184,0.5)' }}>
            Aún no has añadido productos a tu compra.
          </p>
        </div>
        <Link
          to="/mercolanta"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold text-white transition-all hover:scale-105"
          style={{
            background: 'linear-gradient(135deg, #0ea5e9, #10b981)',
            boxShadow: '0 0 25px rgba(0,212,255,0.25)',
          }}
        >
          Explorar Productos <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    );
  }

  /* ===== CART ===== */
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, #059669, #10b981)',
            boxShadow: '0 0 20px rgba(5,150,105,0.3)',
          }}
        >
          <ShoppingCart className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Carrito de Compra</h1>
          <p className="text-xs" style={{ color: 'rgba(16,185,129,0.6)' }}>
            {cart.length} productos · Total sin IVA: ${total.toFixed(2)}
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items list */}
        <div className="lg:col-span-2 space-y-3">
          <AnimatePresence mode="popLayout">
            {cart.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30, scale: 0.9 }}
                className="flex items-center gap-4 p-4 rounded-2xl border group transition-all"
                style={{
                  background: 'rgba(8,22,50,0.9)',
                  borderColor: 'rgba(0,212,255,0.12)',
                }}
                whileHover={{
                  borderColor: 'rgba(0,212,255,0.3)',
                  boxShadow: '0 0 20px rgba(0,212,255,0.08)',
                }}
              >
                {/* Image */}
                <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-[#0a1628]">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-white text-sm truncate">{item.name}</h3>
                  <p className="text-xs mt-0.5" style={{ color: 'rgba(148,163,184,0.5)' }}>
                    {item.category}
                  </p>
                  {/* Qty controls */}
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="w-7 h-7 rounded-lg flex items-center justify-center border transition-all hover:scale-110"
                      style={{
                        background: 'rgba(239,68,68,0.1)',
                        borderColor: 'rgba(239,68,68,0.25)',
                        color: '#f87171',
                      }}
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span
                      className="w-8 text-center font-bold text-sm"
                      style={{ color: '#00d4ff' }}
                    >
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => addToCart(item)}
                      className="w-7 h-7 rounded-lg flex items-center justify-center border transition-all hover:scale-110"
                      style={{
                        background: 'rgba(16,185,129,0.1)',
                        borderColor: 'rgba(16,185,129,0.25)',
                        color: '#34d399',
                      }}
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Price + delete */}
                <div className="text-right space-y-2">
                  <p
                    className="font-black text-base"
                    style={{
                      background: 'linear-gradient(135deg, #00d4ff, #00ff88)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:scale-110"
                    style={{
                      background: 'rgba(239,68,68,0.1)',
                      color: '#f87171',
                    }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Invoice Summary */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl p-6 border sticky top-24 space-y-6"
            style={{
              background: 'rgba(8,22,50,0.95)',
              borderColor: 'rgba(0,212,255,0.2)',
              boxShadow: '0 0 40px rgba(0,212,255,0.08)',
            }}
          >
            {/* Header */}
            <div className="flex items-center gap-2">
              <Receipt className="w-5 h-5" style={{ color: '#00d4ff' }} />
              <span className="font-bold text-white">Resumen de Factura</span>
            </div>

            {/* Line items */}
            <div className="space-y-3">
              {[
                { label: 'Subtotal', value: `$${total.toFixed(2)}` },
                { label: 'IVA (19%)', value: `$${iva.toFixed(2)}` },
                { label: 'Envío', value: 'GRATIS', green: true },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex justify-between text-sm"
                >
                  <span style={{ color: 'rgba(148,163,184,0.6)' }}>{row.label}</span>
                  <span
                    style={{ color: row.green ? '#34d399' : 'rgba(255,255,255,0.8)' }}
                    className="font-medium"
                  >
                    {row.value}
                  </span>
                </div>
              ))}

              <div
                className="pt-4 border-t flex justify-between items-center"
                style={{ borderColor: 'rgba(0,212,255,0.1)' }}
              >
                <span className="font-bold text-white">Total</span>
                <span
                  className="text-2xl font-black"
                  style={{
                    background: 'linear-gradient(135deg, #00d4ff, #00ff88)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  ${grandTotal.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Payment method */}
            <div className="space-y-2">
              <p
                className="text-xs font-bold uppercase tracking-wider"
                style={{ color: 'rgba(0,212,255,0.5)' }}
              >
                Método de Pago
              </p>
              <div className="space-y-2">
                {PAYMENT_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setSelectedPayment(option.id)}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-sm text-left transition-all"
                    style={
                      selectedPayment === option.id
                        ? {
                            background: 'rgba(0,212,255,0.1)',
                            borderColor: 'rgba(0,212,255,0.4)',
                            color: '#00d4ff',
                          }
                        : {
                            background: 'rgba(0,0,0,0.2)',
                            borderColor: 'rgba(255,255,255,0.06)',
                            color: 'rgba(255,255,255,0.5)',
                          }
                    }
                  >
                    <option.icon className="w-4 h-4 shrink-0" />
                    {option.label}
                    {selectedPayment === option.id && (
                      <div
                        className="ml-auto w-2 h-2 rounded-full"
                        style={{ background: '#00d4ff' }}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* CTA */}
            <button
              disabled={isProcessing}
              onClick={handleCheckout}
              className="w-full py-4 rounded-xl font-bold text-white flex items-center justify-center gap-3 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
              style={{
                background: isProcessing
                  ? 'rgba(14,165,233,0.4)'
                  : 'linear-gradient(135deg, #0ea5e9, #10b981)',
                boxShadow: isProcessing ? 'none' : '0 0 30px rgba(0,212,255,0.3)',
              }}
            >
              {isProcessing ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Procesando...
                </>
              ) : (
                <>
                  <Receipt className="w-5 h-5" />
                  Pagar y Generar Factura
                  <ChevronRight className="w-5 h-5" />
                </>
              )}
            </button>

            <p className="text-center text-xs" style={{ color: 'rgba(148,163,184,0.35)' }}>
              🔒 Transacción segura con cifrado SSL
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
