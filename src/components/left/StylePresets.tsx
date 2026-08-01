import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { QRConfig } from '../../types';

interface Preset {
  id: string;
  label: string;
  description: string;
  preview: { fg: string; bg: string; accent: string };
  apply: (config: QRConfig) => Partial<QRConfig>;
}

const PRESETS: Preset[] = [
  {
    id: 'classic',
    label: 'Classique',
    description: 'Noir & blanc épuré',
    preview: { fg: '#1a1a2e', bg: '#ffffff', accent: '#1a1a2e' },
    apply: (c) => ({
      colors: { ...c.colors, foreground: '#1a1a2e', background: '#ffffff', cornerColor: '#1a1a2e', useGradient: false, transparentBackground: false },
      shape: { dotType: 'rounded', cornerSquareType: 'extra-rounded', cornerDotType: 'dot' },
      frame: { ...c.frame, type: 'none' },
    }),
  },
  {
    id: 'ocean',
    label: 'Océan',
    description: 'Bleu profond',
    preview: { fg: '#0077b6', bg: '#e0f7ff', accent: '#00b4d8' },
    apply: (c) => ({
      colors: { ...c.colors, foreground: '#0077b6', background: '#e0f7ff', cornerColor: '#023e8a', useGradient: true, gradient: { type: 'linear', rotation: 45, colorStart: '#0077b6', colorEnd: '#00b4d8' }, transparentBackground: false },
      shape: { dotType: 'dots', cornerSquareType: 'extra-rounded', cornerDotType: 'dot' },
      frame: { ...c.frame, type: 'modern', text: c.frame.text, color: '#0077b6', textColor: '#ffffff', backgroundColor: '#0077b6' },
    }),
  },
  {
    id: 'forest',
    label: 'Forêt',
    description: 'Vert nature',
    preview: { fg: '#2d6a4f', bg: '#f0faf4', accent: '#40916c' },
    apply: (c) => ({
      colors: { ...c.colors, foreground: '#1b4332', background: '#f0faf4', cornerColor: '#2d6a4f', useGradient: true, gradient: { type: 'linear', rotation: 135, colorStart: '#2d6a4f', colorEnd: '#52b788' }, transparentBackground: false },
      shape: { dotType: 'extra-rounded', cornerSquareType: 'dot', cornerDotType: 'dot' },
      frame: { ...c.frame, type: 'scan-me', text: c.frame.text, color: '#1b4332', textColor: '#ffffff', backgroundColor: '#2d6a4f' },
    }),
  },
  {
    id: 'sunset',
    label: 'Sunset',
    description: 'Orange & violet chaud',
    preview: { fg: '#d62828', bg: '#fff5f0', accent: '#f77f00' },
    apply: (c) => ({
      colors: { ...c.colors, foreground: '#d62828', background: '#fff5f0', cornerColor: '#ae2012', useGradient: true, gradient: { type: 'linear', rotation: 45, colorStart: '#d62828', colorEnd: '#f77f00' }, transparentBackground: false },
      shape: { dotType: 'classy-rounded', cornerSquareType: 'extra-rounded', cornerDotType: 'dot' },
      frame: { ...c.frame, type: 'gradient-band', text: c.frame.text, color: '#d62828', textColor: '#ffffff', backgroundColor: '#f77f00' },
    }),
  },
  {
    id: 'neon-night',
    label: 'Nuit néon',
    description: 'Dark + lueur',
    preview: { fg: '#00f5ff', bg: '#0a0a1a', accent: '#7b2fff' },
    apply: (c) => ({
      colors: { ...c.colors, foreground: '#00f5ff', background: '#0a0a1a', cornerColor: '#7b2fff', useGradient: false, transparentBackground: false },
      shape: { dotType: 'square', cornerSquareType: 'square', cornerDotType: 'square' },
      frame: { ...c.frame, type: 'neon', text: c.frame.text, color: '#00f5ff', textColor: '#00f5ff', backgroundColor: '#0a0a1a' },
    }),
  },
  {
    id: 'luxe-gold',
    label: 'Or & Noir',
    description: 'Premium luxe',
    preview: { fg: '#c9a944', bg: '#ffffff', accent: '#b8860b' },
    apply: (c) => ({
      colors: { ...c.colors, foreground: '#c9a944', background: '#ffffff', cornerColor: '#b8860b', useGradient: false, transparentBackground: false },
      shape: { dotType: 'square', cornerSquareType: 'square', cornerDotType: 'square' },
      frame: { ...c.frame, type: 'luxe', text: c.frame.text, color: '#c9a944', textColor: '#c9a944', backgroundColor: '#0a0a0a' },
    }),
  },
  {
    id: 'retro',
    label: 'Rétro',
    description: 'Vintage années 70',
    preview: { fg: '#7c5c2e', bg: '#fef9f0', accent: '#c97d2e' },
    apply: (c) => ({
      colors: { ...c.colors, foreground: '#7c5c2e', background: '#fef9f0', cornerColor: '#5c3d11', useGradient: false, transparentBackground: false },
      shape: { dotType: 'square', cornerSquareType: 'square', cornerDotType: 'square' },
      frame: { ...c.frame, type: 'vintage', text: c.frame.text, color: '#7c5c2e', textColor: '#fef9f0', backgroundColor: '#7c5c2e' },
    }),
  },
  {
    id: 'cinema',
    label: 'Cinéma',
    description: 'Style pellicule',
    preview: { fg: '#ffffff', bg: '#111111', accent: '#e5c100' },
    apply: (c) => ({
      colors: { ...c.colors, foreground: '#ffffff', background: '#111111', cornerColor: '#e5c100', useGradient: false, transparentBackground: false },
      shape: { dotType: 'square', cornerSquareType: 'square', cornerDotType: 'square' },
      frame: { ...c.frame, type: 'cinema', text: c.frame.text, color: '#ffffff', textColor: '#ffffff', backgroundColor: '#111111' },
    }),
  },
  {
    id: 'minimal-ink',
    label: 'Encre',
    description: 'Ultra épuré',
    preview: { fg: '#111111', bg: '#fafafa', accent: '#888888' },
    apply: (c) => ({
      colors: { ...c.colors, foreground: '#111111', background: '#fafafa', cornerColor: '#111111', useGradient: false, transparentBackground: false },
      shape: { dotType: 'square', cornerSquareType: 'square', cornerDotType: 'square' },
      frame: { ...c.frame, type: 'minimal', text: c.frame.text, color: '#111111', textColor: '#111111', backgroundColor: '#111111' },
    }),
  },
  {
    id: 'pastel',
    label: 'Pastel',
    description: 'Doux & moderne',
    preview: { fg: '#7c3aed', bg: '#faf5ff', accent: '#a78bfa' },
    apply: (c) => ({
      colors: { ...c.colors, foreground: '#7c3aed', background: '#faf5ff', cornerColor: '#6d28d9', useGradient: true, gradient: { type: 'radial', rotation: 0, colorStart: '#7c3aed', colorEnd: '#ec4899' }, transparentBackground: false },
      shape: { dotType: 'dots', cornerSquareType: 'extra-rounded', cornerDotType: 'dot' },
      frame: { ...c.frame, type: 'rounded', text: c.frame.text, color: '#7c3aed', textColor: '#ffffff', backgroundColor: '#7c3aed' },
    }),
  },
  {
    id: 'tech',
    label: 'Tech',
    description: 'Circuit & data',
    preview: { fg: '#10b981', bg: '#0f1923', accent: '#34d399' },
    apply: (c) => ({
      colors: { ...c.colors, foreground: '#10b981', background: '#0f1923', cornerColor: '#059669', useGradient: false, transparentBackground: false },
      shape: { dotType: 'square', cornerSquareType: 'square', cornerDotType: 'square' },
      frame: { ...c.frame, type: 'circuit', text: c.frame.text, color: '#10b981', textColor: '#10b981', backgroundColor: '#0f1923' },
    }),
  },
  {
    id: 'polaroid',
    label: 'Photo',
    description: 'Style instantané',
    preview: { fg: '#374151', bg: '#fdfdfd', accent: '#6b7280' },
    apply: (c) => ({
      colors: { ...c.colors, foreground: '#374151', background: '#ffffff', cornerColor: '#1f2937', useGradient: false, transparentBackground: false },
      shape: { dotType: 'rounded', cornerSquareType: 'extra-rounded', cornerDotType: 'dot' },
      frame: { ...c.frame, type: 'polaroid', text: c.frame.text, color: '#374151', textColor: '#555555', backgroundColor: '#fdfdfd' },
    }),
  },
];

interface Props {
  config: QRConfig;
  onChange: (config: QRConfig) => void;
}

export function StylePresets({ config, onChange }: Props) {
  const [lastApplied, setLastApplied] = useState<string | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);

  const apply = (preset: Preset) => {
    const patch = preset.apply(config);
    onChange({ ...config, ...patch });
    setLastApplied(preset.id);
    setShowConfirm(true);
    setTimeout(() => setShowConfirm(false), 2000);
  };

  return (
    <div className="space-y-3">

      {/* Flash confirmation */}
      <AnimatePresence>
        {showConfirm && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="flex items-center gap-2 px-3 py-2 bg-emerald-50 border border-emerald-200 rounded-lg"
          >
            <svg className="w-3.5 h-3.5 text-emerald-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/>
            </svg>
            <p className="text-xs text-emerald-700 font-medium">Style appliqué — personnalisez librement les couleurs dans "Couleurs"</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Note */}
      <p className="text-[10px] text-gray-400 leading-relaxed">
        Les styles appliquent couleurs, modules et cadre. Le texte du cadre est conservé. Vous pouvez tout modifier ensuite.
      </p>

      {/* Grille */}
      <div className="grid grid-cols-2 gap-2">
        {PRESETS.map((preset) => (
          <motion.button
            key={preset.id}
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => apply(preset)}
            className={`flex items-center gap-2.5 p-2.5 rounded-xl border transition-all text-left group ${
              lastApplied === preset.id
                ? 'border-blue-400 bg-blue-50 shadow-sm'
                : 'border-gray-100 bg-white hover:border-gray-200 hover:shadow-sm'
            }`}
          >
            {/* Swatch */}
            <div
              className="shrink-0 w-9 h-9 rounded-lg border border-white/50 shadow-sm overflow-hidden"
              style={{ background: preset.preview.bg }}
            >
              <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="28" height="28" viewBox="0 0 10 10" fill="none">
                  <rect x="0" y="0" width="3" height="3" fill={preset.preview.accent}/>
                  <rect x="0.5" y="0.5" width="2" height="2" fill={preset.preview.bg}/>
                  <rect x="1" y="1" width="1" height="1" fill={preset.preview.accent}/>
                  <rect x="7" y="0" width="3" height="3" fill={preset.preview.accent}/>
                  <rect x="7.5" y="0.5" width="2" height="2" fill={preset.preview.bg}/>
                  <rect x="8" y="1" width="1" height="1" fill={preset.preview.accent}/>
                  <rect x="0" y="7" width="3" height="3" fill={preset.preview.accent}/>
                  <rect x="0.5" y="7.5" width="2" height="2" fill={preset.preview.bg}/>
                  <rect x="1" y="8" width="1" height="1" fill={preset.preview.accent}/>
                  <rect x="4" y="0" width="1" height="1" fill={preset.preview.fg}/>
                  <rect x="3" y="3" width="4" height="1" fill={preset.preview.fg}/>
                  <rect x="4" y="5" width="2" height="1" fill={preset.preview.fg}/>
                  <rect x="6" y="4" width="1" height="2" fill={preset.preview.fg}/>
                  <rect x="8" y="4" width="2" height="1" fill={preset.preview.fg}/>
                  <rect x="4" y="8" width="2" height="1" fill={preset.preview.fg}/>
                </svg>
              </div>
            </div>
            <div className="min-w-0">
              <div className={`text-xs font-bold truncate transition-colors ${lastApplied === preset.id ? 'text-blue-700' : 'text-gray-800 group-hover:text-gray-900'}`}>
                {preset.label}
              </div>
              <div className="text-[10px] text-gray-400 truncate">{preset.description}</div>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
