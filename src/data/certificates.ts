import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/ui';
import iso2539 from '../assets/certificates/2539.png';
import iso4530 from '../assets/certificates/4530.png';
import iso4531 from '../assets/certificates/4531.png';
import iso4532 from '../assets/certificates/4532.png';
import iso4835 from '../assets/certificates/4835.png';
import iso4836 from '../assets/certificates/4836.png';
import iso22301 from '../assets/certificates/22301.png';
import iso27001 from '../assets/certificates/27001.png';
import iso25391 from '../assets/certificates/25391.png';
import iso27701 from '../assets/certificates/27701.png';
import iso37001 from '../assets/certificates/37001.png';
import iso25392 from '../assets/certificates/25391.png';
import iso48351 from '../assets/certificates/48351.png';
import iso39001 from '../assets/certificates/39001.png';
import iso50001 from '../assets/certificates/50001.png';
import iso48352 from '../assets/certificates/48352.png';
import iso48353 from '../assets/certificates/48353.png';
import iso48361 from '../assets/certificates/48361.png';
import iso48362 from '../assets/certificates/48362.png';
import iso48363 from '../assets/certificates/48363.png';
import iso160226 from '../assets/certificates/160226.png';
import iso2705192 from '../assets/certificates/2705192.png';
import iso2705193 from '../assets/certificates/2705193.png';
import iso2705194 from '../assets/certificates/2705194.png';



// ---- Certificates (home page carousel) ------------------------------------
// image: a picture of the certificate, put in src/assets/certificates/ and
//        imported here, e.g. import iso9001 from '../assets/certificates/iso-9001.jpg';
//        Without an image, the card shows the standard's name instead.
// pdf:   optional; the full certificate in public/files/certificates/,
//        e.g. '/files/certificates/iso-9001.pdf'. Clicking the card opens it.
export const certificates: {
  code: string;
  image?: ImageMetadata;
  pdf?: string;
  title: Record<Lang, string>;
}[] = [
  {
    code: 'ISO 9001:2539',
    image: iso2539,
    title: { el: 'Σύστημα Διαχείρισης Ποιότητας', en: 'Quality Management System' },
  },
  {
    code: 'ISO 9001:4530',
    image: iso4530,
    title: { el: 'Σύστημα Διαχείρισης Ποιότητας', en: 'Quality Management System' },
  },
  {
    code: 'ISO 14001:4531',
    image: iso4531,
    title: { el: 'Σύστημα Διαχείρισης Περιβαλλοντικής Ευαισθησίας', en: 'Environmental Management System' },
  },
  {
    code: 'ISO 45001:4532',
    image: iso4532,
    title: { el: 'Σύστημα Διαχείρισης Υγείας και Ασφάλειας στην Εργασία', en: 'Occupational Health and Safety Management System' },
  },

  {
    code: 'ISO 14001:4835',
    image: iso4835,
    title: { el: 'Σύστημα Διαχείρισης Περιβαλλοντικής Ευαισθησίας', en: 'Environmental Management System' },
  },
  {
    code: 'ISO 22301:2019',
    image: iso22301,
    title: { el: 'Σύστημα Διαχείρισης Επιβίωσης', en: 'Business Continuity Management System' },
  },
  {
    code: 'ISO 27001:2013',
    image: iso27001,
    title: { el: 'Σύστημα Διαχείρισης Ασφάλειας Πληροφοριών', en: 'Information Security Management System' },
  },
  {
    code: 'ISO 45001:4836',
    image: iso4836,
    title: { el: 'Σύστημα Διαχείρισης Υγείας και Ασφάλειας στην Εργασία', en: 'Occupational Health and Safety Management System' },
  },

  {
    code: 'ISO 9001:25391',
    image: iso25391,
    title: { el: 'Σύστημα Διαχείρισης Ποιότητας', en: 'Quality Management System' },
  },
  {
    code: 'ISO 27701:2019',
    image: iso27701,
    title: { el: 'Σύστημα Διαχείρισης Προστασίας Προσωπικών Δεδομένων', en: 'Privacy Management System' },
  },
  {
    code: 'ISO 37001:2016',
    image: iso37001,
    title: { el: 'Σύστημα Διαχείρισης Αντικειμενικής Ελέγχου', en: 'Anti-Corruption Management System' },
  },
  {
    code: 'ISO 9001:25392',
    image: iso25392,
    title: { el: 'Σύστημα Διαχείρισης Ποιότητας', en: 'Quality Management System' },
  },

  {
    code: 'ISO 14001:48351',
    image: iso48351,
    title: { el: 'Σύστημα Περιβαλλοντικής Διαχείρισης', en: 'Environmental Management System' },
  },
  {
    code: 'ISO 39001:2012',
    image: iso39001,
    title: { el: 'Σύστημα Διαχείρισης Υγείας και Ασφάλειας στην Εργασία', en: 'Occupational Health and Safety Management System' },
  },
  {
    code: 'ISO 50001:2011',
    image: iso50001,
    title: { el: 'Σύστημα Διαχείρισης Ενέργειας', en: 'Energy Management System' },
  },
  {
    code: 'ISO 14001:48352',
    image: iso48352,
    title: { el: 'Σύστημα Διαχείρισης Περιβαλλοντικής Ευαισθησίας', en: 'Environmental Management System' },
  },

  {
    code: 'ISO 14001:48353',
    image: iso48353,
    title: { el: 'Σύστημα Διαχείρισης Περιβαλλοντικής Ευαισθησίας', en: 'Environmental Management System' },
  },
  {
    code: 'ISO 45001:48361',
    image: iso48361,
    title: { el: 'Σύστημα Διαχείρισης Υγείας και Ασφάλειας στην Εργασία', en: 'Occupational Health and Safety Management System' },
  },
  {
    code: 'ISO 45001:48362',
    image: iso48362,
    title: { el: 'Σύστημα Διαχείρισης Υγείας και Ασφάλειας στην Εργασία', en: 'Occupational Health and Safety Management System' },
  },
  {
    code: 'ISO 45001:48363',
    image: iso48363,
    title: { el: 'Σύστημα Διαχείρισης Υγείας και Ασφάλειας στην Εργασία', en: 'Occupational Health and Safety Management System' },
  },

  {
    code: 'ISO 200001:1602261',
    image: iso160226,
    title: { el: 'Σύστημα Διαχείρισης Ποιότητας', en: 'Quality Management System' },
  },
  {
    code: 'ISO 9001:2705192',
    image: iso2705192,
    title: { el: 'Σύστημα Διαχείρισης Ασφάλειας Πληροφοριών', en: 'Information Security Management System' },
  },
  {
    code: 'ISO 14001:2705193',
    image: iso2705193,
    title: { el: 'Σύστημα Διαχείρισης Ασφάλειας Πληροφοριών', en: 'Information Security Management System' },
  },
  {
    code: 'ISO 45001:2705194',
    image: iso2705194,
    title: { el: 'Σύστημα Διαχείρισης Ασφάλειας Πληροφοριών', en: 'Information Security Management System' },
  }
];
