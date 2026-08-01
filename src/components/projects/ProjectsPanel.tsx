import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { v4 as uuidv4 } from 'uuid';
import type { QRProject, QRConfig } from '../../types';
import { defaultConfig } from '../../utils/defaults';
import {
  getAllProjects, saveProject, deleteProject,
  exportProjectToJSON, importProjectFromJSON,
} from '../../utils/db';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  currentConfig: QRConfig;
  currentName: string;
  currentProjectId: string;
  onLoadProject: (project: QRProject) => void;
}

function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'À l\'instant';
  if (minutes < 60) return `Il y a ${minutes} min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `Il y a ${hours}h`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `Il y a ${days}j`;
  return new Date(ts).toLocaleDateString('fr-FR');
}

/**
 * Migre un projet ancien vers la structure actuelle en appliquant
 * les valeurs par défaut pour les champs manquants.
 */
function migrateProject(project: QRProject): QRProject {
  const df = defaultConfig;
  return {
    ...project,
    config: {
      ...df,
      ...project.config,
      frame: {
        ...df.frame,
        ...project.config.frame,
        fontSize: project.config.frame?.fontSize ?? df.frame.fontSize,
        borderWidth: project.config.frame?.borderWidth ?? df.frame.borderWidth,
        borderRadius: project.config.frame?.borderRadius ?? df.frame.borderRadius,
        shadow: project.config.frame?.shadow ?? df.frame.shadow,
        backgroundColor: project.config.frame?.backgroundColor ?? project.config.frame?.color ?? df.frame.backgroundColor,
        textColor: project.config.frame?.textColor ?? df.frame.textColor,
        text: project.config.frame?.text ?? df.frame.text,
        color: project.config.frame?.color ?? df.frame.color,
      },
      logo: { ...df.logo, ...project.config.logo },
      colors: { ...df.colors, ...project.config.colors },
      shape: { ...df.shape, ...project.config.shape },
      advanced: { ...df.advanced, ...project.config.advanced },
    },
  };
}

export function ProjectsPanel({
  isOpen, onClose, currentConfig, currentName, currentProjectId, onLoadProject,
}: Props) {
  const [projects, setProjects] = useState<QRProject[]>([]);
  const [loading, setLoading] = useState(false);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const [saveMsg, setSaveMsg] = useState('');
  const importRef = useRef<HTMLInputElement>(null);

  const load = async () => {
    setLoading(true);
    try {
      const list = await getAllProjects();
      setProjects(list);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) load();
  }, [isOpen]);

  const flash = (msg: string) => {
    setSaveMsg(msg);
    setTimeout(() => setSaveMsg(''), 2500);
  };

  /** Sauvegarde le projet courant avec son ID (upsert) */
  const handleSaveCurrent = async () => {
    const project: QRProject = {
      id: currentProjectId,
      name: currentName,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      config: currentConfig,
    };
    await saveProject(project);
    await load();
    flash('Projet sauvegardé !');
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Supprimer ce projet définitivement ?')) return;
    await deleteProject(id);
    await load();
  };

  const handleDuplicate = async (project: QRProject) => {
    const dup: QRProject = {
      ...project,
      id: uuidv4(),
      name: `${project.name} (copie)`,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    await saveProject(dup);
    await load();
    flash('Projet dupliqué !');
  };

  const handleRename = async (project: QRProject) => {
    const newName = renameValue.trim() || project.name;
    const updated: QRProject = { ...project, name: newName, updatedAt: Date.now() };
    await saveProject(updated);
    setRenamingId(null);
    await load();
  };

  const handleExport = (project: QRProject) => exportProjectToJSON(project);

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const raw = await importProjectFromJSON(file);
      const project = migrateProject({ ...raw, id: uuidv4(), updatedAt: Date.now() });
      await saveProject(project);
      await load();
      flash('Projet importé avec succès !');
    } catch (err) {
      alert((err as Error).message);
    }
    e.target.value = '';
  };

  const handleLoad = (project: QRProject) => {
    onLoadProject(migrateProject(project));
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="relative ml-auto w-full max-w-md bg-white h-full flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Mes créations</h2>
                <p className="text-xs text-gray-500">
                  {projects.length} projet{projects.length !== 1 ? 's' : ''} · stockés localement
                </p>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-500"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Actions */}
            <div className="px-5 py-3 border-b border-gray-100 space-y-2">
              <div className="flex gap-2">
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={handleSaveCurrent}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                  </svg>
                  Sauvegarder l'actuel
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={() => importRef.current?.click()}
                  className="flex items-center justify-center gap-1.5 px-3 py-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  Importer JSON
                </motion.button>
                <input ref={importRef} type="file" accept=".json" onChange={handleImport} className="hidden" />
              </div>
              {saveMsg && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-xs text-emerald-600 font-medium text-center"
                >
                  ✓ {saveMsg}
                </motion.p>
              )}
            </div>

            {/* Liste */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {loading ? (
                <div className="flex items-center justify-center h-32">
                  <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                </div>
              ) : projects.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-40 gap-3 text-gray-400">
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                  <p className="text-sm text-center">
                    Aucun projet sauvegardé.<br />
                    Cliquez sur "Sauvegarder l'actuel".
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {projects.map((project) => (
                    <motion.div
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className={`border rounded-xl bg-white transition-all overflow-hidden ${
                        project.id === currentProjectId
                          ? 'border-blue-300 bg-blue-50/40'
                          : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                      }`}
                    >
                      <div className="p-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1 min-w-0">
                            {renamingId === project.id ? (
                              <input
                                autoFocus
                                value={renameValue}
                                onChange={(e) => setRenameValue(e.target.value)}
                                onBlur={() => handleRename(project)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') handleRename(project);
                                  if (e.key === 'Escape') setRenamingId(null);
                                }}
                                className="w-full text-sm font-semibold text-gray-900 border-b border-blue-500 bg-transparent focus:outline-none"
                              />
                            ) : (
                              <p className="text-sm font-semibold text-gray-900 truncate">
                                {project.name}
                                {project.id === currentProjectId && (
                                  <span className="ml-2 text-[10px] font-medium text-blue-600 bg-blue-100 px-1.5 py-0.5 rounded-full">actuel</span>
                                )}
                              </p>
                            )}
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-xs text-gray-400">{timeAgo(project.updatedAt)}</span>
                              <span className="text-gray-300">·</span>
                              <span className="text-xs text-gray-400 capitalize">{project.config.type}</span>
                            </div>
                          </div>

                          <button
                            onClick={() => handleLoad(project)}
                            className="shrink-0 px-2.5 py-1 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-medium rounded-lg transition-colors"
                          >
                            Charger
                          </button>
                        </div>

                        <div className="flex gap-1 mt-2 flex-wrap">
                          <button
                            onClick={() => { setRenamingId(project.id); setRenameValue(project.name); }}
                            className="flex items-center gap-1 px-2 py-1 text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
                          >
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                            </svg>
                            Renommer
                          </button>
                          <button
                            onClick={() => handleDuplicate(project)}
                            className="flex items-center gap-1 px-2 py-1 text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
                          >
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                            Dupliquer
                          </button>
                          <button
                            onClick={() => handleExport(project)}
                            className="flex items-center gap-1 px-2 py-1 text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
                          >
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                            Export JSON
                          </button>
                          <button
                            onClick={() => handleDelete(project.id)}
                            className="flex items-center gap-1 px-2 py-1 text-xs text-red-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors ml-auto"
                          >
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                            Supprimer
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-5 py-3 border-t border-gray-100">
              <p className="text-[11px] text-gray-400 text-center leading-relaxed">
                Données stockées uniquement sur votre appareil (IndexedDB).<br />
                Aucune donnée n'est transmise sur Internet.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
