import type {
  QRType,
  QRContent,
  URLContent,
  TextContent,
  WiFiContent,
  EmailContent,
  PhoneContent,
  SMSContent,
  VCardContent,
  GeoContent,
  EventContent,
} from '../types';

/**
 * Génère le contenu encodé directement dans le QR Code.
 * RÈGLE FONDAMENTALE : jamais de redirection propriétaire.
 * Le QR Code encode directement la donnée de l'utilisateur.
 */
export function generateQRContent(type: QRType, content: QRContent): string {
  switch (type) {
    case 'url':
      return generateURL(content as URLContent);
    case 'text':
      return generateText(content as TextContent);
    case 'wifi':
      return generateWiFi(content as WiFiContent);
    case 'email':
      return generateEmail(content as EmailContent);
    case 'phone':
      return generatePhone(content as PhoneContent);
    case 'sms':
      return generateSMS(content as SMSContent);
    case 'vcard':
      return generateVCard(content as VCardContent);
    case 'geo':
      return generateGeo(content as GeoContent);
    case 'event':
      return generateEvent(content as EventContent);
    default:
      return '';
  }
}

function generateURL(content: URLContent): string {
  const url = content.url.trim();
  if (!url) return '';
  // Encoder directement l'URL sans aucune redirection
  return url;
}

function generateText(content: TextContent): string {
  return content.text || '';
}

function generateWiFi(content: WiFiContent): string {
  if (!content.ssid) return '';
  // Format standard Wi-Fi QR Code (IEEE 802.11)
  const escape = (s: string) =>
    s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/"/g, '\\"');

  const ssid = escape(content.ssid);
  const password = content.security !== 'nopass' ? escape(content.password) : '';
  const security = content.security;
  const hidden = content.hidden ? 'true' : 'false';

  return `WIFI:T:${security};S:${ssid};P:${password};H:${hidden};;`;
}

function generateEmail(content: EmailContent): string {
  if (!content.to) return '';
  const params: string[] = [];
  if (content.subject) params.push(`subject=${encodeURIComponent(content.subject)}`);
  if (content.body) params.push(`body=${encodeURIComponent(content.body)}`);
  const query = params.length > 0 ? `?${params.join('&')}` : '';
  return `mailto:${content.to}${query}`;
}

function generatePhone(content: PhoneContent): string {
  if (!content.phone) return '';
  return `tel:${content.phone.replace(/\s/g, '')}`;
}

function generateSMS(content: SMSContent): string {
  if (!content.phone) return '';
  const body = content.message ? `?body=${encodeURIComponent(content.message)}` : '';
  return `sms:${content.phone.replace(/\s/g, '')}${body}`;
}

function generateVCard(content: VCardContent): string {
  const lines: string[] = ['BEGIN:VCARD', 'VERSION:3.0'];

  const fullName = [content.firstName, content.lastName].filter(Boolean).join(' ');
  if (fullName) lines.push(`FN:${fullName}`);
  if (content.firstName || content.lastName)
    lines.push(`N:${content.lastName};${content.firstName};;;`);
  if (content.organization) lines.push(`ORG:${content.organization}`);
  if (content.title) lines.push(`TITLE:${content.title}`);
  if (content.phone) lines.push(`TEL:${content.phone}`);
  if (content.email) lines.push(`EMAIL:${content.email}`);
  if (content.website) lines.push(`URL:${content.website}`);
  if (content.address) lines.push(`ADR:;;${content.address};;;;`);

  lines.push('END:VCARD');
  return lines.join('\n');
}

function generateGeo(content: GeoContent): string {
  if (!content.latitude || !content.longitude) return '';
  if (content.query) {
    return `geo:${content.latitude},${content.longitude}?q=${encodeURIComponent(content.query)}`;
  }
  return `geo:${content.latitude},${content.longitude}`;
}

function generateEvent(content: EventContent): string {
  if (!content.title) return '';

  const formatDate = (date: string, time: string, allDay: boolean): string => {
    if (!date) return '';
    const d = date.replace(/-/g, '');
    if (allDay) return `${d}`;
    const t = time ? time.replace(/:/g, '') : '000000';
    return `${d}T${t}00`;
  };

  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'BEGIN:VEVENT',
  ];

  if (content.allDay) {
    if (content.startDate) lines.push(`DTSTART;VALUE=DATE:${formatDate(content.startDate, '', true)}`);
    if (content.endDate) lines.push(`DTEND;VALUE=DATE:${formatDate(content.endDate, '', true)}`);
  } else {
    if (content.startDate) lines.push(`DTSTART:${formatDate(content.startDate, content.startTime, false)}`);
    if (content.endDate) lines.push(`DTEND:${formatDate(content.endDate, content.endTime, false)}`);
  }

  lines.push(`SUMMARY:${content.title}`);
  if (content.location) lines.push(`LOCATION:${content.location}`);
  if (content.description) lines.push(`DESCRIPTION:${content.description}`);
  lines.push('END:VEVENT', 'END:VCALENDAR');

  return lines.join('\n');
}

export function getDefaultContent(type: QRType): QRContent {
  switch (type) {
    case 'url':
      return { url: 'https://monsite.fr' };
    case 'text':
      return { text: '' };
    case 'wifi':
      return { ssid: '', password: '', security: 'WPA', hidden: false };
    case 'email':
      return { to: '', subject: '', body: '' };
    case 'phone':
      return { phone: '' };
    case 'sms':
      return { phone: '', message: '' };
    case 'vcard':
      return {
        firstName: '',
        lastName: '',
        organization: '',
        phone: '',
        email: '',
        website: '',
        address: '',
        title: '',
      };
    case 'geo':
      return { latitude: '', longitude: '', query: '' };
    case 'event':
      return {
        title: '',
        location: '',
        description: '',
        startDate: '',
        startTime: '',
        endDate: '',
        endTime: '',
        allDay: false,
      };
  }
}
