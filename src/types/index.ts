export type QRType =
  | 'url'
  | 'text'
  | 'wifi'
  | 'email'
  | 'phone'
  | 'sms'
  | 'vcard'
  | 'geo'
  | 'event';

export type DotType =
  | 'square'
  | 'rounded'
  | 'dots'
  | 'classy'
  | 'classy-rounded'
  | 'extra-rounded';

export type CornerSquareType = 'square' | 'dot' | 'extra-rounded';
export type CornerDotType = 'square' | 'dot';

export type GradientType = 'linear' | 'radial';

export type ErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H';

export type FrameType =
  | 'none'
  | 'simple'
  | 'modern'
  | 'rounded'
  | 'scan-me'
  | 'arrow'
  | 'badge'
  | 'minimal'
  | 'promo'
  | 'double'
  | 'ribbon'
  | 'ticket'
  | 'corner-marks'
  | 'speech-bubble'
  | 'neon'
  | 'polaroid'
  | 'stamp'
  | 'woodmark'
  | 'luxe'
  | 'metro'
  | 'circuit'
  | 'vintage'
  | 'sticker'
  | 'kodak'
  | 'gradient-band'
  | 'retro-tv'
  | 'cinema'
  | 'laser';

export type LogoBackgroundShape = 'square' | 'circle' | 'rounded';

export interface GradientConfig {
  type: GradientType;
  rotation: number;
  colorStart: string;
  colorEnd: string;
}

export interface ColorConfig {
  foreground: string;
  background: string;
  cornerColor: string;
  useGradient: boolean;
  gradient: GradientConfig;
  transparentBackground: boolean;
}

export interface LogoConfig {
  enabled: boolean;
  src: string | null;
  size: number;
  margin: number;
  backgroundSize: number;
  backgroundShape: LogoBackgroundShape;
  backgroundEnabled: boolean;
  backgroundFill: string;
  predefined: string | null;
}

export interface FrameConfig {
  type: FrameType;
  text: string;
  color: string;
  textColor: string;
  backgroundColor: string;
  fontSize: number;
  borderWidth: number;
  borderRadius: number;
  shadow: boolean;
}

export interface ShapeConfig {
  dotType: DotType;
  cornerSquareType: CornerSquareType;
  cornerDotType: CornerDotType;
}

export interface AdvancedConfig {
  errorCorrectionLevel: ErrorCorrectionLevel;
  margin: number;
  width: number;
}

// Content types
export interface URLContent { url: string; }
export interface TextContent { text: string; }
export interface WiFiContent {
  ssid: string;
  password: string;
  security: 'WPA' | 'WEP' | 'nopass';
  hidden: boolean;
}
export interface EmailContent { to: string; subject: string; body: string; }
export interface PhoneContent { phone: string; }
export interface SMSContent { phone: string; message: string; }
export interface VCardContent {
  firstName: string;
  lastName: string;
  organization: string;
  phone: string;
  email: string;
  website: string;
  address: string;
  title: string;
}
export interface GeoContent { latitude: string; longitude: string; query: string; }
export interface EventContent {
  title: string;
  location: string;
  description: string;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  allDay: boolean;
}

export type QRContent =
  | URLContent | TextContent | WiFiContent | EmailContent
  | PhoneContent | SMSContent | VCardContent | GeoContent | EventContent;

export interface QRConfig {
  type: QRType;
  content: QRContent;
  colors: ColorConfig;
  logo: LogoConfig;
  frame: FrameConfig;
  shape: ShapeConfig;
  advanced: AdvancedConfig;
}

export interface QRProject {
  id: string;
  name: string;
  createdAt: number;
  updatedAt: number;
  config: QRConfig;
  thumbnail?: string;
}

export type ExportFormat = 'png' | 'jpg' | 'svg' | 'pdf';

export interface ExportOptions {
  format: ExportFormat;
  width: number;
  quality: number;
  transparentBackground: boolean;
}

export interface ScanabilityStatus {
  level: 'excellent' | 'warning' | 'danger';
  score: number;
  issues: string[];
}

// Style preset
export interface StylePreset {
  id: string;
  label: string;
  colors: Partial<ColorConfig>;
  shape: Partial<ShapeConfig>;
  frame: Partial<FrameConfig>;
}
