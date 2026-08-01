import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as htmlToImage from 'html-to-image';
import type { ExportOptions } from '../../types';
import type { QRConfig } from '../../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  config: QRConfig;
  projectName: string;
  /** id du nœud DOM à capturer (contient cadre + QR) */
  exportNodeId: string;
}

const SIZES = [
  { label: '512px', value: 512 },
  { label: '1024px', value: 1024 },
  { label: '2048px', value: 2048 },
  { label: '4096px', value: 4096 },
];

export function ExportModal({ isOpen, onClose, config, projectName, exportNodeId }: Props) {
  const [options, setOptions] = useState<ExportOptions>({
    format: 'png',
    width: 1024,
    quality: 0.95,
    transparentBackground: false,
  });
  const [isExporting, setIsExporting] = useState(false);

  const update = (patch: Partial<ExportOptions>) => setOptions((o) => ({ ...o, ...patch }));
  const filename = projectName.replace(/[^a-z0-9]/gi, '-').toLowerCase() || 'qrcode';

  const getNode = (): HTMLElement | null => document.getElementById(exportNodeId);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const format = options.format;

      if (format === 'svg') {
        // Export SVG pur depuis le DOM : extraire le SVG interne généré par qr-code-styling
        const node = getNode();
        const svg = node?.querySelector('svg');
        if (!svg) { alert('SVG introuvable'); return; }
        const svgText = new XMLSerializer().serializeToString(svg);
        const blob = new Blob([svgText], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = `${filename}.svg`; a.click();
        URL.revokeObjectURL(url);
        return;
      }

      // Pour PNG / JPG / PDF : capturer le nœud HTML complet (cadre inclus)
      const node = getNode();
      if (!node) { alert('Nœud d\'export introuvable'); return; }

      const scale = options.width / node.offsetWidth;
      const bgColor = options.transparentBackground && format === 'png'
        ? 'transparent'
        : (config.colors.transparentBackground && format === 'png' ? 'transparent' : config.colors.background);

      const dataUrl = await htmlToImage.toPng(node, {
        width: options.width,
        height: Math.round(node.offsetHeight * scale),
        style: {
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          width: `${node.offsetWidth}px`,
          height: `${node.offsetHeight}px`,
        },
        backgroundColor: bgColor === 'transparent' ? undefined : bgColor,
        pixelRatio: 1,
      });

      if (format === 'png') {
        // Téléchargement direct
        const a = document.createElement('a');
        a.href = dataUrl; a.download = `${filename}.png`; a.click();
      } else if (format === 'jpg') {
        // Convertir en JPG via canvas
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = options.width;
          canvas.height = Math.round(node.offsetHeight * scale);
          const ctx = canvas.getContext('2d')!;
          ctx.fillStyle = config.colors.background || '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0);
          canvas.toBlob((b) => {
            if (!b) return;
            const url = URL.createObjectURL(b);
            const a = document.createElement('a');
            a.href = url; a.download = `${filename}.jpg`; a.click();
            URL.revokeObjectURL(url);
          }, 'image/jpeg', options.quality);
        };
        img.src = dataUrl;
      } else if (format === 'pdf') {
        const img = new Image();
        img.onload = async () => {
          const { jsPDF } = await import('jspdf');
          const w = options.width;
          const h = Math.round(node.offsetHeight * scale);
          const pdf = new jsPDF({ orientation: w >= h ? 'landscape' : 'portrait', unit: 'px', format: [w, h] });
          pdf.addImage(img, 'PNG', 0, 0, w, h);
          pdf.save(`${filename}.pdf`);
        };
        img.src = dataUrl;
      }
    } catch (err) {
      console.error('Export error:', err);
      alert('Erreur lors de l\'export. Vérifiez la console.');
    } finally {
      setIsExporting(false);
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2 }}
            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 space-y-5"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">Exporter le QR Code</h3>
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-500"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Note : le cadre est inclus dans l'export */}
            {config.frame.type !== 'none' && (
              <div className="flex items-start gap-2 p-2.5 bg-blue-50 border border-blue-100 rounded-lg">
                <svg className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-xs text-blue-700">Le cadre <strong>{config.frame.type}</strong> sera inclus dans l'export.</p>
              </div>
            )}

            {/* Format */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Format</label>
              <div className="grid grid-cols-4 gap-2">
                {(['png', 'jpg', 'svg', 'pdf'] as const).map((fmt) => (
                  <button
                    key={fmt}
                    onClick={() => update({ format: fmt })}
                    className={`py-2.5 rounded-xl border text-sm font-semibold uppercase transition-all ${
                      options.format === fmt
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
              <div className="p-2.5 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500">
                  {options.format === 'png' && 'PNG — Idéal pour le web. Fond transparent disponible.'}
                  {options.format === 'jpg' && 'JPG — Fichier plus léger. Fond blanc automatique.'}
                  {options.format === 'svg' && 'SVG — Vectoriel pur (QR seul, sans cadre HTML).'}
                  {options.format === 'pdf' && 'PDF — Prêt à imprimer, qualité professionnelle.'}
                </p>
              </div>
            </div>

            {/* Résolution */}
            {(options.format === 'png' || options.format === 'jpg' || options.format === 'pdf') && (
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Résolution (largeur)</label>
                <div className="grid grid-cols-4 gap-2">
                  {SIZES.map((s) => (
                    <button
                      key={s.value}
                      onClick={() => update({ width: s.value })}
                      className={`py-2 rounded-xl border text-xs font-semibold transition-all ${
                        options.width === s.value
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Fond transparent PNG */}
            {options.format === 'png' && (
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={options.transparentBackground}
                  onChange={(e) => update({ transparentBackground: e.target.checked })}
                  className="w-4 h-4 rounded border-gray-300 text-blue-500"
                />
                <span className="text-sm text-gray-700">Fond transparent</span>
                <span className="text-xs text-gray-400">(fonctionne si le cadre est "Aucun")</span>
              </label>
            )}

            {/* Qualité JPG */}
            {options.format === 'jpg' && (
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Qualité</label>
                  <span className="text-xs text-gray-400">{Math.round(options.quality * 100)}%</span>
                </div>
                <input
                  type="range" min={50} max={100}
                  value={Math.round(options.quality * 100)}
                  onChange={(e) => update({ quality: parseInt(e.target.value) / 100 })}
                  className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-blue-500"
                />
              </div>
            )}

            {/* Bouton */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleExport}
              disabled={isExporting}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isExporting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Génération en cours…
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Télécharger en {options.format.toUpperCase()}
                </>
              )}
            </motion.button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
