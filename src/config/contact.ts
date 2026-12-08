export const contactConfig = {
  /**
   * Replace these placeholders with verified business contact details.
   * Leave as empty string '' if not yet configured so the UI does not render fake links.
   */
  phoneDisplay: '+91 70281 30022',
  phoneHref: 'tel:+917028130022',
  whatsappNumber: '917028130022',
  email: '', // e.g. 'info@sachconstructionmastery.com'
  officeAddress: '', // Leave empty until verified office address is supplied
  instagramUrl: 'https://www.instagram.com/sach_constructionmastery/',
  instagramHandle: '@sach_constructionmastery',
  defaultWhatsappMessage:
    'Hello, I visited your website and would like to discuss a construction project in Nashik. Please contact me.',
  serviceAreas: [
    'Nashik',
    'Igatpuri',
    'Dindori',
    'Nearby areas within approx. 30 km of Nashik',
  ],
} as const;

export function getWhatsAppUrl(customMessage?: string): string | null {
  if (!contactConfig.whatsappNumber) {
    return null;
  }
  const text = encodeURIComponent(
    customMessage || contactConfig.defaultWhatsappMessage
  );
  return `https://wa.me/${contactConfig.whatsappNumber}?text=${text}`;
}
