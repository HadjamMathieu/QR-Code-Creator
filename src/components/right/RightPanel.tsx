import { useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import QRCodeStyling from 'qr-code-styling';
import type { QRConfig, ScanabilityStatus } from '../../types';
import { QRPreview } from './QRPreview';
import { ScanabilityIndicator } from './ScanabilityIndicator';
import { ExportModal } from './ExportModal';
import { analyzeScanability } from '../../utils/scanability';
import { generateQRContent } from '../../utils/qrContent';
import { FrameOverlay } from './FrameOverlay';

const EXPORT_NODE_ID = 'qr-export-target';

interface Props {
  config: QRConfig;
  projectName: string;
  onNameChange: (name: string) => void;
  onSave: () => void;
  onReset: () => void;
  onOpenProjects: () => void;
  isSaving: boolean;
}

export function RightPanel({
  config, projectName, onNameChange, onSave, onReset, onOpenProjects, isSaving,
}: Props) {
  const [showExport, setShowExport] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [nameValue, setNameValue] = useState(projectName);
  const [copied, setCopied] = useState(false);
  const qrRef = useRef<QRCodeStyling | null>(null);

  const data = generateQRContent(config.type, config.content);
  const status: ScanabilityStatus = analyzeScanability(config, data.length);

  const handleQRReady = useCallback((qr: QRCodeStyling) => {
    qrRef.current = qr;
  }, []);

  const handleNameBlur = () => {
    setEditingName(false);
    onNameChange(nameValue || 'Mon QR Code');
  };

  const handleCopy = async () => {
    if (!data) return;
    await navigator.clipboard.writeText(data);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const displayName = editingName ? nameValue : projectName;

  // Indicateur de densité des données
  const dataLength = data.length;
  const densityLevel = dataLength < 50 ? 'Léger' : dataLength < 150 ? 'Moyen' : dataLength < 300 ? 'Dense' : 'Très dense';
  const densityColor = dataLength < 50 ? '#10b981' : dataLength < 150 ? '#3b82f6' : dataLength < 300 ? '#f59e0b' : '#ef4444';

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between gap-3 bg-white">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          {editingName ? (
            <input
              autoFocus
              value={nameValue}
              onChange={(e) => setNameValue(e.target.value)}
              onBlur={handleNameBlur}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleNameBlur();
                if (e.key === 'Escape') setEditingName(false);
              }}
              className="flex-1 text-base font-bold text-gray-900 bg-transparent border-b-2 border-blue-500 focus:outline-none min-w-0 py-0.5"
            />
          ) : (
            <button
              onClick={() => { setEditingName(true); setNameValue(projectName); }}
              className="flex items-center gap-1.5 group min-w-0"
            >
              <h2 className="text-base font-bold text-gray-900 truncate">{displayName}</h2>
              <svg className="w-3.5 h-3.5 text-gray-300 group-hover:text-blue-400 shrink-0 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </button>
          )}
        </div>

        <button
          onClick={onOpenProjects}
          className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-all"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          <span className="hidden sm:inline">Projets</span>
        </button>
      </div>

      {/* Zone aperçu */}
      <div
        className="flex-1 flex flex-col items-center justify-center p-5 overflow-auto"
        style={{ background: 'radial-gradient(ellipse at 50% 40%, #eef2ff 0%, #f5f7fb 70%)' }}
      >
        <div className="flex flex-col items-center gap-4 w-full max-w-xs">

          {/* QR + cadre */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${config.frame.type}-${config.colors.foreground}-${config.shape.dotType}-${config.frame.color}-${config.colors.useGradient}`}
              initial={{ opacity: 0, scale: 0.94, y: 4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="flex items-center justify-center"
              style={{ filter: 'drop-shadow(0 6px 28px rgba(0,0,0,0.10))' }}
            >
              <FrameOverlay config={config} exportId={EXPORT_NODE_ID}>
                <QRPreview config={config} onReady={handleQRReady} />
              </FrameOverlay>
            </motion.div>
          </AnimatePresence>

          {/* Contenu encodé */}
          {data && (
            <div className="w-full bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="flex items-center justify-between px-3 pt-2 pb-1">
                <div className="flex items-center gap-2">
                  <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">Contenu encodé</p>
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: densityColor }} />
                    <span className="text-[9px] font-semibold" style={{ color: densityColor }}>{densityLevel}</span>
                    <span className="text-[9px] text-gray-300">· {dataLength} car.</span>
                  </div>
                </div>
                <button
                  onClick={handleCopy}
                  className={`flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold transition-all ${
                    copied
                      ? 'bg-emerald-50 text-emerald-600'
                      : 'bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-700'
                  }`}
                >
                  {copied ? (
                    <>
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/>
                      </svg>
                      Copié
                    </>
                  ) : (
                    <>
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/>
                      </svg>
                      Copier
                    </>
                  )}
                </button>
              </div>
              <p className="text-[11px] text-gray-500 font-mono break-all line-clamp-3 select-all leading-relaxed px-3 pb-2.5">{data}</p>
            </div>
          )}

          {/* Scannabilité */}
          <div className="w-full">
            <ScanabilityIndicator status={status} />
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="px-4 py-3.5 border-t border-gray-100 bg-white space-y-2">
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={() => setShowExport(true)}
          disabled={!data}
          className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-200 disabled:text-gray-400 text-white font-bold rounded-xl transition-colors text-sm shadow-sm shadow-blue-200"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Exporter & Télécharger
        </motion.button>

        <div className="flex gap-2">
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={onSave}
            disabled={isSaving}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 border border-gray-200 hover:border-blue-300 hover:bg-blue-50 text-gray-600 hover:text-blue-700 font-semibold rounded-xl transition-all text-sm bg-white"
          >
            {isSaving ? (
              <div className="w-3.5 h-3.5 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin" />
            ) : (
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
              </svg>
            )}
            Sauvegarder
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={onReset}
            title="Réinitialiser"
            className="flex items-center justify-center gap-1.5 px-4 py-2.5 border border-gray-200 hover:border-red-200 hover:bg-red-50 hover:text-red-500 text-gray-400 rounded-xl transition-all bg-white"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </motion.button>
        </div>
      </div>

      <ExportModal
        isOpen={showExport}
        onClose={() => setShowExport(false)}
        config={config}
        projectName={projectName}
        exportNodeId={EXPORT_NODE_ID}
      />
    </div>
  );
}
