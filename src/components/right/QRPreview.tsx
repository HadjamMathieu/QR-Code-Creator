import { useEffect, useRef, useCallback } from 'react';
import QRCodeStyling from 'qr-code-styling';
import type { QRConfig } from '../../types';
import { generateQRContent } from '../../utils/qrContent';

function getQROptions(config: QRConfig, data: string) {
  const { colors, shape, advanced, logo } = config;

  const dotsOptions: Record<string, unknown> = {
    type: shape.dotType,
    color: colors.foreground,
  };

  if (colors.useGradient) {
    dotsOptions.gradient = {
      type: colors.gradient.type,
      rotation: colors.gradient.rotation,
      colorStops: [
        { offset: 0, color: colors.gradient.colorStart },
        { offset: 1, color: colors.gradient.colorEnd },
      ],
    };
    delete dotsOptions.color;
  }

  return {
    width: advanced.width,
    height: advanced.width,
    type: 'svg' as const,
    data: data || ' ',
    margin: advanced.margin,
    qrOptions: {
      errorCorrectionLevel: advanced.errorCorrectionLevel,
    },
    dotsOptions,
    backgroundOptions: {
      color: colors.transparentBackground ? 'transparent' : colors.background,
    },
    cornersSquareOptions: {
      type: shape.cornerSquareType,
      color: colors.cornerColor,
    },
    cornersDotOptions: {
      type: shape.cornerDotType,
      color: colors.cornerColor,
    },
    imageOptions: {
      hideBackgroundDots: true,
      imageSize: logo.enabled && logo.src ? logo.size : 0,
      margin: logo.margin,
    },
    image: logo.enabled && logo.src ? logo.src : undefined,
  };
}

interface Props {
  config: QRConfig;
  onReady?: (qr: QRCodeStyling) => void;
}

export function QRPreview({ config, onReady }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const qrRef = useRef<QRCodeStyling | null>(null);

  const data = generateQRContent(config.type, config.content);

  const initQR = useCallback(() => {
    if (!containerRef.current) return;
    const options = getQROptions(config, data);
    if (qrRef.current) {
      qrRef.current.update(options);
    } else {
      qrRef.current = new QRCodeStyling(options);
      containerRef.current.innerHTML = '';
      qrRef.current.append(containerRef.current);
    }
    if (onReady && qrRef.current) {
      onReady(qrRef.current);
    }
  }, [config, data, onReady]);

  useEffect(() => {
    initQR();
  }, [initQR]);

  return (
    <div
      ref={containerRef}
      className="flex items-center justify-center w-full h-full"
      style={{ minHeight: config.advanced.width }}
    />
  );
}

export { getQROptions };
