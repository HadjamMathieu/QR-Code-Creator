import React from 'react';
import type { QRConfig } from '../../types';

interface Props {
  config: QRConfig;
  children: React.ReactNode;
  exportId?: string;
}

/**
 * REGLE SCANNABILITE :
 * Le QR ne doit jamais etre masque, tronque, ou degrade par le cadre.
 * - Pas de overflow:hidden sur le conteneur direct du QR
 * - Pas de border-radius sur l'element direct contenant le QR
 * - Toujours fond blanc derriere le QR (quiet zone garantie)
 * - Padding minimum 12px autour du QR
 */

export function FrameOverlay({ config, children, exportId }: Props) {
  const { frame } = config;

  if (frame.type === 'none') {
    return <div id={exportId} style={{ display: 'inline-block' }}>{children}</div>;
  }

  const color = frame.color || '#1a1a2e';
  const textColor = frame.textColor || '#ffffff';
  const bgColor = frame.backgroundColor || color;
  const text = frame.text || 'SCAN ME';
  const fs = frame.fontSize ?? 12;
  const bw = frame.borderWidth ?? 3;
  const br = frame.borderRadius ?? 8;
  const hasShadow = frame.shadow ?? false;

  const fontBase: React.CSSProperties = {
    fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
    fontWeight: 700,
    fontSize: fs,
    letterSpacing: '0.08em',
    lineHeight: 1.2,
    color: textColor,
    userSelect: 'none' as const,
  };

  const boxShadow = hasShadow
    ? '0 8px 32px rgba(0,0,0,0.18), 0 2px 8px rgba(0,0,0,0.08)'
    : undefined;

  // Conteneur QR safe : fond blanc, padding, jamais overflow:hidden ni border-radius
  const qrWrap = (extra: React.CSSProperties = {}): React.CSSProperties => ({
    background: '#ffffff',
    padding: 12,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    ...extra,
  });

  switch (frame.type) {

    // ── SIMPLE ──────────────────────────────────────────────────────────────
    case 'simple':
      return (
        <div id={exportId} style={{ display: 'inline-flex', flexDirection: 'column', border: `${bw}px solid ${color}`, borderRadius: br, overflow: 'hidden', boxShadow, background: '#fff' }}>
          <div style={qrWrap({ padding: 14 })}>{children}</div>
          <div style={{ background: bgColor, padding: '10px 16px', textAlign: 'center', ...fontBase }}>{text}</div>
        </div>
      );

    // ── MODERN ──────────────────────────────────────────────────────────────
    case 'modern':
      return (
        <div id={exportId} style={{ display: 'inline-flex', flexDirection: 'column', background: bgColor, borderRadius: Math.max(br + 8, 16), overflow: 'hidden', boxShadow: boxShadow || '0 8px 32px rgba(0,0,0,0.14)' }}>
          <div style={{ padding: '12px 16px 4px', textAlign: 'center', ...fontBase, fontSize: fs - 1, letterSpacing: '0.14em', opacity: 0.85 }}>{text}</div>
          <div style={{ margin: '4px 12px 12px', background: '#fff', borderRadius: br, overflow: 'hidden' }}>
            <div style={qrWrap({ padding: 12 })}>{children}</div>
          </div>
        </div>
      );

    // ── ROUNDED ─────────────────────────────────────────────────────────────
    case 'rounded':
      return (
        <div id={exportId} style={{ display: 'inline-flex', flexDirection: 'column', border: `${bw}px solid ${color}`, borderRadius: Math.max(br, 24), overflow: 'hidden', boxShadow, background: '#fff' }}>
          <div style={qrWrap({ padding: 16 })}>{children}</div>
          <div style={{ background: bgColor, padding: '10px 20px', textAlign: 'center', ...fontBase }}>{text}</div>
        </div>
      );

    // ── SCAN-ME (pill) ───────────────────────────────────────────────────────
    case 'scan-me':
      return (
        <div id={exportId} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          <div style={{ border: `${bw}px solid ${color}`, borderRadius: br, overflow: 'hidden', boxShadow, background: '#fff' }}>
            <div style={qrWrap({ padding: 14 })}>{children}</div>
          </div>
          <div style={{ background: bgColor, borderRadius: 999, padding: '8px 24px', boxShadow, ...fontBase, letterSpacing: '0.12em' }}>{text}</div>
        </div>
      );

    // ── ARROW ───────────────────────────────────────────────────────────────
    case 'arrow':
      return (
        <div id={exportId} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <div style={{ border: `${bw}px solid ${color}`, borderRadius: br, overflow: 'hidden', boxShadow, background: '#fff' }}>
            <div style={qrWrap({ padding: 14 })}>{children}</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div style={{ ...fontBase, color, fontSize: fs - 2, letterSpacing: '0.1em' }}>{text}</div>
            <svg width="28" height="20" viewBox="0 0 28 20" fill="none">
              <path d="M14 0 L14 14 M7 8 L14 15 L21 8" stroke={color} strokeWidth={bw} strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      );

    // ── BADGE ───────────────────────────────────────────────────────────────
    case 'badge':
      return (
        <div id={exportId} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          <div style={{ border: `${bw}px solid ${color}`, borderRadius: br, overflow: 'hidden', boxShadow, background: '#fff' }}>
            <div style={qrWrap({ padding: 14 })}>{children}</div>
          </div>
          <div style={{ background: bgColor, borderRadius: 999, padding: '7px 22px', display: 'flex', alignItems: 'center', gap: 6, boxShadow }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={textColor} strokeWidth="2.5" strokeLinecap="round">
              <path d="M3 7V5a2 2 0 012-2h2M17 3h2a2 2 0 012 2v2M21 17v2a2 2 0 01-2 2h-2M7 21H5a2 2 0 01-2-2v-2"/>
              <line x1="8" y1="12" x2="16" y2="12"/>
            </svg>
            <span style={{ ...fontBase, fontSize: fs - 1 }}>{text}</span>
          </div>
        </div>
      );

    // ── MINIMAL ─────────────────────────────────────────────────────────────
    case 'minimal':
      return (
        <div id={exportId} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'stretch', gap: 8 }}>
          <div style={{ height: bw, background: color, borderRadius: 1 }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ ...fontBase, color, writingMode: 'vertical-rl' as const, textOrientation: 'mixed' as const, transform: 'rotate(180deg)', fontSize: fs - 2, letterSpacing: '0.16em', opacity: 0.7 }}>{text}</div>
            <div style={qrWrap({ padding: 8 })}>{children}</div>
          </div>
          <div style={{ height: bw, background: color, borderRadius: 1 }} />
        </div>
      );

    // ── PROMO ───────────────────────────────────────────────────────────────
    case 'promo':
      return (
        <div id={exportId} style={{ display: 'inline-flex', flexDirection: 'column', background: bgColor, borderRadius: Math.max(br + 4, 12), overflow: 'hidden', boxShadow: boxShadow || '0 10px 40px rgba(0,0,0,0.18)' }}>
          <div style={{ padding: '14px 20px 8px', textAlign: 'center' }}>
            <div style={{ ...fontBase, fontSize: fs + 2, letterSpacing: '0.06em' }}>{text}</div>
            <div style={{ marginTop: 6, height: 2, background: `${textColor}33`, borderRadius: 1 }} />
          </div>
          <div style={{ margin: '0 12px 12px', background: '#fff', borderRadius: br, overflow: 'hidden' }}>
            <div style={qrWrap({ padding: 14 })}>{children}</div>
          </div>
        </div>
      );

    // ── DOUBLE ──────────────────────────────────────────────────────────────
    case 'double':
      return (
        <div id={exportId} style={{ display: 'inline-flex', padding: 6, border: `${bw}px solid ${color}`, borderRadius: br + 4, boxShadow, background: '#fff' }}>
          <div style={{ display: 'inline-flex', padding: 5, border: `${Math.max(1, bw - 1)}px solid ${color}`, borderRadius: br, background: '#fff' }}>
            <div style={qrWrap({ padding: 10 })}>{children}</div>
          </div>
        </div>
      );

    // ── RIBBON ──────────────────────────────────────────────────────────────
    case 'ribbon':
      return (
        <div id={exportId} style={{ display: 'inline-flex', flexDirection: 'column', position: 'relative', marginTop: 18 }}>
          <div style={{ border: `${bw}px solid ${color}`, borderRadius: br, overflow: 'hidden', boxShadow, background: '#fff' }}>
            <div style={qrWrap({ padding: 14, paddingTop: 20 })}>{children}</div>
          </div>
          <div style={{ position: 'absolute', top: -18, left: '50%', transform: 'translateX(-50%)', background: bgColor, padding: '5px 20px', borderRadius: `${br}px ${br}px 0 0`, whiteSpace: 'nowrap', ...fontBase, letterSpacing: '0.1em' }}>{text}</div>
        </div>
      );

    // ── TICKET ──────────────────────────────────────────────────────────────
    case 'ticket':
      return (
        <div id={exportId} style={{ display: 'inline-flex', flexDirection: 'row', boxShadow: boxShadow || '0 4px 20px rgba(0,0,0,0.12)', borderRadius: br, overflow: 'hidden' }}>
          <div style={{ background: bgColor, width: 44, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '12px 0', borderRight: `2px dashed ${textColor}44`, flexShrink: 0 }}>
            <span style={{ ...fontBase, fontSize: fs - 2, writingMode: 'vertical-rl' as const, textOrientation: 'mixed' as const, transform: 'rotate(180deg)', letterSpacing: '0.18em' }}>{text}</span>
          </div>
          <div style={{ background: '#fff', ...qrWrap({ padding: 14 }) }}>{children}</div>
        </div>
      );

    // ── CORNER-MARKS ────────────────────────────────────────────────────────
    case 'corner-marks': {
      const markSize = 20;
      const mk = (top: boolean, left: boolean): React.CSSProperties => ({
        position: 'absolute', width: markSize, height: markSize,
        borderTop: top ? `${bw}px solid ${color}` : undefined,
        borderBottom: !top ? `${bw}px solid ${color}` : undefined,
        borderLeft: left ? `${bw}px solid ${color}` : undefined,
        borderRight: !left ? `${bw}px solid ${color}` : undefined,
        top: top ? 0 : undefined, bottom: !top ? 0 : undefined,
        left: left ? 0 : undefined, right: !left ? 0 : undefined,
        borderTopLeftRadius: (top && left) ? 4 : undefined,
        borderTopRightRadius: (top && !left) ? 4 : undefined,
        borderBottomLeftRadius: (!top && left) ? 4 : undefined,
        borderBottomRightRadius: (!top && !left) ? 4 : undefined,
      });
      return (
        <div id={exportId} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <div style={{ position: 'relative', padding: 12 }}>
            <div style={mk(true, true)} /><div style={mk(true, false)} />
            <div style={mk(false, true)} /><div style={mk(false, false)} />
            <div style={qrWrap({ padding: 4 })}>{children}</div>
          </div>
          <div style={{ ...fontBase, color, letterSpacing: '0.14em', fontSize: fs - 1 }}>{text}</div>
        </div>
      );
    }

    // ── SPEECH-BUBBLE ───────────────────────────────────────────────────────
    case 'speech-bubble':
      return (
        <div id={exportId} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ background: bgColor, borderRadius: Math.max(br, 10), padding: '8px 20px', position: 'relative', marginBottom: 14, boxShadow, ...fontBase }}>
            {text}
            <div style={{ position: 'absolute', bottom: -10, left: '50%', transform: 'translateX(-50%)', width: 0, height: 0, borderLeft: '10px solid transparent', borderRight: '10px solid transparent', borderTop: `10px solid ${bgColor}` }} />
          </div>
          <div style={{ border: `${bw}px solid ${color}`, borderRadius: br, overflow: 'hidden', boxShadow, background: '#fff' }}>
            <div style={qrWrap({ padding: 14 })}>{children}</div>
          </div>
        </div>
      );

    // ── NEON ────────────────────────────────────────────────────────────────
    case 'neon':
      return (
        <div id={exportId} style={{ display: 'inline-flex', flexDirection: 'column', background: '#0d0d0d', borderRadius: Math.max(br + 6, 14), overflow: 'hidden', border: `${bw}px solid ${color}`, boxShadow: `0 0 24px ${color}66, 0 0 48px ${color}33` }}>
          <div style={{ margin: 10, background: '#fff', borderRadius: br, overflow: 'hidden' }}>
            <div style={qrWrap({ padding: 12 })}>{children}</div>
          </div>
          <div style={{ padding: '8px 16px', textAlign: 'center', background: '#0d0d0d', ...fontBase, color, textShadow: `0 0 10px ${color}, 0 0 20px ${color}88`, fontSize: fs + 1, letterSpacing: '0.18em', borderTop: `1px solid ${color}44` }}>{text}</div>
        </div>
      );

    // ── POLAROID ────────────────────────────────────────────────────────────
    case 'polaroid':
      return (
        <div id={exportId} style={{ display: 'inline-flex', flexDirection: 'column', background: '#fdfdfd', padding: 10, paddingBottom: 36, boxShadow: '0 6px 24px rgba(0,0,0,0.14), 0 1px 4px rgba(0,0,0,0.08)', outline: '1px solid #e8e8e8' }}>
          <div style={qrWrap({ padding: 6, background: '#f0f0f0' })}>{children}</div>
          <div style={{ marginTop: 10, textAlign: 'center', fontFamily: "'Segoe UI', Georgia, serif", fontWeight: 400, fontSize: Math.max(fs, 13), color: '#555', letterSpacing: '0.02em', lineHeight: 1.3 }}>{text}</div>
        </div>
      );

    // ── STAMP ───────────────────────────────────────────────────────────────
    case 'stamp': {
      // Bord dentelé via clip-path zigzag simulé avec box-shadow interne
      const teethSize = 8;
      // On crée une bordure crénelée via repeating-linear-gradient
      return (
        <div id={exportId} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', padding: 2 }}>
          <div style={{
            display: 'inline-flex', flexDirection: 'column', alignItems: 'center',
            background: '#fdfdfd',
            padding: teethSize,
            boxShadow: boxShadow || '0 4px 24px rgba(0,0,0,0.18)',
            // Bord perforé via gradient radial répété
            backgroundImage: `
              radial-gradient(circle at 0% 50%, transparent ${teethSize - 1}px, #fdfdfd ${teethSize}px),
              radial-gradient(circle at 100% 50%, transparent ${teethSize - 1}px, #fdfdfd ${teethSize}px),
              radial-gradient(circle at 50% 0%, transparent ${teethSize - 1}px, #fdfdfd ${teethSize}px),
              radial-gradient(circle at 50% 100%, transparent ${teethSize - 1}px, #fdfdfd ${teethSize}px)
            `,
            border: `${bw}px solid ${color}22`,
          }}>
            <div style={{ borderBottom: `${bw}px dashed ${color}55`, paddingBottom: 8, marginBottom: 8, width: '100%', textAlign: 'center', ...fontBase, color, fontSize: fs - 1, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
              {text}
            </div>
            <div style={qrWrap({ padding: 8 })}>{children}</div>
            <div style={{ marginTop: 6, ...fontBase, color, fontSize: fs - 3, letterSpacing: '0.1em', opacity: 0.5 }}>
              {'★ ★ ★'}
            </div>
          </div>
        </div>
      );
    }

    // ── WOODMARK ─────────────────────────────────────────────────────────────
    case 'woodmark':
      return (
        <div id={exportId} style={{
          display: 'inline-flex', flexDirection: 'column', alignItems: 'center',
          background: bgColor,
          borderRadius: br,
          overflow: 'hidden',
          boxShadow: boxShadow || '0 8px 32px rgba(0,0,0,0.2)',
          border: `${bw}px solid ${color}`,
        }}>
          {/* Bande texture bois simulée en haut */}
          <div style={{
            width: '100%', height: 10,
            background: `repeating-linear-gradient(90deg, ${color}22 0px, ${color}44 2px, ${color}11 4px, ${color}33 6px, ${color}22 8px)`,
          }} />
          <div style={{ padding: '10px 16px 4px', textAlign: 'center', ...fontBase, letterSpacing: '0.18em', fontSize: fs - 1 }}>{text}</div>
          <div style={{ margin: '4px 12px 10px', background: '#fff', borderRadius: Math.max(br - 4, 2) }}>
            <div style={qrWrap({ padding: 12 })}>{children}</div>
          </div>
          <div style={{ width: '100%', height: 10, background: `repeating-linear-gradient(90deg, ${color}22 0px, ${color}44 2px, ${color}11 4px, ${color}33 6px, ${color}22 8px)` }} />
        </div>
      );

    // ── LUXE ─────────────────────────────────────────────────────────────────
    case 'luxe':
      return (
        <div id={exportId} style={{
          display: 'inline-flex', flexDirection: 'column', alignItems: 'center',
          background: '#0a0a0a',
          borderRadius: Math.max(br + 4, 8),
          overflow: 'hidden',
          boxShadow: hasShadow ? '0 20px 60px rgba(0,0,0,0.5)' : '0 10px 40px rgba(0,0,0,0.3)',
          border: `1px solid ${color}88`,
        }}>
          {/* Ligne dorée top */}
          <div style={{ width: '100%', height: 2, background: `linear-gradient(90deg, transparent, ${color}, transparent)` }} />
          <div style={{ padding: '14px 24px 6px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 32, height: 1, background: color, opacity: 0.6 }} />
            <div style={{ ...fontBase, color, fontSize: fs - 2, letterSpacing: '0.3em', fontWeight: 400, textTransform: 'uppercase' }}>{text}</div>
            <div style={{ width: 32, height: 1, background: color, opacity: 0.6 }} />
          </div>
          <div style={{ margin: '0 16px 16px', background: '#fff', borderRadius: br }}>
            <div style={qrWrap({ padding: 14 })}>{children}</div>
          </div>
          <div style={{ width: '100%', height: 2, background: `linear-gradient(90deg, transparent, ${color}, transparent)` }} />
        </div>
      );

    // ── METRO ────────────────────────────────────────────────────────────────
    case 'metro':
      return (
        <div id={exportId} style={{
          display: 'inline-flex', flexDirection: 'row', alignItems: 'stretch',
          boxShadow: boxShadow || '0 4px 20px rgba(0,0,0,0.14)',
          borderRadius: br, overflow: 'hidden',
        }}>
          {/* Bande colorée gauche */}
          <div style={{ background: bgColor, width: 10, flexShrink: 0 }} />
          {/* Corps */}
          <div style={{ display: 'inline-flex', flexDirection: 'column', background: '#fff', border: `1px solid ${color}22`, borderLeft: 'none' }}>
            {/* Header */}
            <div style={{ background: `${bgColor}18`, borderBottom: `1px solid ${bgColor}44`, padding: '6px 14px', display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: bgColor }} />
              <span style={{ ...fontBase, color: bgColor, fontSize: fs - 2, letterSpacing: '0.12em' }}>{text}</span>
            </div>
            <div style={qrWrap({ padding: 14 })}>{children}</div>
          </div>
        </div>
      );

    // ── CIRCUIT ──────────────────────────────────────────────────────────────
    case 'circuit':
      return (
        <div id={exportId} style={{
          display: 'inline-flex', flexDirection: 'column', alignItems: 'center',
          background: '#0f1923',
          borderRadius: br,
          overflow: 'hidden',
          border: `${bw}px solid ${color}66`,
          boxShadow: `0 0 0 1px ${color}22, ${hasShadow ? `0 8px 32px rgba(0,0,0,0.4)` : 'none'}`,
        }}>
          {/* Lignes de circuit en haut */}
          <div style={{ width: '100%', padding: '8px 12px 4px', display: 'flex', alignItems: 'center', gap: 4 }}>
            <div style={{ flex: 1, height: 1, background: `${color}55` }} />
            <div style={{ width: 5, height: 5, borderRadius: '50%', background: color, boxShadow: `0 0 4px ${color}` }} />
            <div style={{ width: 16, height: 1, background: `${color}55` }} />
            <div style={{ ...fontBase, color, fontSize: fs - 3, letterSpacing: '0.2em' }}>{text}</div>
            <div style={{ width: 16, height: 1, background: `${color}55` }} />
            <div style={{ width: 5, height: 5, borderRadius: '50%', background: color, boxShadow: `0 0 4px ${color}` }} />
            <div style={{ flex: 1, height: 1, background: `${color}55` }} />
          </div>
          {/* QR */}
          <div style={{ margin: '4px 12px 8px', background: '#fff', borderRadius: Math.max(br - 2, 2) }}>
            <div style={qrWrap({ padding: 12 })}>{children}</div>
          </div>
          {/* Barre status LED */}
          <div style={{ width: '100%', padding: '4px 12px 8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
            {[1,0,1,1,0,1,0,1].map((on, i) => (
              <div key={i} style={{ width: 5, height: 5, borderRadius: 1, background: on ? color : `${color}33`, boxShadow: on ? `0 0 4px ${color}88` : undefined }} />
            ))}
          </div>
        </div>
      );

    // ── VINTAGE ──────────────────────────────────────────────────────────────
    case 'vintage':
      return (
        <div id={exportId} style={{
          display: 'inline-flex', flexDirection: 'column', alignItems: 'center',
          background: '#fef9f0',
          padding: '12px 12px 8px',
          border: `${bw}px double ${color}`,
          boxShadow: boxShadow || '0 4px 16px rgba(0,0,0,0.12)',
        }}>
          {/* Filet décoratif intérieur */}
          <div style={{ width: '100%', border: `1px solid ${color}55`, padding: '8px 8px 4px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            {/* Ornement top */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 4 }}>
              <div style={{ flex: 1, height: 1, background: color, opacity: 0.3 }} />
              <svg width="16" height="10" viewBox="0 0 16 10" fill={color} opacity={0.5}>
                <path d="M8 0L10 4H16L11 6.5L13 10L8 7.5L3 10L5 6.5L0 4H6L8 0Z"/>
              </svg>
              <div style={{ flex: 1, height: 1, background: color, opacity: 0.3 }} />
            </div>
            <div style={qrWrap({ padding: 8, background: '#fef9f0' })}>{children}</div>
            {/* Ornement bas */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
              <div style={{ flex: 1, height: 1, background: color, opacity: 0.3 }} />
              <span style={{ ...fontBase, color, fontSize: fs - 2, letterSpacing: '0.2em', opacity: 0.7 }}>{text}</span>
              <div style={{ flex: 1, height: 1, background: color, opacity: 0.3 }} />
            </div>
          </div>
        </div>
      );

    // ── STICKER ──────────────────────────────────────────────────────────────
    case 'sticker':
      return (
        <div id={exportId} style={{
          display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          filter: hasShadow ? 'drop-shadow(0 4px 12px rgba(0,0,0,0.25))' : undefined,
        }}>
          {/* Corps sticker avec bordure blanche épaisse = effet autocollant */}
          <div style={{
            background: bgColor,
            borderRadius: Math.max(br + 12, 20),
            padding: '14px 14px 10px',
            outline: `6px solid #ffffff`,
            border: `2px solid ${color}33`,
          }}>
            <div style={{ background: '#fff', borderRadius: Math.max(br, 8), overflow: 'hidden' }}>
              <div style={qrWrap({ padding: 10 })}>{children}</div>
            </div>
            <div style={{ marginTop: 8, textAlign: 'center', ...fontBase, fontSize: fs - 1, letterSpacing: '0.08em' }}>{text}</div>
          </div>
        </div>
      );

    // ── KODAK ────────────────────────────────────────────────────────────────
    case 'kodak':
      return (
        <div id={exportId} style={{
          display: 'inline-flex', flexDirection: 'column',
          background: bgColor, borderRadius: br, overflow: 'hidden',
          boxShadow: boxShadow || '0 6px 24px rgba(0,0,0,0.2)',
        }}>
          {/* Bande perforations film */}
          <div style={{ display: 'flex', alignItems: 'center', padding: '6px 8px', gap: 4, background: `${color}22`, borderBottom: `1px solid ${color}33` }}>
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} style={{ flex: 1, height: 8, borderRadius: 2, border: `1.5px solid ${textColor}55`, background: `${textColor}11` }} />
            ))}
          </div>
          {/* QR */}
          <div style={{ margin: '8px 10px', background: '#fff', borderRadius: Math.max(br - 4, 2) }}>
            <div style={qrWrap({ padding: 10 })}>{children}</div>
          </div>
          {/* Bas: texte + perforations */}
          <div style={{ padding: '4px 12px', textAlign: 'center', ...fontBase, fontSize: fs - 1, letterSpacing: '0.06em', borderTop: `1px solid ${color}33` }}>{text}</div>
          <div style={{ display: 'flex', alignItems: 'center', padding: '6px 8px', gap: 4, background: `${color}22`, borderTop: `1px solid ${color}33` }}>
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} style={{ flex: 1, height: 8, borderRadius: 2, border: `1.5px solid ${textColor}55`, background: `${textColor}11` }} />
            ))}
          </div>
        </div>
      );

    // ── GRADIENT-BAND ─────────────────────────────────────────────────────────
    case 'gradient-band':
      return (
        <div id={exportId} style={{
          display: 'inline-flex', flexDirection: 'column',
          borderRadius: Math.max(br + 4, 16), overflow: 'hidden',
          boxShadow: boxShadow || '0 8px 32px rgba(0,0,0,0.18)',
        }}>
          {/* Bande dégradée */}
          <div style={{
            background: `linear-gradient(135deg, ${color}, ${bgColor})`,
            padding: '12px 20px 8px', textAlign: 'center',
            ...fontBase, letterSpacing: '0.12em',
          }}>{text}</div>
          {/* QR */}
          <div style={{ background: '#fff', borderTop: `1px solid ${color}22` }}>
            <div style={qrWrap({ padding: 14 })}>{children}</div>
          </div>
          {/* Bande dégradée inversée */}
          <div style={{ height: 6, background: `linear-gradient(135deg, ${bgColor}, ${color})` }} />
        </div>
      );

    // ── RETRO-TV ─────────────────────────────────────────────────────────────
    case 'retro-tv':
      return (
        <div id={exportId} style={{
          display: 'inline-flex', flexDirection: 'column', alignItems: 'center',
          background: '#2a2a2a',
          borderRadius: Math.max(br + 16, 24),
          padding: '14px 16px 10px',
          boxShadow: '0 10px 40px rgba(0,0,0,0.4), inset 0 2px 0 rgba(255,255,255,0.1)',
          border: '4px solid #1a1a1a',
        }}>
          {/* Ecran TV avec effet scanlines */}
          <div style={{ background: '#111', borderRadius: Math.max(br + 8, 16), padding: 4, border: '3px solid #444', position: 'relative', overflow: 'hidden' }}>
            <div style={{ background: '#fff', borderRadius: Math.max(br + 4, 12) }}>
              <div style={qrWrap({ padding: 12 })}>{children}</div>
            </div>
            {/* Scanlines overlay */}
            <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.05) 2px, rgba(0,0,0,0.05) 4px)', pointerEvents: 'none', borderRadius: 'inherit' }} />
          </div>
          {/* Boutons déco */}
          <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: color, boxShadow: `0 0 6px ${color}88` }} />
            <span style={{ ...fontBase, color: '#ccc', fontSize: fs - 3, letterSpacing: '0.14em' }}>{text}</span>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#555' }} />
          </div>
        </div>
      );

    // ── CINEMA ───────────────────────────────────────────────────────────────
    case 'cinema': {
      const perf = Array.from({ length: 6 });
      const perfEl = (
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-around', padding: '4px 0', gap: 4 }}>
          {perf.map((_, i) => (
            <div key={i} style={{ width: 10, height: 8, borderRadius: 2, background: '#fff', opacity: 0.25 }} />
          ))}
        </div>
      );
      return (
        <div id={exportId} style={{
          display: 'inline-flex', flexDirection: 'row', alignItems: 'stretch',
          background: '#111', borderRadius: br,
          overflow: 'hidden',
          boxShadow: boxShadow || '0 8px 32px rgba(0,0,0,0.4)',
        }}>
          {/* Perforations gauche */}
          <div style={{ background: '#111', padding: '0 4px', display: 'flex', alignItems: 'center' }}>{perfEl}</div>
          {/* Centre */}
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            <div style={{ padding: '8px 12px 4px', textAlign: 'center', borderBottom: `1px solid #fff2` }}>
              <span style={{ ...fontBase, color: '#fff', fontSize: fs - 2, letterSpacing: '0.24em' }}>{text}</span>
            </div>
            <div style={{ background: '#fff', margin: '6px', borderRadius: Math.max(br - 4, 2) }}>
              <div style={qrWrap({ padding: 10 })}>{children}</div>
            </div>
          </div>
          {/* Perforations droite */}
          <div style={{ background: '#111', padding: '0 4px', display: 'flex', alignItems: 'center' }}>{perfEl}</div>
        </div>
      );
    }

    // ── LASER ────────────────────────────────────────────────────────────────
    case 'laser':
      return (
        <div id={exportId} style={{
          display: 'inline-flex', flexDirection: 'column', alignItems: 'center',
          background: '#050510',
          borderRadius: Math.max(br + 6, 14),
          overflow: 'hidden',
          border: `${bw}px solid transparent`,
          backgroundClip: 'padding-box',
          boxShadow: `0 0 0 ${bw}px ${color}, 0 0 30px ${color}88, ${hasShadow ? `0 20px 60px rgba(0,0,0,0.6)` : 'none'}`,
        }}>
          {/* Top beam */}
          <div style={{ width: '100%', height: 3, background: `linear-gradient(90deg, transparent 10%, ${color}, transparent 90%)`, boxShadow: `0 0 8px ${color}` }} />
          <div style={{ margin: '8px 12px 4px', display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 20, height: 1, background: `linear-gradient(90deg, transparent, ${color})`, opacity: 0.8 }} />
            <span style={{ ...fontBase, color, fontSize: fs - 2, letterSpacing: '0.22em', textShadow: `0 0 8px ${color}` }}>{text}</span>
            <div style={{ width: 20, height: 1, background: `linear-gradient(90deg, ${color}, transparent)`, opacity: 0.8 }} />
          </div>
          <div style={{ margin: '4px 12px 8px', background: '#fff', borderRadius: br }}>
            <div style={qrWrap({ padding: 12 })}>{children}</div>
          </div>
          {/* Bottom beam */}
          <div style={{ width: '100%', height: 3, background: `linear-gradient(90deg, transparent 10%, ${color}, transparent 90%)`, boxShadow: `0 0 8px ${color}` }} />
        </div>
      );

    default:
      return <div id={exportId} style={{ display: 'inline-block' }}>{children}</div>;
  }
}
