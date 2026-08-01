import { useState } from 'react';
import type {
  QRType, QRContent, URLContent, TextContent, WiFiContent,
  EmailContent, PhoneContent, SMSContent, VCardContent, GeoContent, EventContent,
} from '../../types';

interface Props {
  type: QRType;
  content: QRContent;
  onChange: (content: QRContent) => void;
}

// Composants de base
function Input({ label, value, onChange, placeholder, type = 'text', hint, maxLength }: {
  label: string; value: string; onChange: (v: string) => void;
  placeholder?: string; type?: string; hint?: string; maxLength?: number;
}) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium text-gray-600">{label}</label>
        {maxLength && <span className={`text-[10px] tabular-nums ${value.length > maxLength * 0.9 ? 'text-amber-500' : 'text-gray-300'}`}>{value.length}/{maxLength}</span>}
      </div>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 placeholder-gray-300 transition-all"
      />
      {hint && <p className="text-[10px] text-gray-400 leading-snug">{hint}</p>}
    </div>
  );
}

function Textarea({ label, value, onChange, placeholder, rows = 3, maxLength }: {
  label: string; value: string; onChange: (v: string) => void;
  placeholder?: string; rows?: number; maxLength?: number;
}) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium text-gray-600">{label}</label>
        {maxLength && <span className={`text-[10px] tabular-nums ${value.length > maxLength * 0.9 ? 'text-amber-500' : 'text-gray-300'}`}>{value.length}/{maxLength}</span>}
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        maxLength={maxLength}
        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 placeholder-gray-300 transition-all resize-none"
      />
    </div>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center gap-2 cursor-pointer select-none">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative w-8 h-4 rounded-full transition-colors duration-200 focus:outline-none ${checked ? 'bg-blue-500' : 'bg-gray-200'}`}
      >
        <span className={`absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full shadow transition-transform duration-200 ${checked ? 'translate-x-4' : 'translate-x-0'}`} />
      </button>
      <span className="text-xs font-medium text-gray-600">{label}</span>
    </label>
  );
}

// Raccourcis URL populaires
const URL_SHORTCUTS = [
  { label: 'https://', value: 'https://' },
  { label: 'App Store', value: 'https://apps.apple.com/app/' },
  { label: 'Play Store', value: 'https://play.google.com/store/apps/details?id=' },
  { label: 'Maps', value: 'https://maps.google.com/?q=' },
  { label: 'YouTube', value: 'https://youtube.com/watch?v=' },
  { label: 'Instagram', value: 'https://instagram.com/' },
];

export function ContentForm({ type, content, onChange }: Props) {
  const update = (patch: Partial<QRContent>) => onChange({ ...content, ...patch } as QRContent);
  const [showPassword, setShowPassword] = useState(false);

  switch (type) {
    case 'url': {
      const c = content as URLContent;
      return (
        <div className="space-y-3">
          <div className="p-2.5 bg-blue-50 border border-blue-100 rounded-lg flex items-start gap-2">
            <svg className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            <p className="text-[11px] text-blue-700 leading-relaxed">Encodage direct — aucune redirection, QR Code pérenne.</p>
          </div>
          <Input label="URL" value={c.url} onChange={(v) => update({ url: v })} placeholder="https://monsite.fr" type="url" />
          {/* Raccourcis */}
          <div className="space-y-1">
            <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">Raccourcis</p>
            <div className="flex flex-wrap gap-1">
              {URL_SHORTCUTS.map((s) => (
                <button
                  key={s.label}
                  onClick={() => update({ url: s.value })}
                  className="px-2 py-0.5 text-[10px] font-medium bg-gray-100 hover:bg-blue-100 hover:text-blue-700 text-gray-500 rounded-md transition-colors"
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      );
    }

    case 'text': {
      const c = content as TextContent;
      return (
        <div className="space-y-2">
          <Textarea label="Texte" value={c.text} onChange={(v) => update({ text: v })} placeholder="Entrez votre texte…" rows={5} maxLength={500} />
          <div className="flex gap-1 flex-wrap">
            {['Bienvenue !', 'Merci de votre visite.', 'Contactez-nous :', 'Réservez maintenant :'].map((s) => (
              <button key={s} onClick={() => update({ text: s })} className="px-2 py-0.5 text-[10px] bg-gray-100 hover:bg-blue-50 hover:text-blue-600 text-gray-500 rounded-md transition-colors font-medium">
                {s}
              </button>
            ))}
          </div>
        </div>
      );
    }

    case 'wifi': {
      const c = content as WiFiContent;
      return (
        <div className="space-y-3">
          <Input label="Nom du réseau (SSID)" value={c.ssid} onChange={(v) => update({ ssid: v })} placeholder="MonWiFi" maxLength={32} />
          <div className="space-y-1">
            <label className="text-xs font-medium text-gray-600">Type de sécurité</label>
            <div className="flex gap-1.5">
              {([
                { value: 'WPA', label: 'WPA/WPA2', desc: 'Recommandé' },
                { value: 'WEP', label: 'WEP', desc: 'Ancien' },
                { value: 'nopass', label: 'Ouvert', desc: 'Sans mdp' },
              ] as { value: WiFiContent['security']; label: string; desc: string }[]).map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => update({ security: opt.value })}
                  className={`flex-1 py-1.5 text-[10px] font-semibold rounded-lg border transition-all ${
                    c.security === opt.value
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 text-gray-500 hover:border-gray-300'
                  }`}
                >
                  <div>{opt.label}</div>
                  <div className="font-normal opacity-60">{opt.desc}</div>
                </button>
              ))}
            </div>
          </div>
          {c.security !== 'nopass' && (
            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-600">Mot de passe</label>
              <div className="flex gap-2">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={c.password}
                  onChange={(e) => update({ password: e.target.value })}
                  placeholder="••••••••"
                  className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 placeholder-gray-300 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="px-2.5 py-2 border border-gray-200 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {showPassword
                      ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>
                      : <><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></>
                    }
                  </svg>
                </button>
              </div>
            </div>
          )}
          <Toggle label="Réseau caché (SSID masqué)" checked={c.hidden} onChange={(v) => update({ hidden: v })} />
        </div>
      );
    }

    case 'email': {
      const c = content as EmailContent;
      return (
        <div className="space-y-3">
          <Input label="Destinataire" value={c.to} onChange={(v) => update({ to: v })} placeholder="contact@exemple.fr" type="email" />
          <Input label="Objet" value={c.subject} onChange={(v) => update({ subject: v })} placeholder="Objet du message" maxLength={80} />
          <Textarea label="Message" value={c.body} onChange={(v) => update({ body: v })} placeholder="Votre message…" maxLength={300} />
        </div>
      );
    }

    case 'phone': {
      const c = content as PhoneContent;
      return (
        <div className="space-y-3">
          <Input label="Numéro de téléphone" value={c.phone} onChange={(v) => update({ phone: v })} placeholder="+33 6 00 00 00 00" type="tel" />
          <div className="flex gap-1 flex-wrap">
            {['+33', '+1', '+44', '+49', '+34', '+39'].map((prefix) => (
              <button key={prefix} onClick={() => update({ phone: prefix })} className="px-2 py-0.5 text-[10px] bg-gray-100 hover:bg-blue-50 hover:text-blue-600 text-gray-500 rounded-md transition-colors font-medium">
                {prefix}
              </button>
            ))}
          </div>
          <p className="text-[10px] text-gray-400">Le scan composera automatiquement ce numéro.</p>
        </div>
      );
    }

    case 'sms': {
      const c = content as SMSContent;
      return (
        <div className="space-y-3">
          <Input label="Numéro de téléphone" value={c.phone} onChange={(v) => update({ phone: v })} placeholder="+33 6 00 00 00 00" type="tel" />
          <Textarea label="Message pré-rempli" value={c.message} onChange={(v) => update({ message: v })} placeholder="Votre message SMS…" rows={3} maxLength={160} />
          <p className="text-[10px] text-gray-400">Limite SMS standard : 160 caractères.</p>
        </div>
      );
    }

    case 'vcard': {
      const c = content as VCardContent;
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <Input label="Prénom" value={c.firstName} onChange={(v) => update({ firstName: v })} placeholder="Jean" />
            <Input label="Nom" value={c.lastName} onChange={(v) => update({ lastName: v })} placeholder="Dupont" />
          </div>
          <Input label="Titre / Poste" value={c.title} onChange={(v) => update({ title: v })} placeholder="Directeur marketing" />
          <Input label="Entreprise" value={c.organization} onChange={(v) => update({ organization: v })} placeholder="Ma Société SAS" />
          <div className="grid grid-cols-2 gap-2">
            <Input label="Téléphone" value={c.phone} onChange={(v) => update({ phone: v })} placeholder="+33 6 00 00 00 00" type="tel" />
            <Input label="Email" value={c.email} onChange={(v) => update({ email: v })} placeholder="jean@exemple.fr" type="email" />
          </div>
          <Input label="Site web" value={c.website} onChange={(v) => update({ website: v })} placeholder="https://monsite.fr" />
          <Input label="Adresse" value={c.address} onChange={(v) => update({ address: v })} placeholder="1 rue de la Paix, Paris" />
          <div className="p-2.5 bg-emerald-50 border border-emerald-100 rounded-lg">
            <p className="text-[10px] text-emerald-700 leading-relaxed">
              Le scan ajoutera automatiquement ce contact dans le téléphone (format vCard 3.0).
            </p>
          </div>
        </div>
      );
    }

    case 'geo': {
      const c = content as GeoContent;
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <Input label="Latitude" value={c.latitude} onChange={(v) => update({ latitude: v })} placeholder="48.8566" />
            <Input label="Longitude" value={c.longitude} onChange={(v) => update({ longitude: v })} placeholder="2.3522" />
          </div>
          <Input label="Lieu (optionnel)" value={c.query} onChange={(v) => update({ query: v })} placeholder="Tour Eiffel, Paris" />
          {/* Lieux populaires */}
          <div className="space-y-1">
            <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">Lieux emblématiques</p>
            <div className="flex flex-wrap gap-1">
              {[
                { label: 'Tour Eiffel', lat: '48.8584', lng: '2.2945' },
                { label: 'Notre-Dame', lat: '48.8530', lng: '2.3499' },
                { label: 'Louvre', lat: '48.8606', lng: '2.3376' },
                { label: 'Sacré-Cœur', lat: '48.8867', lng: '2.3431' },
              ].map((p) => (
                <button
                  key={p.label}
                  onClick={() => update({ latitude: p.lat, longitude: p.lng, query: p.label } as Partial<GeoContent>)}
                  className="px-2 py-0.5 text-[10px] bg-gray-100 hover:bg-blue-50 hover:text-blue-600 text-gray-500 rounded-md transition-colors font-medium"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
          <p className="text-[10px] text-gray-400">Ouvre directement l'application Maps sur le téléphone.</p>
        </div>
      );
    }

    case 'event': {
      const c = content as EventContent;
      return (
        <div className="space-y-3">
          <Input label="Titre de l'événement" value={c.title} onChange={(v) => update({ title: v })} placeholder="Réunion annuelle" maxLength={80} />
          <Input label="Lieu" value={c.location} onChange={(v) => update({ location: v })} placeholder="Salle de conférence A" />
          <Textarea label="Description" value={c.description} onChange={(v) => update({ description: v })} placeholder="Détails de l'événement…" rows={2} maxLength={200} />
          <Toggle label="Journée entière" checked={c.allDay} onChange={(v) => update({ allDay: v })} />
          <div className="grid grid-cols-2 gap-2">
            <Input label="Date début" value={c.startDate} onChange={(v) => update({ startDate: v })} type="date" />
            {!c.allDay && <Input label="Heure début" value={c.startTime} onChange={(v) => update({ startTime: v })} type="time" />}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Input label="Date fin" value={c.endDate} onChange={(v) => update({ endDate: v })} type="date" />
            {!c.allDay && <Input label="Heure fin" value={c.endTime} onChange={(v) => update({ endTime: v })} type="time" />}
          </div>
          <p className="text-[10px] text-gray-400">Format iCalendar (vEvent) — compatible iOS, Android, Google Calendar.</p>
        </div>
      );
    }

    default:
      return null;
  }
}
