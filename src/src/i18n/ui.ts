// All interface text in one place. Page content lives in src/data and the CMS.
export const languages = { el: 'ΕΛ', en: 'EN' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'el';

export const ui = {
  el: {
    'site.name': 'Edil Hellas S.A.',
    'site.tagline': 'Τεχνικά έργα και υπηρεσίες από το 1985',
    'nav.home': 'Αρχική',
    'nav.company': 'Η Εταιρεία',
    'nav.services': 'Υπηρεσίες',
    'nav.projects': 'Έργα',
    'nav.news': 'Νέα',
    'nav.careers': 'Καριέρα',
    'nav.contact': 'Επικοινωνία',
    'cta.more': 'Περισσότερα',
    'cta.contact': 'Επικοινωνήστε μαζί μας',
    'home.intro.title': 'Η Εταιρεία μας',
    'home.services.title': 'Τομείς Δραστηριότητας',
    'home.news.title': 'Τελευταία Νέα',
    'home.news.all': 'Όλα τα νέα',
    'home.stats.title': 'Η εμπειρία μας σε αριθμούς',
    'projects.title': 'Έργα',
    'projects.subtitle': 'Επιλεγμένα έργα που έχουμε ολοκληρώσει',
    'projects.back': '← Όλα τα έργα',
    'projects.empty': 'Δεν υπάρχουν ακόμη έργα.',
    'projects.location': 'Τοποθεσία',
    'projects.year': 'Έτος',
    'projects.client': 'Πελάτης',
    'projects.category': 'Κατηγορία',
    'projects.all': 'Όλα',
    'news.title': 'Νέα',
    'news.back': '← Όλα τα νέα',
    'news.empty': 'Δεν υπάρχουν ακόμη άρθρα.',
    'contact.title': 'Επικοινωνία',
    'contact.name': 'Ονοματεπώνυμο',
    'contact.email': 'Email',
    'contact.phone': 'Τηλέφωνο',
    'contact.message': 'Μήνυμα',
    'contact.consent': 'Συμφωνώ με την επεξεργασία των στοιχείων μου σύμφωνα με την Πολιτική Απορρήτου.',
    'contact.send': 'Αποστολή',
    'footer.rights': 'Με επιφύλαξη παντός δικαιώματος.',
    'footer.privacy': 'Πολιτική Απορρήτου',
    'footer.cookies': 'Πολιτική Cookies',
  },
  en: {
    'site.name': 'Edil Hellas S.A.',
    'site.tagline': 'Technical projects and services since 1985',
    'nav.home': 'Home',
    'nav.company': 'Company',
    'nav.services': 'Services',
    'nav.projects': 'Projects',
    'nav.news': 'News',
    'nav.careers': 'Careers',
    'nav.contact': 'Contact',
    'cta.more': 'Learn more',
    'cta.contact': 'Contact us',
    'home.intro.title': 'About us',
    'home.services.title': 'Business Areas',
    'home.news.title': 'Latest News',
    'home.news.all': 'All news',
    'home.stats.title': 'Experience in numbers',
    'projects.title': 'Projects',
    'projects.subtitle': 'Selected projects we have completed',
    'projects.back': '← All projects',
    'projects.empty': 'No projects yet.',
    'projects.location': 'Location',
    'projects.year': 'Year',
    'projects.client': 'Client',
    'projects.category': 'Category',
    'projects.all': 'All',
    'news.title': 'News',
    'news.back': '← All news',
    'news.empty': 'No articles yet.',
    'contact.title': 'Contact',
    'contact.name': 'Full name',
    'contact.email': 'Email',
    'contact.phone': 'Phone',
    'contact.message': 'Message',
    'contact.consent': 'I agree to the processing of my data according to the Privacy Policy.',
    'contact.send': 'Send',
    'footer.rights': 'All rights reserved.',
    'footer.privacy': 'Privacy Policy',
    'footer.cookies': 'Cookie Policy',
  },
} as const;

export type UIKey = keyof (typeof ui)['el'];

export function t(lang: Lang, key: UIKey): string {
  return ui[lang][key] ?? ui[defaultLang][key];
}

/** Prefix a path with the language: path('en', '/news/') -> '/en/news/' */
export function path(lang: Lang, p: string): string {
  const clean = p.startsWith('/') ? p : `/${p}`;
  return lang === defaultLang ? clean : `/${lang}${clean}`;
}

/** The same page in the other language, used by the language switcher. */
export function switchPath(currentPath: string, target: Lang): string {
  const withoutLang = currentPath.replace(/^\/en(?=\/|$)/, '') || '/';
  return path(target, withoutLang);
}

export function formatDate(lang: Lang, d: Date): string {
  return d.toLocaleDateString(lang === 'el' ? 'el-GR' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
