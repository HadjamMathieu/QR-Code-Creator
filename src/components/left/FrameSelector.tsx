import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { FrameConfig, FrameType } from '../../types';

interface FrameOption {
  id: FrameType;
  label: string;
  preview: React.ReactElement;
}

const PC = '#1e293b';
const PB = '#3b82f6';
const PG = '#10b981';
const PW = '#ffffff';
const QR_COLOR = '#1e293b';

const QRBlock = ({ size = 28, bg = PW }: { size?: number; bg?: string }) => (
  <svg width={size} height={size} viewBox="0 0 10 10" fill="none" style={{ background: bg }}>
    <rect x="0" y="0" width="3" height="3" fill={QR_COLOR}/>
    <rect x="0.5" y="0.5" width="2" height="2" fill={bg}/>
    <rect x="1" y="1" width="1" height="1" fill={QR_COLOR}/>
    <rect x="7" y="0" width="3" height="3" fill={QR_COLOR}/>
    <rect x="7.5" y="0.5" width="2" height="2" fill={bg}/>
    <rect x="8" y="1" width="1" height="1" fill={QR_COLOR}/>
    <rect x="0" y="7" width="3" height="3" fill={QR_COLOR}/>
    <rect x="0.5" y="7.5" width="2" height="2" fill={bg}/>
    <rect x="1" y="8" width="1" height="1" fill={QR_COLOR}/>
    <rect x="4" y="0" width="1" height="1" fill={QR_COLOR}/>
    <rect x="6" y="0" width="1" height="1" fill={QR_COLOR}/>
    <rect x="4" y="2" width="2" height="1" fill={QR_COLOR}/>
    <rect x="3" y="3" width="1" height="1" fill={QR_COLOR}/>
    <rect x="5" y="3" width="1" height="1" fill={QR_COLOR}/>
    <rect x="3" y="4" width="4" height="1" fill={QR_COLOR}/>
    <rect x="4" y="6" width="1" height="1" fill={QR_COLOR}/>
    <rect x="6" y="5" width="1" height="2" fill={QR_COLOR}/>
    <rect x="8" y="4" width="2" height="1" fill={QR_COLOR}/>
    <rect x="4" y="8" width="2" height="1" fill={QR_COLOR}/>
    <rect x="7" y="7" width="3" height="1" fill={QR_COLOR}/>
    <rect x="8" y="8" width="1" height="2" fill={QR_COLOR}/>
  </svg>
);

const T = ({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) => (
  <span style={{ fontSize: 5.5, fontWeight: 700, letterSpacing: '0.08em', fontFamily: 'system-ui', ...style }}>{children}</span>
);

const FRAME_OPTIONS: FrameOption[] = [
  {
    id: 'none',
    label: 'Aucun',
    preview: (
      <div style={{ display: 'inline-flex', padding: 5, background: '#f8fafc', border: '1.5px dashed #cbd5e1', borderRadius: 5 }}>
        <QRBlock />
      </div>
    ),
  },
  {
    id: 'simple',
    label: 'Simple',
    preview: (
      <div style={{ display: 'inline-flex', flexDirection: 'column', border: `2px solid ${PC}`, borderRadius: 4, overflow: 'hidden' }}>
        <div style={{ background: PW, padding: '4px 4px 2px' }}><QRBlock /></div>
        <div style={{ background: PC, padding: '3px 6px', textAlign: 'center' }}>
          <T style={{ color: PW }}>SCAN ME</T>
        </div>
      </div>
    ),
  },
  {
    id: 'modern',
    label: 'Moderne',
    preview: (
      <div style={{ display: 'inline-flex', flexDirection: 'column', background: PC, borderRadius: 8, overflow: 'hidden' }}>
        <div style={{ padding: '3px 6px 1px', textAlign: 'center' }}>
          <T style={{ color: PW, opacity: 0.8 }}>SCAN ME</T>
        </div>
        <div style={{ margin: '2px 4px 4px', background: PW, borderRadius: 4, padding: '3px 3px 2px' }}>
          <QRBlock />
        </div>
      </div>
    ),
  },
  {
    id: 'rounded',
    label: 'Arrondi',
    preview: (
      <div style={{ display: 'inline-flex', flexDirection: 'column', border: `2px solid ${PC}`, borderRadius: 14, overflow: 'hidden' }}>
        <div style={{ background: PW, padding: '5px 5px 2px' }}><QRBlock /></div>
        <div style={{ background: PC, padding: '3px 8px', textAlign: 'center' }}>
          <T style={{ color: PW }}>SCAN</T>
        </div>
      </div>
    ),
  },
  {
    id: 'scan-me',
    label: 'Pill',
    preview: (
      <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
        <div style={{ border: `2px solid ${PC}`, borderRadius: 5, padding: '3px 3px 2px', background: PW }}>
          <QRBlock />
        </div>
        <div style={{ background: PC, borderRadius: 999, padding: '2px 8px' }}>
          <T style={{ color: PW }}>SCAN ME</T>
        </div>
      </div>
    ),
  },
  {
    id: 'arrow',
    label: 'Flèche',
    preview: (
      <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
        <div style={{ border: `2px solid ${PC}`, borderRadius: 5, padding: '3px 3px 2px', background: PW }}>
          <QRBlock />
        </div>
        <T style={{ color: PC }}>SCAN</T>
        <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
          <path d="M7 0v7M3 4l4 4 4-4" stroke={PC} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    ),
  },
  {
    id: 'badge',
    label: 'Badge',
    preview: (
      <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
        <div style={{ border: `2px solid ${PC}`, borderRadius: 5, padding: '3px 3px 2px', background: PW }}>
          <QRBlock />
        </div>
        <div style={{ background: PB, borderRadius: 999, padding: '2px 7px', display: 'flex', alignItems: 'center', gap: 2 }}>
          <svg width="6" height="6" viewBox="0 0 24 24" fill="none" stroke={PW} strokeWidth="2.5" strokeLinecap="round">
            <path d="M3 7V5a2 2 0 012-2h2M17 3h2a2 2 0 012 2v2M21 17v2a2 2 0 01-2 2h-2M7 21H5a2 2 0 01-2-2v-2"/><line x1="8" y1="12" x2="16" y2="12"/>
          </svg>
          <T style={{ color: PW }}>SCAN</T>
        </div>
      </div>
    ),
  },
  {
    id: 'minimal',
    label: 'Minimal',
    preview: (
      <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'stretch', gap: 4 }}>
        <div style={{ height: 2, background: PC, borderRadius: 1 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <T style={{ color: PC, writingMode: 'vertical-rl', transform: 'rotate(180deg)', opacity: 0.6 }}>SCAN</T>
          <div style={{ background: PW, padding: 2 }}><QRBlock size={24} /></div>
        </div>
        <div style={{ height: 2, background: PC, borderRadius: 1 }} />
      </div>
    ),
  },
  {
    id: 'promo',
    label: 'Promo',
    preview: (
      <div style={{ display: 'inline-flex', flexDirection: 'column', background: PB, borderRadius: 8, overflow: 'hidden' }}>
        <div style={{ padding: '4px 6px 2px', textAlign: 'center' }}>
          <T style={{ color: PW }}>SCAN ME</T>
          <div style={{ height: 1, background: 'rgba(255,255,255,0.3)', borderRadius: 1, margin: '2px 0 0' }} />
        </div>
        <div style={{ margin: '0 4px 4px', background: PW, borderRadius: 4, padding: '3px 3px 2px' }}>
          <QRBlock />
        </div>
      </div>
    ),
  },
  {
    id: 'double',
    label: 'Double',
    preview: (
      <div style={{ display: 'inline-flex', padding: 3, border: `2px solid ${PC}`, borderRadius: 6, background: PW }}>
        <div style={{ display: 'inline-flex', padding: 2, border: `1.5px solid ${PC}`, borderRadius: 3, background: PW }}>
          <QRBlock size={22} />
        </div>
      </div>
    ),
  },
  {
    id: 'ribbon',
    label: 'Ruban',
    preview: (
      <div style={{ display: 'inline-flex', flexDirection: 'column', position: 'relative', marginTop: 10 }}>
        <div style={{ border: `2px solid ${PC}`, borderRadius: 5, overflow: 'hidden', background: PW }}>
          <div style={{ padding: '8px 4px 2px', background: PW }}><QRBlock /></div>
        </div>
        <div style={{ position: 'absolute', top: -9, left: '50%', transform: 'translateX(-50%)', background: PC, padding: '2px 8px', borderRadius: '3px 3px 0 0', whiteSpace: 'nowrap' }}>
          <T style={{ color: PW }}>SCAN ME</T>
        </div>
      </div>
    ),
  },
  {
    id: 'ticket',
    label: 'Ticket',
    preview: (
      <div style={{ display: 'inline-flex', flexDirection: 'row', borderRadius: 5, overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.12)' }}>
        <div style={{ background: PC, width: 14, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2px 0', borderRight: '1.5px dashed rgba(255,255,255,0.3)' }}>
          <T style={{ color: PW, writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>SCAN</T>
        </div>
        <div style={{ background: PW, padding: '4px 4px 3px' }}><QRBlock size={24} /></div>
      </div>
    ),
  },
  {
    id: 'corner-marks',
    label: 'Coins',
    preview: (
      <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
        <div style={{ position: 'relative', padding: 6 }}>
          {[
            { top: 0, left: 0, borderTop: `2px solid ${PC}`, borderLeft: `2px solid ${PC}` },
            { top: 0, right: 0, borderTop: `2px solid ${PC}`, borderRight: `2px solid ${PC}` },
            { bottom: 0, left: 0, borderBottom: `2px solid ${PC}`, borderLeft: `2px solid ${PC}` },
            { bottom: 0, right: 0, borderBottom: `2px solid ${PC}`, borderRight: `2px solid ${PC}` },
          ].map((s, i) => <div key={i} style={{ position: 'absolute', width: 8, height: 8, ...s }} />)}
          <QRBlock size={24} />
        </div>
        <T style={{ color: PC }}>SCAN ME</T>
      </div>
    ),
  },
  {
    id: 'speech-bubble',
    label: 'Bulle',
    preview: (
      <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ position: 'relative', background: PC, borderRadius: 5, padding: '2px 8px', marginBottom: 7 }}>
          <T style={{ color: PW }}>SCAN ME</T>
          <div style={{ position: 'absolute', bottom: -5, left: '50%', transform: 'translateX(-50%)', width: 0, height: 0, borderLeft: '4px solid transparent', borderRight: '4px solid transparent', borderTop: `5px solid ${PC}` }} />
        </div>
        <div style={{ border: `2px solid ${PC}`, borderRadius: 4, overflow: 'hidden', background: PW, padding: '3px 3px 2px' }}>
          <QRBlock size={24} />
        </div>
      </div>
    ),
  },
  {
    id: 'neon',
    label: 'Néon',
    preview: (
      <div style={{ display: 'inline-flex', flexDirection: 'column', background: '#0d0d0d', borderRadius: 8, overflow: 'hidden', border: `1.5px solid ${PB}`, boxShadow: `0 0 8px ${PB}88` }}>
        <div style={{ margin: '4px 4px 2px', background: '#fff', borderRadius: 3, padding: '2px 2px 1px' }}>
          <QRBlock size={24} />
        </div>
        <div style={{ padding: '2px 5px 4px', textAlign: 'center' }}>
          <T style={{ color: PB, textShadow: `0 0 5px ${PB}` }}>NEON</T>
        </div>
      </div>
    ),
  },
  {
    id: 'polaroid',
    label: 'Polaroid',
    preview: (
      <div style={{ display: 'inline-flex', flexDirection: 'column', background: '#fdfdfd', padding: '4px 4px 14px', boxShadow: '0 2px 8px rgba(0,0,0,0.14)', outline: '1px solid #e8e8e8' }}>
        <div style={{ background: '#f0f0f0', padding: 2 }}><QRBlock size={24} /></div>
        <div style={{ marginTop: 3, textAlign: 'center' }}>
          <T style={{ color: '#666', fontWeight: 400, fontStyle: 'italic' }}>souvenir</T>
        </div>
      </div>
    ),
  },
  {
    id: 'stamp',
    label: 'Tampon',
    preview: (
      <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', background: '#fdfdfd', padding: '4px 6px', border: `2px dashed ${PC}`, gap: 2 }}>
        <T style={{ color: PC, letterSpacing: '0.15em' }}>SCAN ME</T>
        <div style={{ width: '100%', height: 1, background: `${PC}44`, borderStyle: 'dashed' }} />
        <QRBlock size={22} />
        <T style={{ color: PC, opacity: 0.4 }}>★ ★ ★</T>
      </div>
    ),
  },
  {
    id: 'woodmark',
    label: 'Bois',
    preview: (
      <div style={{ display: 'inline-flex', flexDirection: 'column', background: PC, borderRadius: 5, overflow: 'hidden', border: `2px solid ${PC}` }}>
        <div style={{ height: 4, background: `repeating-linear-gradient(90deg, ${PW}11 0,${PW}22 1px,${PW}08 2px,${PW}1a 3px,${PW}11 4px)` }} />
        <div style={{ padding: '2px 5px 1px', textAlign: 'center' }}><T style={{ color: PW, letterSpacing: '0.1em' }}>SCAN</T></div>
        <div style={{ margin: '2px 4px 2px', background: PW, borderRadius: 3, padding: '3px 3px 2px' }}><QRBlock size={22} /></div>
        <div style={{ height: 4, background: `repeating-linear-gradient(90deg, ${PW}11 0,${PW}22 1px,${PW}08 2px,${PW}1a 3px,${PW}11 4px)` }} />
      </div>
    ),
  },
  {
    id: 'luxe',
    label: 'Luxe',
    preview: (
      <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', background: '#0a0a0a', borderRadius: 6, overflow: 'hidden', border: '1px solid #c9a94488', padding: '0 0 4px' }}>
        <div style={{ width: '100%', height: 2, background: 'linear-gradient(90deg, transparent, #c9a944, transparent)' }} />
        <div style={{ padding: '3px 8px 2px', textAlign: 'center' }}>
          <T style={{ color: '#c9a944', letterSpacing: '0.2em', fontWeight: 400 }}>LUXE</T>
        </div>
        <div style={{ margin: '0 5px 2px', background: PW, borderRadius: 3, padding: '2px 2px 1px' }}><QRBlock size={22} /></div>
        <div style={{ width: '100%', height: 2, background: 'linear-gradient(90deg, transparent, #c9a944, transparent)' }} />
      </div>
    ),
  },
  {
    id: 'metro',
    label: 'Métro',
    preview: (
      <div style={{ display: 'inline-flex', flexDirection: 'row', alignItems: 'stretch', borderRadius: 5, overflow: 'hidden', border: '1px solid #e2e8f0' }}>
        <div style={{ background: PB, width: 6 }} />
        <div style={{ display: 'flex', flexDirection: 'column', background: PW }}>
          <div style={{ background: `${PB}18`, borderBottom: `1px solid ${PB}33`, padding: '2px 5px', display: 'flex', alignItems: 'center', gap: 3 }}>
            <div style={{ width: 4, height: 4, borderRadius: '50%', background: PB }} />
            <T style={{ color: PB }}>METRO</T>
          </div>
          <div style={{ padding: '3px 4px 3px' }}><QRBlock size={22} /></div>
        </div>
      </div>
    ),
  },
  {
    id: 'circuit',
    label: 'Circuit',
    preview: (
      <div style={{ display: 'inline-flex', flexDirection: 'column', background: '#0f1923', borderRadius: 6, overflow: 'hidden', border: `1.5px solid ${PG}55` }}>
        <div style={{ padding: '3px 5px 2px', display: 'flex', alignItems: 'center', gap: 3 }}>
          <div style={{ flex: 1, height: 1, background: `${PG}44` }} />
          <div style={{ width: 4, height: 4, borderRadius: '50%', background: PG }} />
          <T style={{ color: PG }}>PCB</T>
          <div style={{ width: 4, height: 4, borderRadius: '50%', background: PG }} />
          <div style={{ flex: 1, height: 1, background: `${PG}44` }} />
        </div>
        <div style={{ margin: '2px 4px 2px', background: PW, borderRadius: 3, padding: '2px' }}><QRBlock size={22} /></div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 3, padding: '2px 0 4px' }}>
          {[1,0,1,1,0,1].map((on, i) => <div key={i} style={{ width: 4, height: 4, borderRadius: 1, background: on ? PG : `${PG}22` }} />)}
        </div>
      </div>
    ),
  },
  {
    id: 'vintage',
    label: 'Vintage',
    preview: (
      <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', background: '#fef9f0', padding: '5px 5px 3px', border: `2px double ${PC}` }}>
        <div style={{ width: '100%', border: `1px solid ${PC}44`, padding: '4px 3px 2px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
          <svg width="12" height="7" viewBox="0 0 12 7" fill={PC} opacity={0.4}>
            <path d="M6 0L7.5 3H12L8 5L9.5 7L6 5.5L2.5 7L4 5L0 3H4.5L6 0Z"/>
          </svg>
          <QRBlock size={20} bg="#fef9f0" />
          <T style={{ color: PC, opacity: 0.6, letterSpacing: '0.15em' }}>SCAN</T>
        </div>
      </div>
    ),
  },
  {
    id: 'sticker',
    label: 'Sticker',
    preview: (
      <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', filter: 'drop-shadow(0 2px 5px rgba(0,0,0,0.2))' }}>
        <div style={{ background: PB, borderRadius: 16, padding: '6px 6px 4px', outline: '4px solid #fff', border: '1.5px solid #0001' }}>
          <div style={{ background: PW, borderRadius: 8, padding: '2px 2px 1px' }}><QRBlock size={22} /></div>
          <div style={{ marginTop: 3, textAlign: 'center' }}><T style={{ color: PW }}>SCAN</T></div>
        </div>
      </div>
    ),
  },
  {
    id: 'kodak',
    label: 'Film',
    preview: (
      <div style={{ display: 'inline-flex', flexDirection: 'column', background: PC, borderRadius: 4, overflow: 'hidden' }}>
        <div style={{ display: 'flex', gap: 2, padding: '2px 3px', background: `${PW}18`, borderBottom: `1px solid ${PW}22` }}>
          {Array.from({length:6}).map((_,i) => <div key={i} style={{ flex:1, height:5, borderRadius:1, border:`1px solid ${PW}33` }} />)}
        </div>
        <div style={{ margin: '2px 4px', background: PW, borderRadius: 2, padding: '2px 2px 1px' }}><QRBlock size={22} /></div>
        <div style={{ textAlign: 'center', padding: '1px 0' }}><T style={{ color: PW, fontSize: 4.5 }}>FILM</T></div>
        <div style={{ display: 'flex', gap: 2, padding: '2px 3px', background: `${PW}18`, borderTop: `1px solid ${PW}22` }}>
          {Array.from({length:6}).map((_,i) => <div key={i} style={{ flex:1, height:5, borderRadius:1, border:`1px solid ${PW}33` }} />)}
        </div>
      </div>
    ),
  },
  {
    id: 'gradient-band',
    label: 'Dégradé',
    preview: (
      <div style={{ display: 'inline-flex', flexDirection: 'column', borderRadius: 8, overflow: 'hidden' }}>
        <div style={{ background: `linear-gradient(135deg, ${PC}, ${PB})`, padding: '3px 6px', textAlign: 'center' }}>
          <T style={{ color: PW, letterSpacing: '0.1em' }}>SCAN ME</T>
        </div>
        <div style={{ background: PW, padding: '3px 4px 2px' }}><QRBlock /></div>
        <div style={{ height: 4, background: `linear-gradient(135deg, ${PB}, ${PC})` }} />
      </div>
    ),
  },
  {
    id: 'retro-tv',
    label: 'Rétro TV',
    preview: (
      <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', background: '#2a2a2a', borderRadius: 12, padding: '5px 6px 4px', border: '3px solid #1a1a1a' }}>
        <div style={{ background: '#111', borderRadius: 8, padding: 3, border: '2px solid #444' }}>
          <div style={{ background: PW, borderRadius: 5, padding: '2px 2px 1px' }}><QRBlock size={20} /></div>
        </div>
        <div style={{ marginTop: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
          <div style={{ width: 5, height: 5, borderRadius: '50%', background: PB }} />
          <T style={{ color: '#ccc', fontSize: 4.5 }}>TV</T>
          <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#555' }} />
        </div>
      </div>
    ),
  },
  {
    id: 'cinema',
    label: 'Cinéma',
    preview: (
      <div style={{ display: 'inline-flex', flexDirection: 'row', alignItems: 'stretch', background: '#111', borderRadius: 5, overflow: 'hidden' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-around', padding: '3px 3px', gap: 3 }}>
          {Array.from({length:4}).map((_,i) => <div key={i} style={{ width:6, height:5, borderRadius:1, background:PW, opacity:0.2 }} />)}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '2px 6px', borderBottom: '1px solid #fff2', textAlign: 'center' }}>
            <T style={{ color: PW, letterSpacing: '0.18em', fontSize: 4.5 }}>CINEMA</T>
          </div>
          <div style={{ background: PW, margin: '3px', borderRadius: 2, padding: '1px 1px 0px' }}><QRBlock size={20} /></div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-around', padding: '3px 3px', gap: 3 }}>
          {Array.from({length:4}).map((_,i) => <div key={i} style={{ width:6, height:5, borderRadius:1, background:PW, opacity:0.2 }} />)}
        </div>
      </div>
    ),
  },
  {
    id: 'laser',
    label: 'Laser',
    preview: (
      <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', background: '#050510', borderRadius: 8, overflow: 'hidden', boxShadow: `0 0 0 1.5px ${PB}, 0 0 10px ${PB}66` }}>
        <div style={{ width: '100%', height: 2, background: `linear-gradient(90deg, transparent, ${PB}, transparent)` }} />
        <div style={{ padding: '3px 8px 2px', display: 'flex', alignItems: 'center', gap: 4 }}>
          <div style={{ width: 10, height: 1, background: `linear-gradient(90deg, transparent, ${PB})` }} />
          <T style={{ color: PB, letterSpacing: '0.16em', textShadow: `0 0 5px ${PB}` }}>LASER</T>
          <div style={{ width: 10, height: 1, background: `linear-gradient(90deg, ${PB}, transparent)` }} />
        </div>
        <div style={{ margin: '2px 5px 3px', background: PW, borderRadius: 3, padding: '2px 2px 1px' }}><QRBlock size={20} /></div>
        <div style={{ width: '100%', height: 2, background: `linear-gradient(90deg, transparent, ${PB}, transparent)` }} />
      </div>
    ),
  },
];

const HAS_TEXT_FRAMES: FrameType[] = [
  'simple', 'modern', 'rounded', 'scan-me', 'arrow', 'promo', 'badge',
  'ribbon', 'ticket', 'corner-marks', 'speech-bubble', 'neon', 'polaroid',
  'minimal', 'stamp', 'woodmark', 'luxe', 'metro', 'circuit', 'vintage',
  'sticker', 'kodak', 'gradient-band', 'retro-tv', 'cinema', 'laser',
];

interface Props {
  config: FrameConfig;
  onChange: (config: FrameConfig) => void;
}

function ColorRow({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const isValidHex = /^#[0-9A-Fa-f]{6}$/.test(value);
  return (
    <div className="space-y-1">
      <label className="text-xs font-medium text-gray-500">{label}</label>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={isValidHex ? value : '#000000'}
          onChange={(e) => onChange(e.target.value)}
          className="w-8 h-8 rounded-lg border border-gray-200 cursor-pointer p-0.5 shrink-0"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          maxLength={7}
          className="flex-1 px-2 py-1.5 text-xs border border-gray-200 rounded-lg font-mono focus:outline-none focus:ring-1 focus:ring-blue-500/30 uppercase"
        />
      </div>
    </div>
  );
}

function SliderRow({ label, value, min, max, unit, onChange }: {
  label: string; value: number; min: number; max: number; unit: string; onChange: (v: number) => void;
}) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between items-center">
        <label className="text-xs font-medium text-gray-500">{label}</label>
        <span className="text-xs text-gray-400 tabular-nums">{value}{unit}</span>
      </div>
      <input
        type="range" min={min} max={max} value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-blue-500"
      />
    </div>
  );
}

const INITIAL_VISIBLE = 8;

export function FrameSelector({ config, onChange }: Props) {
  const [showAll, setShowAll] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const visibleFrames = showAll ? FRAME_OPTIONS : FRAME_OPTIONS.slice(0, INITIAL_VISIBLE);
  const remaining = FRAME_OPTIONS.length - INITIAL_VISIBLE;

  const update = (patch: Partial<FrameConfig>) => onChange({ ...config, ...patch });
  const hasText = HAS_TEXT_FRAMES.includes(config.type);

  return (
    <div className="space-y-4">

      {/* Grille 4 colonnes */}
      <div className="grid grid-cols-4 gap-1.5">
        {visibleFrames.map((frame) => (
          <motion.button
            key={frame.id}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => update({ type: frame.id })}
            title={frame.label}
            className={`flex flex-col items-center justify-between gap-1.5 p-2 rounded-xl border-2 transition-all duration-150 min-h-[72px] ${
              config.type === frame.id
                ? 'border-blue-500 bg-blue-50 shadow-sm'
                : 'border-gray-100 bg-white hover:border-gray-300 hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center justify-center flex-1 min-h-0">{frame.preview}</div>
            <span className={`text-[9px] font-semibold leading-none text-center ${config.type === frame.id ? 'text-blue-600' : 'text-gray-500'}`}>
              {frame.label}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Toggle show all */}
      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={() => setShowAll(!showAll)}
        className="w-full py-1.5 text-xs text-blue-600 hover:text-blue-700 font-semibold transition-colors flex items-center justify-center gap-1"
      >
        {showAll ? (
          <>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7"/>
            </svg>
            Réduire
          </>
        ) : (
          <>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
            </svg>
            Voir {remaining} autres styles
          </>
        )}
      </motion.button>

      {/* Options du cadre */}
      <AnimatePresence initial={false}>
        {config.type !== 'none' && (
          <motion.div
            key="frame-options"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="space-y-3 pt-3 border-t border-gray-100">

              {/* Texte */}
              {hasText && (
                <div className="space-y-1">
                  <label className="text-xs font-medium text-gray-600">Texte du cadre</label>
                  <input
                    type="text"
                    value={config.text}
                    onChange={(e) => update({ text: e.target.value })}
                    placeholder="SCAN ME"
                    maxLength={32}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
                  />
                </div>
              )}

              {/* Couleurs */}
              <div className="grid grid-cols-2 gap-3">
                <ColorRow label="Couleur bordure" value={config.color} onChange={(v) => update({ color: v })} />
                <ColorRow label="Fond / Accent" value={config.backgroundColor} onChange={(v) => update({ backgroundColor: v })} />
              </div>
              {hasText && (
                <ColorRow label="Couleur du texte" value={config.textColor} onChange={(v) => update({ textColor: v })} />
              )}

              {/* Réglages avancés */}
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-gray-600 font-medium transition-colors w-full"
              >
                <motion.svg
                  animate={{ rotate: showAdvanced ? 90 : 0 }}
                  transition={{ duration: 0.15 }}
                  className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </motion.svg>
                Réglages avancés
              </button>

              <AnimatePresence initial={false}>
                {showAdvanced && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-3 pt-1">
                      {hasText && (
                        <SliderRow label="Taille du texte" value={config.fontSize ?? 12} min={8} max={24} unit="px" onChange={(v) => update({ fontSize: v })} />
                      )}
                      <SliderRow label="Épaisseur bordure" value={config.borderWidth ?? 3} min={1} max={8} unit="px" onChange={(v) => update({ borderWidth: v })} />
                      <SliderRow label="Arrondi des coins" value={config.borderRadius ?? 8} min={0} max={32} unit="px" onChange={(v) => update({ borderRadius: v })} />
                      <label className="flex items-center gap-2 cursor-pointer">
                        <div
                          onClick={() => update({ shadow: !(config.shadow ?? false) })}
                          className={`relative w-9 h-5 rounded-full transition-colors duration-200 cursor-pointer ${config.shadow ? 'bg-blue-500' : 'bg-gray-200'}`}
                        >
                          <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${config.shadow ? 'translate-x-4' : 'translate-x-0.5'}`} />
                        </div>
                        <span className="text-xs font-medium text-gray-600">Ombre portée</span>
                      </label>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
