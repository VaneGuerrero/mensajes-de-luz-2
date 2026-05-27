import React, { useState } from 'react';
import { Sparkles, Copy, Check, Heart, Lightbulb, Compass, Shield, MessageSquare } from 'lucide-react';

const archangels = [
  {
    name: 'Miguel',
    title: 'Protección y Fuerza',
    message:
      'No temas, estoy cortando con mi espada de luz azul cualquier lazo o energía que limite tu crecimiento. Tienes el poder divino para superar este momento con valentía.',
    colors: {
      bg: 'bg-blue-950',
      text: 'text-blue-100',
      accent: 'from-blue-600 to-blue-400',
      button: 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500',
      icon: 'text-blue-300',
    },
    icon: Shield,
  },
  {
    name: 'Gabriel',
    title: 'Guía y Comunicación',
    message:
      'Es el momento de expresar tu verdad con amor. Traigo claridad a tus pensamientos y anuncio bendiciones inminentes. Escucha los dictados profundos de tu alma.',
    colors: {
      bg: 'bg-amber-950',
      text: 'text-amber-50',
      accent: 'from-amber-500 to-orange-400',
      button: 'bg-amber-600 hover:bg-amber-700 focus:ring-amber-500',
      icon: 'text-amber-300',
    },
    icon: MessageSquare,
  },
  {
    name: 'Rafael',
    title: 'Sanación y Armonía',
    message:
      'Envuelvo tu cuerpo, mente y corazón en mi rayo verde esmeralda. El equilibrio se restablece en ti ahora. Confía en el proceso de regeneración de tu vida.',
    colors: {
      bg: 'bg-emerald-950',
      text: 'text-emerald-50',
      accent: 'from-emerald-500 to-green-400',
      button: 'bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-500',
      icon: 'text-emerald-300',
    },
    icon: Heart,
  },
  {
    name: 'Uriel',
    title: 'Abundancia y Sabiduría',
    message:
      'Sana tus preocupaciones financieras y activa tu luz interna. Te proveo de las ideas doradas necesarias para manifestar prosperidad y paz en tu entorno material.',
    colors: {
      bg: 'bg-yellow-900',
      text: 'text-yellow-50',
      accent: 'from-yellow-500 to-amber-400',
      button: 'bg-yellow-600 hover:bg-yellow-700 focus:ring-yellow-500',
      icon: 'text-yellow-300',
    },
    icon: Lightbulb,
  },
];

export default function App() {
  const [currentArchangel, setCurrentArchangel] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  // Genera un mensaje aleatorio con animación de carga
  const getRandomMessage = async () => {
    setLoading(true);
    // Simulamos delay para efecto visual de carga
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const randomIndex = Math.floor(Math.random() * archangels.length);
    setCurrentArchangel(archangels[randomIndex]);
    setLoading(false);
    setCopied(false);
  };

  // Copia el mensaje al portapapeles
  const copyMessage = async () => {
    if (currentArchangel) {
      await navigator.clipboard.writeText(currentArchangel.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-3xl">
        {/* Header */}
        <header className="text-center mb-12 lg:mb-16">
          <div className="flex justify-center mb-6">
            <Sparkles className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 text-purple-300" />
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-4 bg-gradient-to-r from-purple-200 via-pink-200 to-purple-200 bg-clip-text text-transparent">
            Oráculo de los Arcángeles
          </h1>
          <p className="text-lg sm:text-xl lg:text-2xl text-purple-200 font-light">
            Recibe un mensaje de luz divina
          </p>
        </header>

        {/* Main Card / Loading State */}
        {loading ? (
          // Estado de carga
          <div className="bg-slate-800 rounded-2xl p-8 sm:p-10 lg:p-12 shadow-2xl text-center mb-8">
            <div className="flex justify-center mb-8">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-purple-300 border-t-purple-600 animate-spin"></div>
            </div>
            <p className="text-xl sm:text-2xl lg:text-3xl text-purple-200 font-light">
              Conectando con el reino celestial...
            </p>
          </div>
        ) : currentArchangel ? (
          // Tarjeta del Arcángel
          <div
            className={`${currentArchangel.colors.bg} rounded-2xl p-8 sm:p-10 lg:p-12 shadow-2xl mb-8 transition-all duration-500`}
          >
            {/* Icono y Nombre */}
            <div className="flex items-center justify-center mb-8 sm:mb-10">
              <currentArchangel.icon className={`w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 mr-4 ${currentArchangel.colors.icon}`} />
              <div className="text-left">
                <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-black ${currentArchangel.colors.text}`}>
                  {currentArchangel.name}
                </h2>
                <p className={`text-lg sm:text-xl lg:text-2xl font-semibold ${currentArchangel.colors.icon}`}>
                  {currentArchangel.title}
                </p>
              </div>
            </div>

            {/* Mensaje Principal */}
            <div className="bg-black bg-opacity-30 rounded-xl p-8 sm:p-9 lg:p-10 mb-8">
              <p
                className={`${currentArchangel.colors.text} text-xl sm:text-2xl lg:text-3xl font-light leading-relaxed sm:leading-loose lg:leading-loose`}
              >
                "{currentArchangel.message}"
              </p>
            </div>

            {/* Botón Copiar */}
            <button
              onClick={copyMessage}
              className={`w-full flex items-center justify-center gap-3 px-6 py-4 sm:py-5 lg:py-6 rounded-lg transition-all duration-300 text-white text-lg sm:text-xl lg:text-2xl font-semibold focus:outline-none focus:ring-4 ${
                copied
                  ? 'bg-green-600 hover:bg-green-700 focus:ring-green-400'
                  : `${currentArchangel.colors.button} focus:ring-4`
              }`}
              aria-label={copied ? 'Mensaje copiado' : 'Copiar mensaje'}
            >
              {copied ? (
                <>
                  <Check className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" />
                  <span>¡Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" />
                  <span>Copiar Mensaje</span>
                </>
              )}
            </button>
          </div>
        ) : (
          // Estado inicial vacío
          <div className="bg-slate-800 rounded-2xl p-8 sm:p-10 lg:p-12 shadow-2xl text-center mb-8">
            <Compass className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 text-purple-300 mx-auto mb-6" />
            <p className="text-xl sm:text-2xl lg:text-3xl text-purple-200 font-light">
              Abre tu corazón a un mensaje celestial
            </p>
          </div>
        )}

        {/* Botón Principal de Acción */}
        <div className="text-center">
          <button
            onClick={getRandomMessage}
            disabled={loading}
            className="inline-flex items-center gap-3 px-8 sm:px-10 lg:px-12 py-5 sm:py-6 lg:py-7 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-slate-600 disabled:to-slate-600 text-white text-lg sm:text-xl lg:text-2xl font-bold rounded-full shadow-2xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-purple-400 hover:scale-105 disabled:scale-100"
            aria-label="Recibir mensaje de luz"
          >
            <Sparkles className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" />
            <span>Recibir Mensaje de Luz</span>
          </button>
        </div>

        {/* Footer */}
        <footer className="text-center mt-12 lg:mt-16">
          <p className="text-sm sm:text-base lg:text-lg text-purple-300 font-light">
            ✨ Mensajes canalizados con amor y luz divina ✨
          </p>
        </footer>
      </div>
    </div>
  );
}