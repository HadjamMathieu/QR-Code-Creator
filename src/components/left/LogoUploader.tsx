import { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { LogoConfig } from '../../types';

const PREDEFINED_LOGOS = [
  { id: 'star',    label: 'Étoile',  svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%233b82f6"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>` },
  { id: 'heart',   label: 'Cœur',   svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23ef4444"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>` },
  { id: 'globe',   label: 'Monde',  svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="%23bfdbfe"/><path fill="%232563eb" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>` },
  { id: 'wifi',    label: 'Wi-Fi',  svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%233b82f6"><path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z"/></svg>` },
  { id: 'camera',  label: 'Photo',  svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%236b7280"><path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/><circle cx="12" cy="12" r="3.2" fill="%236b7280"/></svg>` },
  { id: 'music',   label: 'Musique',svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%238b5cf6"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>` },
  { id: 'shop',    label: 'Boutique',svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23f59e0b"><path d="M19 7H5l-2 6h18l-2-6zM3 19v-1c0-.55.45-1 1-1h16c.55 0 1 .45 1 1v1H3zm2-9h14M8 17v-6m4 6v-6m4 6v-6"/></svg>` },
  { id: 'home',    label: 'Maison', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%2310b981"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>` },
  { id: 'lock',    label: 'Sécurité',svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%231e293b"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>` },
];

function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml,${svg}`;
}

function SliderRow({ label, value, min, max, unit, onChange }: {
  label: string; value: number; min: number; max: number; unit: string; onChange: (v: number) => void;
}) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between items-center">
        <label className="text-xs font-medium text-gray-600">{label}</label>
        <span className="text-xs text-gray-400 tabular-nums">{value}{unit}</span>
      </div>
      <input
        type="range" min={min} max={max} value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-blue-500"
      />
    </div>
  );
}

interface Props {
  config: LogoConfig;
  onChange: (config: LogoConfig) => void;
}

export function LogoUploader({ config, onChange }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const update = (patch: Partial<LogoConfig>) => onChange({ ...config, ...patch });

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => update({ src: ev.target?.result as string, enabled: true, predefined: null });
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handlePredefined = (logo: typeof PREDEFINED_LOGOS[0]) => {
    if (config.predefined === logo.id && config.enabled) {
      update({ enabled: false, predefined: null, src: null });
    } else {
      update({ enabled: true, predefined: logo.id, src: svgToDataUrl(logo.svg) });
    }
  };

  return (
    <div className="space-y-4">

      {/* Toggle "Aucun logo" */}
      <motion.button
        whileTap={{ scale: 0.98 }}
        onClick={() => update({ enabled: false, src: null, predefined: null })}
        className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-sm font-medium transition-all ${
          !config.enabled
            ? 'border-blue-400 bg-blue-50 text-blue-700'
            : 'border-gray-200 text-gray-500 hover:bg-gray-50'
        }`}
      >
        <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" strokeWidth={1.8}/>
          <path strokeLinecap="round" strokeWidth={1.8} d="M8 8l8 8M16 8l-8 8"/>
        </svg>
        Sans logo
      </motion.button>

      {/* Logos prédéfinis */}
      <div className="space-y-2">
        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Logos prédéfinis</label>
        <div className="grid grid-cols-3 gap-2">
          {PREDEFINED_LOGOS.map((logo) => (
            <motion.button
              key={logo.id}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => handlePredefined(logo)}
              className={`flex flex-col items-center gap-1.5 p-2.5 rounded-xl border transition-all ${
                config.predefined === logo.id && config.enabled
                  ? 'border-blue-500 bg-blue-50 shadow-sm'
                  : 'border-gray-100 bg-white hover:border-gray-200 hover:bg-gray-50'
              }`}
            >
              <img src={svgToDataUrl(logo.svg)} alt={logo.label} className="w-7 h-7" />
              <span className={`text-[10px] font-medium ${config.predefined === logo.id && config.enabled ? 'text-blue-600' : 'text-gray-500'}`}>
                {logo.label}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Import custom */}
      <div className="space-y-2">
        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Votre logo</label>
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={() => fileInputRef.current?.click()}
          className="w-full flex items-center justify-center gap-2 px-3 py-3 border-2 border-dashed border-gray-200 rounded-xl text-sm text-gray-400 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50/50 transition-all"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {config.src && !config.predefined ? 'Changer le logo' : 'Importer (PNG, SVG, WebP)'}
        </motion.button>
        <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />
      </div>

      {/* Options logo */}
      <AnimatePresence>
        {config.enabled && config.src && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="space-y-3 pt-3 border-t border-gray-100">
              {/* Aperçu + supprimer */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-center p-1.5 overflow-hidden">
                  <img src={config.src} alt="Logo" className="w-full h-full object-contain" />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-medium text-gray-700">Logo actif</p>
                  <button
                    onClick={() => update({ enabled: false, src: null, predefined: null })}
                    className="text-[10px] text-red-400 hover:text-red-600 font-medium transition-colors mt-0.5"
                  >
                    Supprimer le logo
                  </button>
                </div>
              </div>

              <SliderRow label="Taille" value={Math.round(config.size * 100)} min={10} max={35} unit="%" onChange={(v) => update({ size: v / 100 })} />
              <SliderRow label="Marge" value={config.margin} min={0} max={20} unit="px" onChange={(v) => update({ margin: v })} />

              {/* Fond */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={config.backgroundEnabled}
                    onClick={() => update({ backgroundEnabled: !config.backgroundEnabled })}
                    className={`relative w-8 h-4 rounded-full transition-colors duration-200 ${config.backgroundEnabled ? 'bg-blue-500' : 'bg-gray-200'}`}
                  >
                    <span className={`absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full shadow transition-transform duration-200 ${config.backgroundEnabled ? 'translate-x-4' : 'translate-x-0'}`} />
                  </button>
                  <span className="text-xs font-medium text-gray-600">Fond derrière le logo</span>
                </label>

                <AnimatePresence>
                  {config.backgroundEnabled && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-2 pt-1">
                        <div className="flex gap-1.5">
                          {(['square', 'rounded', 'circle'] as const).map((shape) => (
                            <button
                              key={shape}
                              onClick={() => update({ backgroundShape: shape })}
                              className={`flex-1 py-1 text-[10px] font-semibold rounded-lg border transition-all ${
                                config.backgroundShape === shape
                                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                                  : 'border-gray-200 text-gray-500 hover:border-gray-300'
                              }`}
                            >
                              {shape === 'square' ? 'Carré' : shape === 'rounded' ? 'Arrondi' : 'Cercle'}
                            </button>
                          ))}
                        </div>
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={config.backgroundFill}
                            onChange={(e) => update({ backgroundFill: e.target.value })}
                            className="w-8 h-8 rounded-lg border border-gray-200 cursor-pointer p-0.5"
                          />
                          <input
                            type="text"
                            value={config.backgroundFill}
                            onChange={(e) => update({ backgroundFill: e.target.value })}
                            className="flex-1 px-2 py-1.5 text-xs border border-gray-200 rounded-lg font-mono focus:outline-none focus:ring-1 focus:ring-blue-400/30 uppercase"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="p-2.5 bg-amber-50 border border-amber-100 rounded-lg">
                <p className="text-[10px] text-amber-700 leading-relaxed">
                  Avec un logo, activez le niveau de correction <strong>H</strong> dans "Avancé" pour garantir la scannabilité.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
