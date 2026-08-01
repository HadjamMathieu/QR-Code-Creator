import { motion } from 'framer-motion';
import type { QRType } from '../../types';

interface TypeOption {
  id: QRType;
  label: string;
  description: string;
  color: string;
  icon: React.ReactElement;
}

function IconURL() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/>
    </svg>
  );
}
function IconText() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
    </svg>
  );
}
function IconWifi() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"/>
    </svg>
  );
}
function IconEmail() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
    </svg>
  );
}
function IconPhone() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
    </svg>
  );
}
function IconSMS() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
    </svg>
  );
}
function IconVCard() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c0 1.306.834 2.418 2 2.83M19 12a4.002 4.002 0 00-3.5-3.97"/>
    </svg>
  );
}
function IconGeo() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
    </svg>
  );
}
function IconEvent() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
    </svg>
  );
}

import React from 'react';

const types: TypeOption[] = [
  { id: 'url',    label: 'URL',       description: 'Lien web',       color: '#3b82f6', icon: <IconURL /> },
  { id: 'text',   label: 'Texte',     description: 'Texte libre',    color: '#6b7280', icon: <IconText /> },
  { id: 'wifi',   label: 'Wi-Fi',     description: 'Réseau sans fil',color: '#0ea5e9', icon: <IconWifi /> },
  { id: 'email',  label: 'Email',     description: 'E-mail prérempli',color: '#f59e0b', icon: <IconEmail /> },
  { id: 'phone',  label: 'Tél.',      description: 'Appel direct',   color: '#10b981', icon: <IconPhone /> },
  { id: 'sms',    label: 'SMS',       description: 'Message texte',  color: '#8b5cf6', icon: <IconSMS /> },
  { id: 'vcard',  label: 'Contact',   description: 'Carte de visite',color: '#ec4899', icon: <IconVCard /> },
  { id: 'geo',    label: 'GPS',       description: 'Localisation',   color: '#ef4444', icon: <IconGeo /> },
  { id: 'event',  label: 'Agenda',    description: 'Événement',      color: '#f97316', icon: <IconEvent /> },
];

interface Props {
  value: QRType;
  onChange: (type: QRType) => void;
}

export function TypeSelector({ value, onChange }: Props) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Type de QR Code</label>
      <div className="grid grid-cols-3 gap-1.5">
        {types.map((type) => {
          const isActive = value === type.id;
          return (
            <motion.button
              key={type.id}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onChange(type.id)}
              className={`flex flex-col items-center gap-1.5 px-2 py-2.5 rounded-xl border transition-all duration-150 ${
                isActive
                  ? 'border-transparent shadow-sm'
                  : 'border-gray-100 bg-white text-gray-500 hover:border-gray-200 hover:bg-gray-50'
              }`}
              style={isActive ? {
                background: `${type.color}18`,
                borderColor: `${type.color}55`,
                color: type.color,
              } : {}}
            >
              <span style={isActive ? { color: type.color } : { color: '#9ca3af' }}>
                {type.icon}
              </span>
              <span className={`text-[10px] font-bold leading-none ${isActive ? '' : 'text-gray-500'}`}
                style={isActive ? { color: type.color } : {}}>
                {type.label}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Description du type actif */}
      {(() => {
        const active = types.find(t => t.id === value);
        if (!active) return null;
        return (
          <motion.div
            key={value}
            initial={{ opacity: 0, y: 2 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg"
            style={{ background: `${active.color}10` }}
          >
            <span style={{ color: active.color }}>{active.icon}</span>
            <div>
              <span className="text-xs font-semibold" style={{ color: active.color }}>{active.label}</span>
              <span className="text-xs text-gray-400 ml-1.5">— {active.description}</span>
            </div>
          </motion.div>
        );
      })()}
    </div>
  );
}
