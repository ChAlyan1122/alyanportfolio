export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  status: 'Verified' | 'In progress' | 'Completed';
  credentialId?: string;
  verifyUrl?: string;
  previewType: 'image' | 'pdf' | 'placeholder';
  previewSrc?: string;
  previewAlt: string;
  description: string;
}

/**
 * To add a new certificate, append an object to this array.
 * Supported previewType values: 'image' (JPG/PNG/WebP in public/), 'pdf' (PDF in public/), or 'placeholder'.
 */
export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'nvtti-ethical-hacking-cybersecurity',
    title: 'Ethical Hacking and Cybersecurity',
    issuer: 'National Vocational & Technical Training Initiative (NVTTI)',
    date: 'December 5, 2025',
    status: 'Verified',
    credentialId: 'NVTTI-A32A956691',
    verifyUrl: 'https://nvtti.pk/certificate-verification/NVTTI-A32A956691',
    previewType: 'image',
    previewSrc: '/certificates/nvtti-ethical-hacking-cybersecurity.jpg',
    previewAlt:
      'Digital certificate confirming Muhammad Alyan is certified in Ethical Hacking and Cybersecurity by NVTTI, issued December 5, 2025',
    description:
      'Digitally verified vocational and technical training certificate in Ethical Hacking and Cybersecurity issued under the Nationwide Virtual & Technical Training Initiative (NVTTI).',
  },
  {
    id: 'huawei-sccd-ai',
    title: 'Huawei SCCD AI',
    issuer: 'Huawei (Program details TODO)',
    date: 'Expected completion: TODO',
    status: 'In progress',
    previewType: 'placeholder',
    previewAlt:
      'Placeholder card for Huawei SCCD AI certification currently in progress',
    description:
      'Certification currently in progress. Expected completion date, verification link, and certificate preview are pending (TODO).',
  },
];
