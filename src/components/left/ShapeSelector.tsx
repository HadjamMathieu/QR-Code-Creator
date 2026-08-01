import React from 'react';
import { motion } from 'framer-motion';
import type { ShapeConfig, DotType, CornerSquareType } from '../../types';

interface ShapeOption {
  id: DotType;
  label: string;
  preview: React.ReactElement;
}

const DOT_SHAPES: ShapeOption[] = [
  {
    id: 'square',
    label: 'Carré',
    preview: (
      <div className="grid grid-cols-3 gap-0.5 w-9 h-9">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="bg-current rounded-none" />
        ))}
      </div>
    ),
  },
  {
    id: 'rounded',
    label: 'Arrondi',
    preview: (
      <div className="grid grid-cols-3 gap-0.5 w-9 h-9">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="bg-current rounded-sm" />
        ))}
      </div>
    ),
  },
  {
    id: 'dots',
    label: 'Points',
    preview: (
      <div className="grid grid-cols-3 gap-0.5 w-9 h-9">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="bg-current rounded-full" />
        ))}
      </div>
    ),
  },
  {
    id: 'classy',
    label: 'Classy',
    preview: (
      <div className="grid grid-cols-3 gap-0.5 w-9 h-9">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className={`bg-current ${i % 2 === 0 ? 'rounded-tl-full' : 'rounded-br-full'}`} />
        ))}
      </div>
    ),
  },
  {
    id: 'classy-rounded',
    label: 'Classy+',
    preview: (
      <div className="grid grid-cols-3 gap-0.5 w-9 h-9">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className={`bg-current ${i % 2 === 0 ? 'rounded-tl-full rounded-br-full' : 'rounded-tr-full rounded-bl-full'}`} />
        ))}
      </div>
    ),
  },
  {
    id: 'extra-rounded',
    label: 'Ultra',
    preview: (
      <div className="grid grid-cols-3 gap-0.5 w-9 h-9">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="bg-current rounded-xl" />
        ))}
      </div>
    ),
  },
];

interface CornerOption {
  id: CornerSquareType;
  label: string;
  preview: React.ReactElement;
}

const CORNER_SHAPES: CornerOption[] = [
  {
    id: 'square',
    label: 'Carré',
    preview: (
      <div className="w-8 h-8 border-2 border-current">
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-4 h-4 bg-current" />
        </div>
      </div>
    ),
  },
  {
    id: 'extra-rounded',
    label: 'Arrondi',
    preview: (
      <div className="w-8 h-8 border-2 border-current rounded-xl">
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-4 h-4 bg-current rounded-lg" />
        </div>
      </div>
    ),
  },
  {
    id: 'dot',
    label: 'Cercle',
    preview: (
      <div className="w-8 h-8 border-2 border-current rounded-full">
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-4 h-4 bg-current rounded-full" />
        </div>
      </div>
    ),
  },
];

interface Props {
  config: ShapeConfig;
  onChange: (config: ShapeConfig) => void;
}

export function ShapeSelector({ config, onChange }: Props) {
  const update = (patch: Partial<ShapeConfig>) => onChange({ ...config, ...patch });

  return (
    <div className="space-y-5">
      {/* Modules */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Modules
        </label>
        <div className="grid grid-cols-3 gap-2">
          {DOT_SHAPES.map((shape) => (
            <motion.button
              key={shape.id}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => update({ dotType: shape.id })}
              className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all ${
                config.dotType === shape.id
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300'
              }`}
            >
              {shape.preview}
              <span className="text-[10px] font-medium">{shape.label}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Coins */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Marqueurs de coin
        </label>
        <div className="grid grid-cols-3 gap-2">
          {CORNER_SHAPES.map((shape) => (
            <motion.button
              key={shape.id}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => update({ cornerSquareType: shape.id, cornerDotType: shape.id === 'dot' ? 'dot' : 'square' })}
              className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all ${
                config.cornerSquareType === shape.id
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300'
              }`}
            >
              {shape.preview}
              <span className="text-[10px] font-medium">{shape.label}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
