import type { QRConfig } from '../types';

export const defaultConfig: QRConfig = {
  type: 'url',
  content: { url: 'https://monsite.fr' },
  colors: {
    foreground: '#1a1a2e',
    background: '#ffffff',
    cornerColor: '#1a1a2e',
    useGradient: false,
    gradient: {
      type: 'linear',
      rotation: 0,
      colorStart: '#3b82f6',
      colorEnd: '#8b5cf6',
    },
    transparentBackground: false,
  },
  logo: {
    enabled: false,
    src: null,
    size: 0.25,
    margin: 5,
    backgroundSize: 1.2,
    backgroundShape: 'rounded',
    backgroundEnabled: true,
    backgroundFill: '#ffffff',
    predefined: null,
  },
  frame: {
    type: 'none',
    text: 'SCAN ME',
    color: '#1a1a2e',
    textColor: '#ffffff',
    backgroundColor: '#1a1a2e',
    fontSize: 12,
    borderWidth: 3,
    borderRadius: 8,
    shadow: false,
  },
  shape: {
    dotType: 'rounded',
    cornerSquareType: 'extra-rounded',
    cornerDotType: 'dot',
  },
  advanced: {
    errorCorrectionLevel: 'M',
    margin: 16,
    width: 300,
  },
};
