import { useEffect, useState } from 'react';
import {
  BellRing,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  HelpCircle,
  Kanban,
  LayoutGrid,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';

export interface OnboardingTourModalProps {
  open: boolean;
  onClose: () => void;
  onStartCreating?: () => void;
  brandName?: string;
}

interface TourStep {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  icon: typeof Sparkles;
  iconColor: string;
  iconBg: string;
  purpose: string;
  howItWorks: string[];
  tip?: string;
}

export function OnboardingTourModal({
  open,
  onClose,
  onStartCreating,
  brandName = 'tu marca',
}: OnboardingTourModalProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const steps: TourStep[] = [
    {
      id: 'welcome',
      badge: 'Paso 1 · Bienvenida',
      title: '¡Te damos la bienvenida a OmniContent Studio!',
      subtitle:
        'Tu espacio profesional para planificar, producir y diseñar el contenido de tus redes sociales desde un solo lugar.',
      icon: Sparkles,
      iconColor: 'text-indigo-600 dark:text-indigo-400',
      iconBg: 'bg-indigo-500/10 border-indigo-500/20',
      purpose:
        'Centralizar todo tu flujo de trabajo digital sin plantillas ficticias ni desorden. Empiezas desde cero con un espacio 100% limpio y adaptado a tus necesidades.',
      howItWorks: [
        'Organiza tus ideas antes de publicar para que tu marca mantenga consistencia.',
        'Supervisa cada etapa de creación con tu equipo o clientes.',
        'Simula el resultado visual en Instagram y TikTok antes de presionar publicar.',
      ],
      tip: 'Puedes volver a abrir este tutorial en cualquier momento tocando el botón «Guía» en la barra superior o en el menú de marcas.',
    },
    {
      id: 'brands',
      badge: 'Paso 2 · Espacios y Marcas',
      title: 'Selector y Gestión de Marcas',
      subtitle:
        'Administra múltiples marcas, clientes o proyectos independientes con un solo clic.',
      icon: SlidersHorizontal,
      iconColor: 'text-violet-600 dark:text-violet-400',
      iconBg: 'bg-violet-500/10 border-violet-500/20',
      purpose:
        'Mantener el contenido de cada negocio totalmente separado, con sus propias métricas, @handle, foto de perfil, colores y biografía.',
      howItWorks: [
        'En la esquina superior izquierda verás la marca activa (por defecto configurada para ' +
          brandName +
          ').',
        'Toca el selector para cambiar rápidamente de proyecto o toca «Marcas» para crear nuevas marcas con su respectivo avatar y paleta de colores.',
        'Cada marca tiene su propio tablero, calendario y feed independiente.',
      ],
      tip: 'Si manejas clientes externos, puedes personalizar el avatar, biografía y enlaces para mostrarles presentaciones impecables.',
    },
    {
      id: 'kanban',
      badge: 'Paso 3 · Flujo Kanban',
      title: 'Tablero de Producción en 6 Etapas',
      subtitle:
        'Visualiza el estado exacto de cada publicación desde la idea inicial hasta el lanzamiento.',
      icon: Kanban,
      iconColor: 'text-blue-600 dark:text-blue-400',
      iconBg: 'bg-blue-500/10 border-blue-500/20',
      purpose:
        'Evitar que se te escape ninguna idea y garantizar que cada pieza pase por revisión y aprobación antes de salir al público.',
      howItWorks: [
        'Estrategia: Anota ángulos, tendencias, ganchos (hooks) y lluvia de ideas.',
        'En producción: Redacción del copy, grabación de videos y diseño de artes.',
        'Revisión interna & Aprobado: Control de calidad del copy y visto bueno final.',
        'Programado & Publicado: Piezas con fecha/hora agendada y archivado de publicaciones lanzadas.',
        'Arrastra y suelta tarjetas entre columnas para actualizar su estado de forma instantánea.',
      ],
      tip: 'Puedes filtrar en cualquier momento por red social (Instagram, TikTok, YouTube, etc.) o buscar por palabras clave en la barra superior.',
    },
    {
      id: 'calendar',
      badge: 'Paso 4 · Calendario Editorial',
      title: 'Calendario Editorial y Programación',
      subtitle:
        'Planifica las fechas y horas estratégicas en las que saldrá cada contenido.',
      icon: Calendar,
      iconColor: 'text-emerald-600 dark:text-emerald-400',
      iconBg: 'bg-emerald-500/10 border-emerald-500/20',
      purpose:
        'Tener una perspectiva cronológica clara de tu semana y mes para mantener un ritmo de publicación constante y evitar silencios en tus redes.',
      howItWorks: [
        'Cambia a la vista «Calendario» desde la barra de navegación superior.',
        'Visualiza tus piezas programadas con insignias de plataforma, hora y miniatura.',
        'Haz clic sobre cualquier fecha para crear directamente una publicación agendada para ese día.',
      ],
      tip: 'Mantén un balance de formatos: mezcla Reels educativos, carruseles de valor y publicaciones de venta en tu semana.',
    },
    {
      id: 'feed',
      badge: 'Paso 5 · Feed Visual',
      title: 'Simulador de Feed (Instagram y TikTok)',
      subtitle:
        'Prueba la armonía estética de tu perfil antes de publicar en vivo.',
      icon: LayoutGrid,
      iconColor: 'text-pink-600 dark:text-pink-400',
      iconBg: 'bg-pink-500/10 border-pink-500/20',
      purpose:
        'Comprobar cómo combinan las portadas, colores y tipografías en la cuadrícula de Instagram (4:5) o en la galería vertical de TikTok (9:16).',
      howItWorks: [
        'Entra a «Feed Visual» para simular el perfil exacto de tu cuenta.',
        'Toca el botón «Ordenar» o arrastra las miniaturas para reordenar las piezas y encontrar la mejor combinación visual.',
        'Haz clic en «Editar perfil» para ajustar el avatar, número de seguidores de muestra, biografía e historias destacadas.',
      ],
      tip: 'Un feed visualmente ordenado y con portadas coherentes aumenta significativamente la tasa de conversión de visitantes a seguidores.',
    },
    {
      id: 'creator',
      badge: 'Paso 6 · Editor de Piezas',
      title: 'Carga de Videos, Fotos y Miniaturas',
      subtitle:
        'Crea piezas completas con selector de fotograma para portada de video, copy, CTA y checklist.',
      icon: Clapperboard,
      iconColor: 'text-amber-600 dark:text-amber-400',
      iconBg: 'bg-amber-500/10 border-amber-500/20',
      purpose:
        'Preparar todo el material que necesitas para publicar: multimedia, texto persuasivo, hashtags y tareas de producción.',
      howItWorks: [
        'Toca «Nueva Pieza» en la barra superior para abrir el editor modal.',
        'Sube imágenes o videos (con límite de tamaño optimizado para el navegador).',
        'Al subir un video, usa el Selector de Miniatura interactivo para pausar y capturar el fotograma exacto que servirá de portada.',
        'Escribe el copy con gancho, llamado a la acción (CTA), hashtags y gestiona listas de tareas (checklist).',
      ],
      tip: 'El primer fotograma o portada con texto llamativo es clave para que los usuarios no deslicen de largo tu Reel o TikTok.',
    },
    {
      id: 'notifications',
      badge: 'Paso 7 · Todo Listo',
      title: 'Notificaciones y Soporte de tu Plan',
      subtitle:
        'Mantén tu suscripción activa y recibe alertas de vencimiento con tiempo.',
      icon: BellRing,
      iconColor: 'text-teal-600 dark:text-teal-400',
      iconBg: 'bg-teal-500/10 border-teal-500/20',
      purpose:
        'Asegurar que nunca pierdas el acceso a tu contenido. Te avisaremos cuando tu prueba o mes esté por finalizar.',
      howItWorks: [
        'Activa las notificaciones del navegador con el botón de campana para recibir avisos instantáneos.',
        'En la barra superior siempre verás los días restantes de tu acceso.',
        'Puedes renovar fácilmente vía Binance (dirección USDT o link de pago) o Pago Móvil subiendo tu comprobante de pago.',
      ],
      tip: '¡Todo tu espacio está limpio y listo para empezar! Crea tu primera pieza ahora mismo.',
    },
  ];

  const current = steps[currentStep];
  const StepIcon = current.icon;
  const isFirst = currentStep === 0;
  const isLast = currentStep === steps.length - 1;

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        if (!isLast) setCurrentStep((s) => s + 1);
      } else if (e.key === 'ArrowLeft') {
        if (!isFirst) setCurrentStep((s) => s - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, isFirst, isLast, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tour-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Progress Bar */}
        <div className="w-full bg-slate-100 dark:bg-zinc-800 h-1.5 shrink-0">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-300"
            style={{
              width: `${((currentStep + 1) / steps.length) * 100}%`,
            }}
          />
        </div>

        {/* Modal Header */}
        <div className="px-5 sm:px-6 py-4 flex items-center justify-between border-b border-slate-100 dark:border-zinc-800/80 shrink-0">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
              <HelpCircle className="w-3.5 h-3.5" />
              Guía Interactiva
            </span>
            <span className="text-xs text-slate-400 dark:text-zinc-500 font-mono">
              {currentStep + 1} de {steps.length}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar tutorial"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body (Scrollable) */}
        <div className="px-5 sm:px-6 py-5 overflow-y-auto space-y-4 flex-1">
          {/* Step Hero */}
          <div className="flex items-start gap-3.5">
            <div
              className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 ${current.iconBg}`}
            >
              <StepIcon className={`w-6 h-6 ${current.iconColor}`} />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] font-semibold tracking-wider uppercase text-slate-500 dark:text-zinc-400">
                {current.badge}
              </span>
              <h2
                id="tour-modal-title"
                className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mt-0.5 tracking-tight"
              >
                {current.title}
              </h2>
              <p className="text-xs text-slate-600 dark:text-zinc-300 mt-1">
                {current.subtitle}
              </p>
            </div>
          </div>

          {/* Purpose Card */}
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-zinc-950/60 border border-slate-200/70 dark:border-zinc-800/80">
            <h3 className="text-xs font-semibold text-slate-900 dark:text-zinc-100 flex items-center gap-1.5 mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              ¿Para qué sirve?
            </h3>
            <p className="text-xs text-slate-600 dark:text-zinc-300 leading-relaxed">
              {current.purpose}
            </p>
          </div>

          {/* How It Works Checklist */}
          <div className="space-y-2">
            <h3 className="text-xs font-semibold text-slate-900 dark:text-zinc-100 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              ¿Cómo funciona?
            </h3>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-zinc-300">
              {current.howItWorks.map((item, i) => (
                <li key={i} className="flex items-start gap-2 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pro-Tip */}
          {current.tip && (
            <div className="p-3 rounded-lg bg-indigo-500/5 dark:bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-900 dark:text-indigo-200">
              <span className="font-semibold text-indigo-700 dark:text-indigo-300">
                Consejo:
              </span>{' '}
              {current.tip}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-5 sm:px-6 py-3.5 bg-slate-50 dark:bg-zinc-950/60 border-t border-slate-100 dark:border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          {/* Step Dots Navigation */}
          <div className="flex items-center gap-1.5">
            {steps.map((st, idx) => {
              const active = idx === currentStep;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setCurrentStep(idx)}
                  title={st.title}
                  aria-label={`Ir al paso ${idx + 1}: ${st.title}`}
                  className={`h-2 rounded-full transition-all duration-200 ${
                    active
                      ? 'w-6 bg-indigo-600 dark:bg-indigo-400'
                      : 'w-2 bg-slate-300 dark:bg-zinc-700 hover:bg-slate-400 dark:hover:bg-zinc-600'
                  }`}
                />
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            {!isFirst && (
              <button
                type="button"
                onClick={() => setCurrentStep((s) => s - 1)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Anterior</span>
              </button>
            )}

            {!isLast ? (
              <button
                type="button"
                onClick={() => setCurrentStep((s) => s + 1)}
                className="inline-flex items-center gap-1 px-4 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors shadow-xs"
              >
                <span>Siguiente</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onStartCreating?.();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors shadow-xs"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>¡Crear mi primera pieza!</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
