import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'motion/react';
import { User, Mail, Lock, Phone, UserPlus, Sparkles, CheckCircle2, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';
import { useNavigate } from 'react-router';

const GlowInput = React.forwardRef<
  HTMLInputElement,
  { icon: React.ElementType; error?: string } & React.InputHTMLAttributes<HTMLInputElement>
>(({ icon: Icon, error, ...props }, ref) => (
  <div className="space-y-1">
    <div className="relative group">
      <Icon
        className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors"
        style={{ color: 'rgba(0,212,255,0.5)' }}
      />
      <input
        ref={ref}
        {...props}
        className="w-full pl-10 pr-4 py-3 rounded-xl outline-none transition-all text-sm"
        style={{
          background: 'rgba(0,212,255,0.05)',
          border: `1px solid ${error ? 'rgba(239,68,68,0.5)' : 'rgba(0,212,255,0.15)'}`,
          color: 'white',
        }}
        onFocus={(e) => {
          (e.currentTarget as HTMLElement).style.border = '1px solid rgba(0,212,255,0.5)';
          (e.currentTarget as HTMLElement).style.boxShadow = '0 0 0 3px rgba(0,212,255,0.08), 0 0 20px rgba(0,212,255,0.1)';
        }}
        onBlur={(e) => {
          (e.currentTarget as HTMLElement).style.border = `1px solid ${error ? 'rgba(239,68,68,0.5)' : 'rgba(0,212,255,0.15)'}`;
          (e.currentTarget as HTMLElement).style.boxShadow = 'none';
        }}
      />
    </div>
    {error && <p className="text-xs" style={{ color: '#f87171' }}>{error}</p>}
  </div>
));
GlowInput.displayName = 'GlowInput';

export const Register = () => {
  const { register, handleSubmit, formState: { errors, isSubmitSuccessful } } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data: any) => {
    toast.success('¡Registro exitoso!', {
      description: `Bienvenido, ${data.fullName}. Ya puedes empezar a comprar.`,
    });
    setTimeout(() => navigate('/mercolanta'), 1500);
  };

  const perks = [
    'Compras en un clic',
    'Facturación electrónica automática',
    'Soporte 24/7',
    'Promociones personalizadas',
  ];

  return (
    <div className="max-w-5xl mx-auto">
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex items-center gap-3"
      >
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #0ea5e9, #10b981)', boxShadow: '0 0 20px rgba(0,212,255,0.3)' }}
        >
          <UserPlus className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Registro de Usuario</h1>
          <p className="text-xs" style={{ color: 'rgba(0,212,255,0.5)' }}>
            Paso 1 de 3 — Crea tu cuenta
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col md:flex-row overflow-hidden rounded-2xl border"
        style={{
          background: 'rgba(8, 22, 50, 0.9)',
          borderColor: 'rgba(0,212,255,0.15)',
          backdropFilter: 'blur(10px)',
        }}
      >
        {/* Left: Info panel */}
        <div
          className="md:w-5/12 p-10 flex flex-col justify-between relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(14,165,233,0.2) 0%, rgba(16,185,129,0.1) 100%)',
            borderRight: '1px solid rgba(0,212,255,0.1)',
          }}
        >
          {/* BG decoration */}
          <div
            className="absolute -top-20 -right-20 w-64 h-64 rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(0,212,255,0.1) 0%, transparent 70%)',
              filter: 'blur(30px)',
            }}
          />
          <div
            className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(0,255,136,0.08) 0%, transparent 70%)',
              filter: 'blur(30px)',
            }}
          />

          <div className="relative z-10 space-y-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-4 h-4" style={{ color: '#00ff88' }} />
                <span className="text-xs tracking-wider uppercase" style={{ color: 'rgba(0,212,255,0.6)' }}>
                  Beneficios
                </span>
              </div>
              <h2 className="text-3xl font-bold text-white leading-tight">
                Crea tu cuenta en{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #00d4ff, #00ff88)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  segundos
                </span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: 'rgba(148,163,184,0.8)' }}>
                Accede a promociones exclusivas, historial de facturación y un proceso de compra ultrarrápido.
              </p>
            </div>

            <ul className="space-y-4">
              {perks.map((perk, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: 'rgba(0,255,136,0.15)', border: '1px solid rgba(0,255,136,0.3)' }}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" style={{ color: '#00ff88' }} />
                  </div>
                  <span className="text-sm" style={{ color: 'rgba(255,255,255,0.75)' }}>
                    {perk}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Form */}
        <div className="md:w-7/12 p-10 flex flex-col justify-center">
          <div className="max-w-sm mx-auto w-full space-y-7">
            <div>
              <h3 className="text-xl font-bold text-white">Tus datos</h3>
              <p className="text-sm mt-1" style={{ color: 'rgba(148,163,184,0.6)' }}>
                Introduce tu información para crear la cuenta
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold tracking-wider uppercase" style={{ color: 'rgba(0,212,255,0.6)' }}>
                  Nombre Completo
                </label>
                <GlowInput
                  icon={User}
                  placeholder="Juan Pérez"
                  error={errors.fullName?.message as string}
                  {...register('fullName', { required: 'El nombre es obligatorio' })}
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold tracking-wider uppercase" style={{ color: 'rgba(0,212,255,0.6)' }}>
                  Correo Electrónico
                </label>
                <GlowInput
                  icon={Mail}
                  type="email"
                  placeholder="juan@ejemplo.com"
                  error={errors.email?.message as string}
                  {...register('email', {
                    required: 'El email es obligatorio',
                    pattern: { value: /^\S+@\S+$/i, message: 'Email inválido' },
                  })}
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold tracking-wider uppercase" style={{ color: 'rgba(0,212,255,0.6)' }}>
                  Teléfono
                </label>
                <GlowInput
                  icon={Phone}
                  placeholder="+57 300 000 0000"
                  {...register('phone')}
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold tracking-wider uppercase" style={{ color: 'rgba(0,212,255,0.6)' }}>
                  Contraseña
                </label>
                <GlowInput
                  icon={Lock}
                  type="password"
                  placeholder="••••••••"
                  error={errors.password?.message as string}
                  {...register('password', {
                    required: 'La contraseña es obligatoria',
                    minLength: { value: 6, message: 'Mínimo 6 caracteres' },
                  })}
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl font-bold text-sm text-white flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] mt-2"
                style={{
                  background: 'linear-gradient(135deg, #0ea5e9, #10b981)',
                  boxShadow: '0 0 30px rgba(0,212,255,0.25)',
                }}
              >
                Crear Cuenta Ahora
                <ChevronRight className="w-4 h-4" />
              </button>
            </form>

            <p className="text-center text-xs" style={{ color: 'rgba(148,163,184,0.5)' }}>
              ¿Ya tienes cuenta?{' '}
              <span
                className="cursor-pointer transition-colors"
                style={{ color: '#00d4ff' }}
              >
                Inicia sesión
              </span>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};