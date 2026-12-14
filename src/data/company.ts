import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/ui';
import imgHistory from '../assets/headers/company-history.jpg';
import imgFacilities from '../assets/headers/company-facilities.png';
import imgCsr from '../assets/headers/company-csr.jpg';
import imgQuality from '../assets/headers/company-quality.jpg';

// Company sub-pages: used by the menu dropdown, the Company overview cards
// and the side menu on each sub-page. Each one has a page file in
// src/pages/company/<slug>.astro (Greek) and src/pages/en/company/<slug>.astro.
export const companyPages: {
  slug: string;
  image?: ImageMetadata;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
}[] = [
  {
    slug: 'history',
    image: imgHistory,
    title: { el: 'Ιστορία', en: 'History' },
    summary: {
      el: 'Από το 1985 στα τεχνικά έργα και τις υπηρεσίες: ποιοι είμαστε και το όραμά μας.',
      en: 'In technical projects and services since 1985: who we are and our vision.',
    },
  },
  {
    slug: 'facilities',
    image: imgFacilities,
    title: { el: 'Εγκαταστάσεις και ανθρώπινο δυναμικό', en: 'Facilities and people' },
    summary: {
      el: 'Οι εγκαταστάσεις μας σε Θεσσαλονίκη, Αθήνα και Λάρισα και οι άνθρωποί μας.',
      en: 'Our facilities in Thessaloniki, Athens and Larissa, and our people.',
    },
  },
  {
    slug: 'social-responsibility',
    image: imgCsr,
    title: { el: 'Εταιρική Κοινωνική Ευθύνη', en: 'Corporate Social Responsibility' },
    summary: {
      el: 'Η ηθική μας δέσμευση απέναντι στην κοινωνία και το περιβάλλον.',
      en: 'Our ethical commitment to society and the environment.',
    },
  },
  {
    slug: 'quality',
    image: imgQuality,
    title: { el: 'Διασφάλιση ποιότητας', en: 'Quality assurance' },
    summary: {
      el: 'Πιστοποιημένα συστήματα διαχείρισης ποιότητας, περιβάλλοντος και ασφάλειας.',
      en: 'Certified quality, environmental and safety management systems.',
    },
  },
];
