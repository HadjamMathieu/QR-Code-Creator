import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { QRConfig, QRType, QRContent } from '../../types';
import { TypeSelector } from './TypeSelector';
import { ContentForm } from './ContentForm';
import { FrameSelector } from './FrameSelector';
import { LogoUploader } from './LogoUploader';
import { ShapeSelector } from './ShapeSelector';
import { ColorPicker } from './ColorPicker';
import { AdvancedOptions } from './AdvancedOptions';
import { StylePresets } from './StylePresets';
import { getDefaultContent } from '../../utils/qrContent';

interface Section {
  id: string;
  label: string;
  icon: React.ReactElement;
  badge?: string;
}

function IconContent() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
    </svg>
  );
}
function IconFrame() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 5a1 1 0 011-1h4a1 1 0 010 2H6v3a1 1 0 01-2 0V5zm14 0a1 1 0 00-1-1h-4a1 1 0 000 2h3v3a1 1 0 002 0V5zM4 19a1 1 0 001 1h4a1 1 0 000-2H6v-3a1 1 0 00-2 0v4zm14 0a1 1 0 01-1 1h-4a1 1 0 010-2h3v-3a1 1 0 012 0v4z"/>
    </svg>
  );
}
function IconLogo() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
    </svg>
  );
}
function IconShape() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="3" y="3" width="7" height="7" rx="1" strokeWidth={1.8}/>
      <rect x="14" y="3" width="7" height="7" rx="3.5" strokeWidth={1.8}/>
      <rect x="3" y="14" width="7" height="7" rx="3.5" strokeWidth={1.8}/>
      <rect x="14" y="14" width="7" height="7" rx="1" strokeWidth={1.8}/>
    </svg>
  );
}
function IconColors() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/>
    </svg>
  );
}
function IconPresets() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 3l14 9-14 9V3z"/>
    </svg>
  );
}
function IconAdvanced() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
    </svg>
  );
}

import React from 'react';

const SECTIONS: Section[] = [
  { id: 'type',     label: 'Contenu',   icon: <IconContent /> },
  { id: 'presets',  label: 'Styles',    icon: <IconPresets />, badge: 'NEW' },
  { id: 'frame',    label: 'Cadre',     icon: <IconFrame /> },
  { id: 'logo',     label: 'Logo',      icon: <IconLogo /> },
  { id: 'shape',    label: 'Modules',   icon: <IconShape /> },
  { id: 'colors',   label: 'Couleurs',  icon: <IconColors /> },
  { id: 'advanced', label: 'Avancé',    icon: <IconAdvanced /> },
];

interface Props {
  config: QRConfig;
  onChange: (config: QRConfig) => void;
}

function SectionHeader({ section, isOpen, onClick }: {
  section: Section; isOpen: boolean; onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between px-4 py-3 transition-colors ${isOpen ? 'bg-blue-50/50' : 'hover:bg-gray-50'}`}
    >
      <div className="flex items-center gap-2.5">
        <span className={`transition-colors ${isOpen ? 'text-blue-600' : 'text-gray-400'}`}>
          {section.icon}
        </span>
        <span className={`text-sm font-semibold transition-colors ${isOpen ? 'text-blue-700' : 'text-gray-700'}`}>
          {section.label}
        </span>
        {section.badge && (
          <span className="text-[9px] font-bold px-1.5 py-0.5 bg-blue-100 text-blue-600 rounded-full leading-none">{section.badge}</span>
        )}
      </div>
      <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
        <svg className={`w-4 h-4 transition-colors ${isOpen ? 'text-blue-400' : 'text-gray-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </motion.div>
    </button>
  );
}

export function LeftPanel({ config, onChange }: Props) {
  const [openSection, setOpenSection] = useState<string>('type');

  const toggle = (id: string) => setOpenSection(openSection === id ? '' : id);

  const handleTypeChange = (type: QRType) => {
    onChange({ ...config, type, content: getDefaultContent(type) });
  };

  const handleContentChange = (content: QRContent) => {
    onChange({ ...config, content });
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-5 py-4 border-b border-gray-100 bg-white">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-blue-500" />
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Personnalisation</h2>
        </div>
        <p className="text-xs text-gray-400 mt-1">Configurez votre QR Code en temps réel</p>
      </div>

      {/* Sections accordéon */}
      <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
        {SECTIONS.map((section) => (
          <div key={section.id}>
            <SectionHeader
              section={section}
              isOpen={openSection === section.id}
              onClick={() => toggle(section.id)}
            />
            <AnimatePresence initial={false}>
              {openSection === section.id && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-5 pt-2">
                    {section.id === 'type' && (
                      <div className="space-y-4">
                        <TypeSelector value={config.type} onChange={handleTypeChange} />
                        <div className="pt-1">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">
                            Contenu
                          </label>
                          <ContentForm
                            type={config.type}
                            content={config.content}
                            onChange={handleContentChange}
                          />
                        </div>
                      </div>
                    )}
                    {section.id === 'presets' && (
                      <StylePresets config={config} onChange={onChange} />
                    )}
                    {section.id === 'frame' && (
                      <FrameSelector
                        config={config.frame}
                        onChange={(frame) => onChange({ ...config, frame })}
                      />
                    )}
                    {section.id === 'logo' && (
                      <LogoUploader
                        config={config.logo}
                        onChange={(logo) => onChange({ ...config, logo })}
                      />
                    )}
                    {section.id === 'shape' && (
                      <ShapeSelector
                        config={config.shape}
                        onChange={(shape) => onChange({ ...config, shape })}
                      />
                    )}
                    {section.id === 'colors' && (
                      <ColorPicker
                        config={config.colors}
                        onChange={(colors) => onChange({ ...config, colors })}
                      />
                    )}
                    {section.id === 'advanced' && (
                      <AdvancedOptions
                        config={config.advanced}
                        onChange={(advanced) => onChange({ ...config, advanced })}
                      />
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
