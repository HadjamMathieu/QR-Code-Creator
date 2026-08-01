import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { v4 as uuidv4 } from 'uuid';
import type { QRConfig, QRProject } from './types';
import { defaultConfig } from './utils/defaults';
import { saveProject } from './utils/db';
import { LeftPanel } from './components/left/LeftPanel';
import { RightPanel } from './components/right/RightPanel';
import { ProjectsPanel } from './components/projects/ProjectsPanel';

export default function App() {
  const [config, setConfig] = useState<QRConfig>(defaultConfig);
  const [projectName, setProjectName] = useState('Mon QR Code');
  const [projectId, setProjectId] = useState<string>(uuidv4());
  const [showProjects, setShowProjects] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [showMobilePreview, setShowMobilePreview] = useState(false);

  const handleSave = useCallback(async () => {
    setIsSaving(true);
    try {
      const project: QRProject = {
        id: projectId,
        name: projectName,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        config,
      };
      await saveProject(project);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
    } finally {
      setIsSaving(false);
    }
  }, [config, projectId, projectName]);

  const handleReset = () => {
    if (confirm('Réinitialiser le QR Code ? Les modifications non sauvegardées seront perdues.')) {
      setConfig(defaultConfig);
      setProjectName('Mon QR Code');
      setProjectId(uuidv4());
    }
  };

  const handleLoadProject = (project: QRProject) => {
    setConfig(project.config);
    setProjectName(project.name);
    setProjectId(project.id);
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb] flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center shadow-sm shadow-blue-200">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3 3h7v7H3V3zm2 2v3h3V5H5zm1 1h1v1H6V6zM13 3h7v7h-7V3zm2 2v3h3V5h-3zm1 1h1v1h-1V6zM3 13h7v7H3v-7zm2 2v3h3v-3H5zm1 1h1v1H6v-1zM17 13h-2v2h2v2h-2v2h2v-2h2v2h2v-2h-2v-2h2v-2h-2v-2h-2v2zm-2 0v-2h-2v2h2z"/>
              </svg>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-bold text-gray-900 tracking-tight">QR Studio</span>
              <span className="hidden sm:inline text-xs text-gray-400 font-medium">Générateur professionnel</span>
            </div>
          </div>

          {/* Center */}
          <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 border border-emerald-200 rounded-full">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-xs text-emerald-700 font-medium">100% local · Aucune donnée transmise</span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <AnimatePresence>
              {saveSuccess && (
                <motion.span
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 8 }}
                  className="text-xs text-emerald-600 font-semibold hidden sm:inline"
                >
                  Sauvegardé !
                </motion.span>
              )}
            </AnimatePresence>
            {/* Mobile toggle */}
            <button
              onClick={() => setShowMobilePreview(!showMobilePreview)}
              className="sm:hidden flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white text-xs font-semibold rounded-lg shadow-sm"
            >
              {showMobilePreview ? 'Options' : 'Aperçu'}
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-screen-xl mx-auto w-full px-4 sm:px-6 py-4 sm:py-6">
        <div className="flex gap-4 lg:gap-5" style={{ height: 'calc(100vh - 7.5rem)' }}>

          {/* Panneau gauche */}
          <div
            className={`${showMobilePreview ? 'hidden' : 'flex'} sm:flex flex-col bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden`}
            style={{ width: '360px', minWidth: '300px', flexShrink: 0 }}
          >
            <LeftPanel config={config} onChange={setConfig} />
          </div>

          {/* Panneau droit */}
          <div
            className={`${showMobilePreview ? 'flex' : 'hidden'} sm:flex flex-col flex-1 min-w-0 bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden`}
          >
            <RightPanel
              config={config}
              projectName={projectName}
              onNameChange={setProjectName}
              onSave={handleSave}
              onReset={handleReset}
              onOpenProjects={() => setShowProjects(true)}
              isSaving={isSaving}
            />
          </div>
        </div>
      </main>

      {/* Panel projets */}
      <ProjectsPanel
        isOpen={showProjects}
        onClose={() => setShowProjects(false)}
        currentConfig={config}
        currentName={projectName}
        currentProjectId={projectId}
        onLoadProject={handleLoadProject}
      />
    </div>
  );
}
