import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ColorConfig } from '../../types';

interface ColorInputProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
}

function ColorInput({ label, value, onChange }: ColorInputProps) {
  const isValidHex = /^#[0-9A-Fa-f]{6}$/.test(value);
  return (
    <div className="space-y-1">
      {label && <label className="text-xs font-medium text-gray-600">{label}</label>}
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={isValidHex ? value : '#000000'}
          onChange={(e) => onChange(e.target.value)}
          className="w-9 h-9 rounded-lg border border-gray-200 cursor-pointer p-0.5 bg-white shrink-0"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => {
            const v = e.target.value;
            if (/^#?[0-9A-Fa-f]{0,6}$/.test(v)) {
              onChange(v.startsWith('#') ? v : `#${v}`);
            }
          }}
          placeholder="#000000"
          maxLength={7}
          className="flex-1 px-2.5 py-2 text-sm border border-gray-200 rounded-lg font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 uppercase tracking-wider"
        />
      </div>
    </div>
  );
}

function Toggle({ value, onChange, label }: { value: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="flex items-center gap-2 cursor-pointer select-none">
      <button
        type="button"
        role="switch"
        aria-checked={value}
        onClick={() => onChange(!value)}
        className={`relative w-9 h-5 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400/40 ${value ? 'bg-blue-500' : 'bg-gray-200'}`}
      >
        <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${value ? 'translate-x-4' : 'translate-x-0'}`} />
      </button>
      <span className="text-xs text-gray-600 font-medium">{label}</span>
    </label>
  );
}

interface Props {
  config: ColorConfig;
  onChange: (config: ColorConfig) => void;
}

const PALETTE_GROUPS = [
  {
    label: 'Sombres',
    colors: ['#0f172a', '#1e293b', '#1a1a2e', '#16213e', '#111827', '#1c1917'],
  },
  {
    label: 'Bleus',
    colors: ['#1d4ed8', '#0077b6', '#0369a1', '#0ea5e9', '#06b6d4', '#0891b2'],
  },
  {
    label: 'Verts',
    colors: ['#15803d', '#059669', '#0d9488', '#2d6a4f', '#166534', '#10b981'],
  },
  {
    label: 'Chauds',
    colors: ['#dc2626', '#ea580c', '#d97706', '#c2410c', '#9a3412', '#b45309'],
  },
  {
    label: 'Violets & Roses',
    colors: ['#7c3aed', '#9333ea', '#a855f7', '#ec4899', '#db2777', '#be185d'],
  },
  {
    label: 'Spéciaux',
    colors: ['#c9a944', '#b8860b', '#374151', '#2e4057', '#3d5a80', '#6b7280'],
  },
];

export function ColorPicker({ config, onChange }: Props) {
  const [showPalettes, setShowPalettes] = useState(false);

  const update = (patch: Partial<ColorConfig>) => onChange({ ...config, ...patch });
  const updateGradient = (patch: Partial<ColorConfig['gradient']>) =>
    onChange({ ...config, gradient: { ...config.gradient, ...patch } });

  return (
    <div className="space-y-4">

      {/* Couleur principale */}
      <ColorInput
        label="Couleur principale"
        value={config.foreground}
        onChange={(v) => update({ foreground: v })}
      />

      {/* Palettes */}
      <div className="space-y-2">
        <button
          onClick={() => setShowPalettes(!showPalettes)}
          className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-blue-600 transition-colors"
        >
          <motion.svg
            animate={{ rotate: showPalettes ? 90 : 0 }}
            transition={{ duration: 0.15 }}
            className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
          </motion.svg>
          Palettes rapides
        </button>

        <AnimatePresence initial={false}>
          {showPalettes && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="space-y-2.5 pt-1">
                {PALETTE_GROUPS.map((group) => (
                  <div key={group.label}>
                    <p className="text-[10px] text-gray-400 mb-1.5 font-medium uppercase tracking-wider">{group.label}</p>
                    <div className="flex gap-1.5">
                      {group.colors.map((color) => (
                        <motion.button
                          key={color}
                          whileHover={{ scale: 1.2 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => update({ foreground: color })}
                          title={color}
                          className={`w-7 h-7 rounded-lg border-2 transition-all ${
                            config.foreground === color
                              ? 'border-blue-500 ring-2 ring-blue-400/30'
                              : 'border-transparent hover:border-gray-300'
                          }`}
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Couleur des coins */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-medium text-gray-600">Marqueurs de coin</label>
          <button
            onClick={() => update({ cornerColor: config.foreground })}
            className="text-[10px] text-blue-500 hover:text-blue-600 font-medium transition-colors"
          >
            Sync. couleur principale
          </button>
        </div>
        <ColorInput label="" value={config.cornerColor} onChange={(v) => update({ cornerColor: v })} />
      </div>

      {/* Fond */}
      <div className="space-y-2 pt-1 border-t border-gray-100">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold text-gray-600">Fond du QR Code</label>
          <Toggle
            value={config.transparentBackground}
            onChange={(v) => update({ transparentBackground: v })}
            label="Transparent"
          />
        </div>
        <AnimatePresence>
          {!config.transparentBackground && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <ColorInput label="" value={config.background} onChange={(v) => update({ background: v })} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Dégradé */}
      <div className="space-y-3 pt-1 border-t border-gray-100">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold text-gray-600">Dégradé sur les modules</label>
          <Toggle
            value={config.useGradient}
            onChange={(v) => update({ useGradient: v })}
            label={config.useGradient ? 'Activé' : 'Désactivé'}
          />
        </div>

        <AnimatePresence>
          {config.useGradient && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-3 overflow-hidden"
            >
              {/* Type dégradé */}
              <div className="flex gap-2">
                {(['linear', 'radial'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => updateGradient({ type })}
                    className={`flex-1 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                      config.gradient.type === type
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 text-gray-500 hover:border-gray-300'
                    }`}
                  >
                    {type === 'linear' ? 'Linéaire' : 'Radial'}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <ColorInput label="Départ" value={config.gradient.colorStart} onChange={(v) => updateGradient({ colorStart: v })} />
                <ColorInput label="Fin" value={config.gradient.colorEnd} onChange={(v) => updateGradient({ colorEnd: v })} />
              </div>

              {/* Aperçu */}
              <div
                className="h-8 rounded-xl border border-gray-100 shadow-inner"
                style={{
                  background: config.gradient.type === 'linear'
                    ? `linear-gradient(${config.gradient.rotation}deg, ${config.gradient.colorStart}, ${config.gradient.colorEnd})`
                    : `radial-gradient(circle, ${config.gradient.colorStart}, ${config.gradient.colorEnd})`,
                }}
              />

              {/* Direction (linéaire) */}
              {config.gradient.type === 'linear' && (
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <label className="text-xs font-medium text-gray-600">Direction</label>
                    <span className="text-xs text-gray-400 tabular-nums">{config.gradient.rotation}°</span>
                  </div>
                  <input
                    type="range" min={0} max={360}
                    value={config.gradient.rotation}
                    onChange={(e) => updateGradient({ rotation: parseInt(e.target.value) })}
                    className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-blue-500"
                  />
                  {/* Presets d'angle */}
                  <div className="flex gap-1 mt-1">
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                      <button
                        key={angle}
                        onClick={() => updateGradient({ rotation: angle })}
                        className={`flex-1 py-0.5 text-[9px] rounded border transition-all ${
                          config.gradient.rotation === angle
                            ? 'border-blue-400 bg-blue-50 text-blue-600'
                            : 'border-gray-100 text-gray-400 hover:border-gray-200'
                        }`}
                      >
                        {angle}°
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
