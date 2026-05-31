import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import {
  UtensilsCrossed,
  Package,
  ShoppingCart,
  ShieldCheck,
  Zap,
  ChevronRight,
  Sparkles,
  CreditCard,
  IdCard,
  Scan,
  CheckCircle2,
  User,
  ArrowRight,
  RefreshCw,
  AlertCircle,
} from 'lucide-react';

/* ─── Categories (after identity) ─── */
const categories = [
  {
    id: 2,
    icon: UtensilsCrossed,
    label: 'Menú del Día',
    subtitle: 'Platos frescos · Métodos de pago',
    path: '/menu',
    gradient: 'linear-gradient(135deg, #10b981, #34d399)',
    glow: 'rgba(16,185,129,0.45)',
    delay: 0,
  },
  {
    id: 3,
    icon: Package,
    label: 'MerColanta',
    subtitle: 'Carnes · Lácteos · Verduras',
    path: '/mercolanta',
    gradient: 'linear-gradient(135deg, #06b6d4, #0ea5e9)',
    glow: 'rgba(6,182,212,0.45)',
    delay: 0.1,
  },
  {
    id: 4,
    icon: ShoppingCart,
    label: 'Carrito de Compra',
    subtitle: 'Total a pagar · Genera tu factura',
    path: '/cart',
    gradient: 'linear-gradient(135deg, #059669, #10b981)',
    glow: 'rgba(5,150,105,0.45)',
    delay: 0.2,
  },
  {
    id: 5,
    icon: ShieldCheck,
    label: 'Administración',
    subtitle: 'Solo personal autorizado',
    path: '/admin',
    gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    glow: 'rgba(99,102,241,0.45)',
    delay: 0.3,
  },
];

/* ─── Floating particle ─── */
const Particle = ({ index }: { index: number }) => {
  const angle = (index / 12) * 360;
  const r = 80 + (index % 3) * 20;
  const size = 2 + (index % 3);
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        width: size, height: size,
        background: index % 2 === 0 ? '#00d4ff' : '#00ff88',
        top: '50%', left: '50%',
        x: Math.cos((angle * Math.PI) / 180) * r,
        y: Math.sin((angle * Math.PI) / 180) * r,
      }}
      animate={{ opacity: [0.2, 1, 0.2], scale: [0.5, 1.5, 0.5] }}
      transition={{ duration: 2 + (index % 3), repeat: Infinity, delay: index * 0.18 }}
    />
  );
};

/* ─── Background (shared) ─── */
const Background = () => (
  <>
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage: `linear-gradient(rgba(0,212,255,0.04) 1px,transparent 1px),
                          linear-gradient(90deg,rgba(0,212,255,0.04) 1px,transparent 1px)`,
        backgroundSize: '50px 50px',
      }}
    />
    <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
      style={{ background: 'radial-gradient(circle,rgba(0,212,255,0.07) 0%,transparent 70%)', filter: 'blur(50px)' }} />
    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none"
      style={{ background: 'radial-gradient(circle,rgba(0,255,136,0.07) 0%,transparent 70%)', filter: 'blur(50px)' }} />
  </>
);

/* ══════════════════════════════════════════
   STEP 1 – WELCOME ORB
══════════════════════════════════════════ */
const WelcomeStep = ({ onEnter }: { onEnter: () => void }) => {
  const [hint, setHint] = useState(false);
  const [bursting, setBursting] = useState(false);

  useEffect(() => { const t = setTimeout(() => setHint(true), 1800); return () => clearTimeout(t); }, []);

  const handleClick = () => {
    if (bursting) return;
    setBursting(true);
    setTimeout(onEnter, 650);
  };

  return (
    <motion.div
      key="welcome"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.6 }}
      transition={{ duration: 0.5 }}
      className="relative z-10 flex flex-col items-center gap-10 text-center px-4"
    >
      {/* Brand */}
      <motion.div initial={{ opacity: 0, y: -40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <div className="flex items-center justify-center gap-2 mb-2">
          <Sparkles className="w-4 h-4" style={{ color: '#00ff88' }} />
          <span className="text-xs tracking-[0.4em] uppercase" style={{ color: 'rgba(0,212,255,0.55)' }}>
            Sistema de Facturación
          </span>
          <Sparkles className="w-4 h-4" style={{ color: '#00ff88' }} />
        </div>
        <h1
          className="text-6xl md:text-8xl font-black tracking-wider"
          style={{
            background: 'linear-gradient(135deg,#00d4ff 0%,#00ff88 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            filter: 'drop-shadow(0 0 30px rgba(0,212,255,0.4))',
          }}
        >
          BILLFLOW
        </h1>
      </motion.div>

      {/* Orb */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: bursting ? 10 : 1, opacity: bursting ? 0 : 1 }}
        transition={{ duration: 0.6, ease: 'easeIn' }}
        className="relative flex items-center justify-center cursor-pointer"
        onClick={handleClick}
      >
        {Array.from({ length: 12 }).map((_, i) => <Particle key={i} index={i} />)}
        <motion.div className="absolute rounded-full border"
          style={{ width: 240, height: 240, borderColor: 'rgba(0,212,255,0.15)' }}
          animate={{ scale: [1, 1.14, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }} />
        <motion.div className="absolute rounded-full border"
          style={{ width: 200, height: 200, borderColor: 'rgba(0,255,136,0.2)' }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }} />
        <motion.div className="absolute rounded-full border"
          style={{ width: 164, height: 164, borderColor: 'rgba(0,212,255,0.3)' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }} />
        <div className="absolute rounded-full"
          style={{ width: 160, height: 160, background: 'radial-gradient(circle,rgba(0,212,255,0.3) 0%,transparent 70%)', filter: 'blur(18px)' }} />
        <motion.div
          whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.95 }}
          className="relative w-36 h-36 rounded-full flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg,#0ea5e9 0%,#10b981 100%)',
            boxShadow: '0 0 40px rgba(0,212,255,0.5),0 0 80px rgba(0,255,136,0.2),inset 0 1px 0 rgba(255,255,255,0.2)',
          }}
        >
          <div className="absolute top-4 left-6 w-10 h-5 rounded-full opacity-25" style={{ background: 'white', filter: 'blur(5px)' }} />
          <Zap className="w-14 h-14 text-white drop-shadow-lg" fill="white" fillOpacity={0.9} />
        </motion.div>
      </motion.div>

      {/* Hint */}
      <AnimatePresence>
        {hint && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
            <p className="text-white text-xl" style={{ textShadow: '0 0 20px rgba(0,212,255,0.5)' }}>
              Bienvenidos
            </p>
            <motion.p
              className="text-sm tracking-widest uppercase"
              style={{ color: 'rgba(0,212,255,0.5)' }}
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ✦ Toca el ícono para ingresar ✦
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dots */}
      <div className="flex gap-3">
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.div key={i} className="rounded-full"
            style={{ width: i === 2 ? 10 : 6, height: i === 2 ? 10 : 6, background: i === 2 ? '#00d4ff' : 'rgba(0,212,255,0.3)' }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </div>
    </motion.div>
  );
};

/* ══════════════════════════════════════════
   STEP 2 – IDENTITY VERIFICATION
══════════════════════════════════════════ */
type DocType = 'carne' | 'cedula' | null;
type ScanPhase = 'select' | 'scanning' | 'success';

const IdentityStep = ({
  onVerified,
  onBack,
}: {
  onVerified: (name: string) => void;
  onBack: () => void;
}) => {
  const [docType, setDocType] = useState<DocType>(null);
  const [phase, setPhase] = useState<ScanPhase>('select');
  const [idInput, setIdInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [scanProgress, setScanProgress] = useState(0);
  const [error, setError] = useState('');
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startScan = () => {
    if (!idInput.trim() || idInput.trim().length < 5) {
      setError('Ingresa un número válido (mín. 5 dígitos)');
      return;
    }
    if (!nameInput.trim()) {
      setError('Ingresa tu nombre completo');
      return;
    }
    setError('');
    setPhase('scanning');
    setScanProgress(0);
    intervalRef.current = setInterval(() => {
      setScanProgress((p) => {
        if (p >= 100) {
          clearInterval(intervalRef.current!);
          setTimeout(() => {
            setPhase('success');
            setTimeout(() => onVerified(nameInput.trim()), 1400);
          }, 200);
          return 100;
        }
        return p + 2.5;
      });
    }, 60);
  };

  const reset = () => {
    clearInterval(intervalRef.current!);
    setDocType(null);
    setPhase('select');
    setScanProgress(0);
    setIdInput('');
    setNameInput('');
    setError('');
  };

  return (
    <motion.div
      key="identity"
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -60 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="relative z-10 w-full max-w-lg px-5"
    >
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Sparkles className="w-4 h-4" style={{ color: '#00ff88' }} />
          <span className="text-xs tracking-[0.35em] uppercase" style={{ color: 'rgba(0,212,255,0.5)' }}>
            Paso 1 de 2 — Identificación
          </span>
          <Sparkles className="w-4 h-4" style={{ color: '#00ff88' }} />
        </div>
        <h2
          className="text-3xl font-black tracking-wide"
          style={{
            background: 'linear-gradient(135deg,#00d4ff,#00ff88)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}
        >
          Verificación de Identidad
        </h2>
        <p className="mt-2 text-sm" style={{ color: 'rgba(148,163,184,0.6)' }}>
          Registra tu documento para acceder al sistema
        </p>
      </div>

      <AnimatePresence mode="wait">

        {/* ── SELECT DOC TYPE ── */}
        {phase === 'select' && (
          <motion.div key="select" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>

            {/* Doc type cards */}
            {!docType && (
              <div className="grid grid-cols-2 gap-4 mb-6">
                {[
                  { key: 'carne', label: 'Carné', sub: 'Tarjeta de membresía o estudiantil', icon: CreditCard, color: '#00d4ff', glow: 'rgba(0,212,255,0.3)' },
                  { key: 'cedula', label: 'Cédula', sub: 'Documento de identidad nacional', icon: IdCard, color: '#00ff88', glow: 'rgba(0,255,136,0.3)' },
                ].map((opt, i) => (
                  <motion.button
                    key={opt.key}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.12, type: 'spring', stiffness: 160 }}
                    onClick={() => setDocType(opt.key as DocType)}
                    className="relative overflow-hidden rounded-2xl p-6 border text-left group transition-all"
                    style={{ background: 'rgba(8,22,50,0.9)', borderColor: 'rgba(0,212,255,0.15)', boxShadow: '0 0 0px rgba(0,0,0,0)' }}
                    whileHover={{
                      scale: 1.04,
                      borderColor: opt.color,
                      boxShadow: `0 0 30px ${opt.glow}`,
                    }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none"
                      style={{ background: `radial-gradient(ellipse at top left,${opt.glow.replace('0.3','0.08')} 0%,transparent 70%)` }} />
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                      style={{ background: `${opt.color}18`, border: `1px solid ${opt.color}40` }}>
                      <opt.icon className="w-6 h-6" style={{ color: opt.color }} />
                    </div>
                    <p className="font-bold text-white mb-1">{opt.label}</p>
                    <p className="text-xs" style={{ color: 'rgba(148,163,184,0.55)' }}>{opt.sub}</p>
                    <div className="mt-4 flex items-center gap-1 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ color: opt.color }}>
                      SELECCIONAR <ChevronRight className="w-3 h-3" />
                    </div>
                  </motion.button>
                ))}
              </div>
            )}

            {/* Form after doc type selected */}
            {docType && (
              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl p-7 border space-y-5"
                style={{ background: 'rgba(8,22,50,0.95)', borderColor: docType === 'carne' ? 'rgba(0,212,255,0.25)' : 'rgba(0,255,136,0.25)' }}
              >
                {/* Selected badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {docType === 'carne'
                      ? <CreditCard className="w-5 h-5" style={{ color: '#00d4ff' }} />
                      : <IdCard className="w-5 h-5" style={{ color: '#00ff88' }} />}
                    <span className="font-bold text-white">
                      {docType === 'carne' ? 'Carné' : 'Cédula'}
                    </span>
                  </div>
                  <button onClick={reset} className="text-xs flex items-center gap-1 transition-colors"
                    style={{ color: 'rgba(148,163,184,0.5)' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#00d4ff')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(148,163,184,0.5)')}>
                    <RefreshCw className="w-3 h-3" /> Cambiar
                  </button>
                </div>

                {/* Name input */}
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider" style={{ color: 'rgba(0,212,255,0.55)' }}>
                    Nombre Completo
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'rgba(0,212,255,0.4)' }} />
                    <input
                      type="text"
                      value={nameInput}
                      onChange={e => { setNameInput(e.target.value); setError(''); }}
                      placeholder="Juan Pérez"
                      className="w-full pl-10 pr-4 py-3 rounded-xl outline-none text-sm text-white placeholder:text-slate-600"
                      style={{ background: 'rgba(0,212,255,0.05)', border: '1px solid rgba(0,212,255,0.15)' }}
                      onFocus={e => { e.currentTarget.style.border = '1px solid rgba(0,212,255,0.45)'; e.currentTarget.style.boxShadow = '0 0 16px rgba(0,212,255,0.1)'; }}
                      onBlur={e => { e.currentTarget.style.border = '1px solid rgba(0,212,255,0.15)'; e.currentTarget.style.boxShadow = 'none'; }}
                    />
                  </div>
                </div>

                {/* Number input */}
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider" style={{ color: 'rgba(0,212,255,0.55)' }}>
                    Número de {docType === 'carne' ? 'Carné' : 'Cédula'}
                  </label>
                  <div className="relative">
                    <Scan className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'rgba(0,212,255,0.4)' }} />
                    <input
                      type="text"
                      value={idInput}
                      onChange={e => { setIdInput(e.target.value.replace(/\D/g, '')); setError(''); }}
                      placeholder={docType === 'carne' ? 'Ej: 20251234' : 'Ej: 1000123456'}
                      maxLength={12}
                      className="w-full pl-10 pr-4 py-3 rounded-xl outline-none text-sm font-mono text-white placeholder:text-slate-600"
                      style={{ background: 'rgba(0,212,255,0.05)', border: '1px solid rgba(0,212,255,0.15)' }}
                      onFocus={e => { e.currentTarget.style.border = '1px solid rgba(0,212,255,0.45)'; e.currentTarget.style.boxShadow = '0 0 16px rgba(0,212,255,0.1)'; }}
                      onBlur={e => { e.currentTarget.style.border = '1px solid rgba(0,212,255,0.15)'; e.currentTarget.style.boxShadow = 'none'; }}
                      onKeyDown={e => e.key === 'Enter' && startScan()}
                    />
                  </div>
                </div>

                {/* Document visual */}
                <div
                  className="relative h-28 rounded-xl flex items-center justify-center overflow-hidden border"
                  style={{ background: 'rgba(0,0,0,0.3)', borderColor: 'rgba(0,212,255,0.12)', borderStyle: 'dashed' }}
                >
                  {/* Corner marks */}
                  {[
                    'top-2 left-2 border-t border-l',
                    'top-2 right-2 border-t border-r',
                    'bottom-2 left-2 border-b border-l',
                    'bottom-2 right-2 border-b border-r',
                  ].map((cls, i) => (
                    <div key={i} className={`absolute w-5 h-5 ${cls}`} style={{ borderColor: '#00d4ff' }} />
                  ))}
                  <div className="text-center space-y-1">
                    {docType === 'carne' ? (
                      <CreditCard className="w-10 h-10 mx-auto" style={{ color: 'rgba(0,212,255,0.25)' }} />
                    ) : (
                      <IdCard className="w-10 h-10 mx-auto" style={{ color: 'rgba(0,212,255,0.25)' }} />
                    )}
                    <p className="text-xs" style={{ color: 'rgba(148,163,184,0.4)' }}>
                      Vista previa del documento
                    </p>
                  </div>
                  {/* Idle scan line */}
                  <motion.div
                    className="absolute left-0 right-0 h-px"
                    style={{ background: 'linear-gradient(90deg,transparent,rgba(0,212,255,0.4),transparent)' }}
                    animate={{ top: ['15%', '85%', '15%'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </div>

                {error && (
                  <div className="flex items-center gap-2 text-xs p-2.5 rounded-lg"
                    style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#f87171' }}>
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    {error}
                  </div>
                )}

                <button
                  onClick={startScan}
                  className="w-full py-3.5 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
                  style={{ background: 'linear-gradient(135deg,#0ea5e9,#10b981)', boxShadow: '0 0 25px rgba(0,212,255,0.25)' }}
                >
                  <Scan className="w-4 h-4" />
                  Verificar Documento
                  <ChevronRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* ── SCANNING ANIMATION ── */}
        {phase === 'scanning' && (
          <motion.div key="scanning" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="rounded-2xl p-8 border space-y-6 text-center"
            style={{ background: 'rgba(8,22,50,0.95)', borderColor: 'rgba(0,212,255,0.3)' }}>

            {/* Scanner frame */}
            <div className="relative w-64 h-40 mx-auto rounded-xl overflow-hidden border-2"
              style={{ borderColor: '#00d4ff', boxShadow: '0 0 30px rgba(0,212,255,0.3)' }}>
              {/* BG */}
              <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg,rgba(0,212,255,0.05),rgba(0,255,136,0.05))' }} />

              {/* Card silhouette */}
              <div className="absolute inset-4 rounded-lg flex flex-col justify-between p-3"
                style={{ background: 'rgba(0,212,255,0.06)', border: '1px solid rgba(0,212,255,0.2)' }}>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full" style={{ background: 'rgba(0,212,255,0.2)' }} />
                  <div className="flex-1 space-y-1">
                    <div className="h-2 rounded-full w-3/4" style={{ background: 'rgba(0,212,255,0.2)' }} />
                    <div className="h-1.5 rounded-full w-1/2" style={{ background: 'rgba(0,212,255,0.12)' }} />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="h-1.5 rounded-full" style={{ background: 'rgba(0,212,255,0.15)' }} />
                  <div className="h-1.5 rounded-full w-5/6" style={{ background: 'rgba(0,212,255,0.1)' }} />
                </div>
              </div>

              {/* Moving scan beam */}
              <motion.div
                className="absolute left-0 right-0 h-1"
                style={{
                  background: 'linear-gradient(90deg,transparent,#00d4ff,#00ff88,#00d4ff,transparent)',
                  boxShadow: '0 0 12px #00d4ff, 0 0 24px rgba(0,212,255,0.4)',
                }}
                animate={{ top: ['5%', '92%', '5%'] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* Corner markers animated */}
              {['top-1.5 left-1.5 border-t-2 border-l-2', 'top-1.5 right-1.5 border-t-2 border-r-2',
                'bottom-1.5 left-1.5 border-b-2 border-l-2', 'bottom-1.5 right-1.5 border-b-2 border-r-2'].map((cls, i) => (
                <motion.div key={i} className={`absolute w-5 h-5 ${cls}`}
                  style={{ borderColor: '#00ff88' }}
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                />
              ))}
            </div>

            <div className="space-y-1">
              <motion.p className="font-bold text-white" animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 1, repeat: Infinity }}>
                Escaneando documento…
              </motion.p>
              <p className="text-xs" style={{ color: 'rgba(0,212,255,0.5)' }}>
                {docType === 'carne' ? 'Verificando carné' : 'Verificando cédula'} · {idInput}
              </p>
            </div>

            {/* Progress bar */}
            <div className="space-y-2">
              <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(0,212,255,0.1)' }}>
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    width: `${scanProgress}%`,
                    background: 'linear-gradient(90deg,#0ea5e9,#00ff88)',
                    boxShadow: '0 0 12px rgba(0,212,255,0.6)',
                  }}
                  transition={{ duration: 0.1 }}
                />
              </div>
              <p className="text-xs font-mono text-right" style={{ color: 'rgba(0,212,255,0.5)' }}>
                {Math.round(scanProgress)}%
              </p>
            </div>
          </motion.div>
        )}

        {/* ── SUCCESS ── */}
        {phase === 'success' && (
          <motion.div key="success" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }} transition={{ type: 'spring', stiffness: 180 }}
            className="rounded-2xl p-10 border text-center space-y-5"
            style={{ background: 'rgba(8,22,50,0.95)', borderColor: 'rgba(0,255,136,0.4)', boxShadow: '0 0 50px rgba(0,255,136,0.15)' }}>

            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
              className="w-20 h-20 rounded-full flex items-center justify-center mx-auto relative"
              style={{ background: 'rgba(0,255,136,0.12)', border: '1px solid rgba(0,255,136,0.4)', boxShadow: '0 0 40px rgba(0,255,136,0.3)' }}>
              <CheckCircle2 className="w-10 h-10" style={{ color: '#00ff88' }} />
              <Sparkles className="absolute -top-1 -right-1 w-5 h-5" style={{ color: '#00d4ff' }} />
            </motion.div>

            <div>
              <p className="text-xl font-black text-white">¡Verificado!</p>
              <p className="text-sm mt-1" style={{ color: 'rgba(0,255,136,0.8)' }}>
                Bienvenido, <span className="font-bold">{nameInput}</span>
              </p>
              <p className="text-xs mt-1" style={{ color: 'rgba(148,163,184,0.5)' }}>
                {docType === 'carne' ? 'Carné' : 'Cédula'} N° {idInput} · Acceso concedido
              </p>
            </div>

            <motion.p animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1, repeat: Infinity }}
              className="text-xs" style={{ color: 'rgba(0,212,255,0.5)' }}>
              Redirigiendo al sistema…
            </motion.p>
          </motion.div>
        )}

      </AnimatePresence>

      {/* Back button */}
      {phase === 'select' && (
        <motion.button
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          onClick={onBack}
          className="mt-6 mx-auto flex items-center gap-1.5 text-sm transition-colors"
          style={{ color: 'rgba(0,212,255,0.35)' }}
          onMouseEnter={e => (e.currentTarget.style.color = 'rgba(0,212,255,0.8)')}
          onMouseLeave={e => (e.currentTarget.style.color = 'rgba(0,212,255,0.35)')}
        >
          ← Volver al inicio
        </motion.button>
      )}
    </motion.div>
  );
};

/* ══════════════════════════════════════════
   STEP 3 – CATEGORIES
══════════════════════════════════════════ */
const CategoriesStep = ({
  userName,
  onBack,
}: {
  userName: string;
  onBack: () => void;
}) => {
  const navigate = useNavigate();

  return (
    <motion.div
      key="categories"
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -60 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="relative z-10 w-full max-w-4xl px-5 py-8"
    >
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Sparkles className="w-4 h-4" style={{ color: '#00ff88' }} />
          <span className="text-xs tracking-[0.35em] uppercase" style={{ color: 'rgba(0,212,255,0.5)' }}>
            Paso 2 de 2 — Categorías
          </span>
          <Sparkles className="w-4 h-4" style={{ color: '#00ff88' }} />
        </div>
        <h2
          className="text-4xl font-black tracking-wide"
          style={{
            background: 'linear-gradient(135deg,#00d4ff,#00ff88)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            filter: 'drop-shadow(0 0 16px rgba(0,212,255,0.35))',
          }}
        >
          BILLFLOW
        </h2>
        <p className="mt-2 text-sm" style={{ color: 'rgba(148,163,184,0.55)' }}>
          Hola, <span className="font-bold text-white">{userName}</span> · Selecciona una sección
        </p>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl mx-auto">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, scale: 0.3, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: cat.delay, duration: 0.5, type: 'spring', stiffness: 130, damping: 14 }}
            onClick={() => navigate(cat.path)}
            className="cursor-pointer group relative overflow-hidden rounded-2xl p-7 border transition-all duration-300"
            style={{ background: 'rgba(8,22,50,0.88)', borderColor: 'rgba(0,212,255,0.14)', boxShadow: '0 0 0px rgba(0,0,0,0)', backdropFilter: 'blur(10px)' }}
            whileHover={{ scale: 1.04, borderColor: 'rgba(0,212,255,0.5)', boxShadow: `0 0 40px ${cat.glow}`, transition: { duration: 0.2 } }}
            whileTap={{ scale: 0.97 }}
          >
            {/* Hover overlay */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"
              style={{ background: `radial-gradient(ellipse at top left,${cat.glow.replace('0.45','0.07')} 0%,transparent 65%)` }} />

            {/* Top-right sparkle */}
            <Sparkles className="absolute top-4 right-4 w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: '#00ff88' }} />

            {/* Icon */}
            <div className="relative w-14 h-14 rounded-xl mb-5 flex items-center justify-center"
              style={{ background: cat.gradient, boxShadow: `0 8px 24px ${cat.glow}` }}>
              <cat.icon className="w-7 h-7 text-white" />
              <div className="absolute top-1 left-2 w-4 h-2 rounded-full opacity-35" style={{ background: 'white', filter: 'blur(3px)' }} />
            </div>

            <h3 className="text-white font-bold text-lg mb-1 group-hover:text-[#00d4ff] transition-colors">
              {cat.label}
            </h3>
            <p className="text-sm" style={{ color: 'rgba(148,163,184,0.6)' }}>{cat.subtitle}</p>

            <div className="mt-5 flex items-center gap-1 text-xs font-bold tracking-wider opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0"
              style={{ color: '#00d4ff' }}>
              INGRESAR <ChevronRight className="w-3 h-3" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Sign-out hint */}
      <motion.button
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
        onClick={onBack}
        className="mt-8 mx-auto flex items-center gap-1.5 text-sm transition-colors"
        style={{ color: 'rgba(0,212,255,0.35)' }}
        onMouseEnter={e => (e.currentTarget.style.color = 'rgba(0,212,255,0.8)')}
        onMouseLeave={e => (e.currentTarget.style.color = 'rgba(0,212,255,0.35)')}
      >
        ← Cerrar sesión
      </motion.button>
    </motion.div>
  );
};

/* ══════════════════════════════════════════
   MAIN HOME PAGE
══════════════════════════════════════════ */
type Step = 'welcome' | 'identity' | 'categories';

export const Home = () => {
  const [step, setStep] = useState<Step>('welcome');
  const [userName, setUserName] = useState('');

  return (
    <div className="min-h-screen w-full overflow-hidden relative flex items-center justify-center" style={{ background: '#030b1a' }}>
      <Background />

      {/* Step indicator (shown on steps 2 & 3) */}
      <AnimatePresence>
        {step !== 'welcome' && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20"
          >
            {[
              { n: 1, label: 'ID', active: step === 'identity', done: step === 'categories' },
              { n: 2, label: 'Menú', active: step === 'categories', done: false },
            ].map((s, i) => (
              <React.Fragment key={s.n}>
                {i > 0 && (
                  <div className="w-8 h-px" style={{ background: step === 'categories' ? '#00d4ff' : 'rgba(0,212,255,0.2)' }} />
                )}
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border transition-all"
                  style={s.done
                    ? { background: 'rgba(0,255,136,0.15)', borderColor: '#00ff88', color: '#00ff88' }
                    : s.active
                    ? { background: 'rgba(0,212,255,0.15)', borderColor: '#00d4ff', color: '#00d4ff' }
                    : { background: 'transparent', borderColor: 'rgba(0,212,255,0.2)', color: 'rgba(0,212,255,0.3)' }
                  }
                >
                  {s.done ? '✓' : s.n}
                </div>
              </React.Fragment>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {step === 'welcome' && (
          <WelcomeStep key="welcome" onEnter={() => setStep('identity')} />
        )}
        {step === 'identity' && (
          <IdentityStep
            key="identity"
            onVerified={(name) => { setUserName(name); setStep('categories'); }}
            onBack={() => setStep('welcome')}
          />
        )}
        {step === 'categories' && (
          <CategoriesStep
            key="categories"
            userName={userName}
            onBack={() => { setStep('welcome'); setUserName(''); }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};