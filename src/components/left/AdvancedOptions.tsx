import type { AdvancedConfig, ErrorCorrectionLevel } from '../../types';

interface Props {
  config: AdvancedConfig;
  onChange: (config: AdvancedConfig) => void;
}

const ECC_LEVELS: { id: ErrorCorrectionLevel; label: string; desc: string; recovery: string }[] = [
  { id: 'L', label: 'L', desc: 'Bas', recovery: '7%' },
  { id: 'M', label: 'M', desc: 'Moyen', recovery: '15%' },
  { id: 'Q', label: 'Q', desc: 'Élevé', recovery: '25%' },
  { id: 'H', label: 'H', desc: 'Maximum', recovery: '30%' },
];

export function AdvancedOptions({ config, onChange }: Props) {
  const update = (patch: Partial<AdvancedConfig>) => onChange({ ...config, ...patch });

  return (
    <div className="space-y-5">
      {/* Correction d'erreur */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <label className="text-xs font-semibold text-gray-600">Correction d'erreur</label>
          <span className="text-xs text-gray-400">Recommandé : M ou H avec logo</span>
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {ECC_LEVELS.map((level) => (
            <button
              key={level.id}
              onClick={() => update({ errorCorrectionLevel: level.id })}
              className={`flex flex-col items-center py-2.5 rounded-xl border text-center transition-all ${
                config.errorCorrectionLevel === level.id
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <span className="text-sm font-bold">{level.label}</span>
              <span className="text-[9px] font-medium mt-0.5">{level.desc}</span>
              <span className="text-[9px] text-gray-400 mt-0.5">{level.recovery}</span>
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-400 leading-relaxed">
          La correction d'erreur détermine le pourcentage de données récupérables si le QR Code est endommagé.
          Utilisez <strong>H</strong> avec un logo.
        </p>
      </div>

      {/* Marge */}
      <div className="space-y-1.5">
        <div className="flex justify-between">
          <label className="text-xs font-semibold text-gray-600">Marge (quiet zone)</label>
          <span className="text-xs text-gray-400">{config.margin}px</span>
        </div>
        <input
          type="range"
          min={0}
          max={40}
          value={config.margin}
          onChange={(e) => update({ margin: parseInt(e.target.value) })}
          className="w-full h-1.5 bg-gray-200 rounded-full appearance-none cursor-pointer accent-blue-500"
        />
        <p className="text-xs text-gray-400">
          La marge autour du QR Code améliore la lisibilité. Minimum recommandé : 10px.
        </p>
      </div>

      {/* Taille de rendu */}
      <div className="space-y-1.5">
        <div className="flex justify-between">
          <label className="text-xs font-semibold text-gray-600">Taille d'aperçu</label>
          <span className="text-xs text-gray-400">{config.width}px</span>
        </div>
        <input
          type="range"
          min={150}
          max={500}
          step={10}
          value={config.width}
          onChange={(e) => update({ width: parseInt(e.target.value) })}
          className="w-full h-1.5 bg-gray-200 rounded-full appearance-none cursor-pointer accent-blue-500"
        />
      </div>

      {/* Info pérennité */}
      <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl space-y-1.5">
        <div className="flex items-center gap-2">
          <span className="text-emerald-600 font-bold text-sm">✓</span>
          <span className="text-xs font-semibold text-emerald-800">QR Code pérenne garanti</span>
        </div>
        <p className="text-xs text-emerald-700 leading-relaxed">
          Ce QR Code encode directement vos données — sans redirection, sans serveur.
          Il restera scannable dans 10, 20 ou 50 ans.
        </p>
        <p className="text-xs text-emerald-600 leading-relaxed">
          <strong>Note :</strong> si votre QR Code pointe vers une URL, sa pérennité dépend de la disponibilité de ce site.
        </p>
      </div>
    </div>
  );
}
