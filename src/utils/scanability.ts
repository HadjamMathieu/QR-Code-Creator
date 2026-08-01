import type { QRConfig, ScanabilityStatus } from '../types';

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
}

function relativeLuminance(r: number, g: number, b: number): number {
  const sRGB = [r, g, b].map((v) => {
    const norm = v / 255;
    return norm <= 0.03928 ? norm / 12.92 : Math.pow((norm + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * sRGB[0] + 0.7152 * sRGB[1] + 0.0722 * sRGB[2];
}

function contrastRatio(hex1: string, hex2: string): number {
  const rgb1 = hexToRgb(hex1);
  const rgb2 = hexToRgb(hex2);
  if (!rgb1 || !rgb2) return 1;

  const L1 = relativeLuminance(rgb1.r, rgb1.g, rgb1.b);
  const L2 = relativeLuminance(rgb2.r, rgb2.g, rgb2.b);
  const lighter = Math.max(L1, L2);
  const darker = Math.min(L1, L2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function analyzeScanability(config: QRConfig, dataLength: number): ScanabilityStatus {
  const issues: string[] = [];
  let score = 100;

  // 1. Contraste couleur principale / fond
  const fg = config.colors.foreground;
  const bg = config.colors.transparentBackground ? '#ffffff' : config.colors.background;
  const contrast = contrastRatio(fg, bg);

  if (contrast < 3) {
    issues.push('Contraste trop faible (minimum recommandé : 3:1)');
    score -= 40;
  } else if (contrast < 4.5) {
    issues.push('Contraste insuffisant (recommandé : 4.5:1 ou plus)');
    score -= 20;
  }

  // 2. Taille du logo
  if (config.logo.enabled && config.logo.src) {
    const ecc = config.advanced.errorCorrectionLevel;
    const maxLogoSize = ecc === 'H' ? 0.30 : ecc === 'Q' ? 0.20 : 0.15;
    if (config.logo.size > maxLogoSize) {
      issues.push(`Logo trop grand pour le niveau de correction ${ecc} (max ${Math.round(maxLogoSize * 100)}%)`);
      score -= 25;
    }
    if (!config.logo.backgroundEnabled) {
      issues.push('Le fond derrière le logo améliore la lisibilité');
      score -= 5;
    }
  }

  // 3. Marge (quiet zone)
  if (config.advanced.margin < 10) {
    issues.push('Marge trop petite (minimum recommandé : 10px)');
    score -= 15;
  }

  // 4. Données trop longues avec niveau de correction faible
  if (dataLength > 300 && config.advanced.errorCorrectionLevel === 'L') {
    issues.push('Contenu long : utilisez un niveau de correction H ou Q');
    score -= 10;
  }

  // 5. Taille du QR Code
  if (config.advanced.width < 150) {
    issues.push('Taille trop petite pour un scan fiable (minimum : 150px)');
    score -= 10;
  }

  score = Math.max(0, score);

  const level: ScanabilityStatus['level'] =
    score >= 80 ? 'excellent' : score >= 50 ? 'warning' : 'danger';

  return { level, score, issues };
}
