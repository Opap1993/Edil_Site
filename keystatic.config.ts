import { config, fields, collection } from '@keystatic/core';

// One news collection per language. Editors open /keystatic during
// `npm run dev`, pick "Νέα (Ελληνικά)" or "News (English)" and write.
const newsSchema = (lang: 'el' | 'en') => {
  const el = lang === 'el';
  return {
    title: fields.slug({
      name: { label: el ? 'Τίτλος' : 'Title', validation: { isRequired: true } },
      slug: {
        label: 'URL (slug)',
        description: el
          ? 'Με λατινικούς χαρακτήρες, π.χ. nea-grafeia-athina'
          : 'Lowercase, e.g. new-office-athens',
      },
    }),
    date: fields.date({
      label: el ? 'Ημερομηνία' : 'Date',
      defaultValue: { kind: 'today' },
      validation: { isRequired: true },
    }),
    excerpt: fields.text({
      label: el ? 'Σύντομη περίληψη' : 'Short summary',
      multiline: true,
      validation: { isRequired: true, length: { max: 300 } },
    }),
    cover: fields.image({
      label: el ? 'Εικόνα εξωφύλλου' : 'Cover image',
      directory: 'src/assets/news',
      publicPath: '../../../assets/news/',
    }),
    coverAlt: fields.text({
      label: el ? 'Περιγραφή εικόνας (alt)' : 'Image description (alt)',
    }),
    body: fields.markdoc({
      label: el ? 'Κείμενο' : 'Text',
      options: {
        image: {
          directory: 'src/assets/news',
          publicPath: '../../../assets/news/',
        },
      },
    }),
  };
};

// Project categories — keep these values in sync with the service slugs
// in src/data/site.ts so the projects page can filter by service.
const projectCategories = [
  { label: 'Δίκτυα Οπτικών Ινών / Fiber Optic Networks', value: 'fiber-optic-networks' },
  { label: 'Σταθμοί Κινητής / Mobile Sites', value: 'mobile-sites' },
  { label: 'Κέντρα Δεδομένων / Data Centers', value: 'data-centers' },
  { label: 'Ανακαινίσεις Κτιρίων / Building Renovation', value: 'building-renovation' },
  { label: 'Δίκτυα Φυσικού Αερίου / Natural Gas Networks', value: 'natural-gas-networks' },
  { label: 'Σταθμοί Συμπίεσης / Compressor Stations', value: 'compressor-stations' },
  { label: 'Ειδικές Υπηρεσίες / Special Services', value: 'special-services' },
  { label: 'Υπηρεσίες Συντήρησης / Maintenance Services', value: 'maintenance-services' },
];

const projectSchema = (lang: 'el' | 'en') => {
  const el = lang === 'el';
  return {
    title: fields.slug({
      name: { label: el ? 'Τίτλος έργου' : 'Project title', validation: { isRequired: true } },
      slug: {
        label: 'URL (slug)',
        description: el ? 'Με λατινικούς χαρακτήρες, π.χ. ypostathmos-kozanis' : 'Lowercase, e.g. kozani-substation',
      },
    }),
    category: fields.select({
      label: el ? 'Κατηγορία' : 'Category',
      options: projectCategories,
      defaultValue: 'building-renovation',
    }),
    location: fields.text({ label: el ? 'Τοποθεσία' : 'Location' }),
    year: fields.text({ label: el ? 'Έτος' : 'Year' }),
    client: fields.text({ label: el ? 'Πελάτης' : 'Client' }),
    order: fields.integer({
      label: el ? 'Σειρά εμφάνισης' : 'Display order',
      description: el ? 'Μικρότερος αριθμός = εμφανίζεται πρώτο' : 'Lower number = shown first',
      defaultValue: 100,
    }),
    summary: fields.text({
      label: el ? 'Σύντομη περιγραφή' : 'Short description',
      multiline: true,
      validation: { isRequired: true, length: { max: 300 } },
    }),
    cover: fields.image({
      label: el ? 'Κύρια φωτογραφία' : 'Main photo',
      directory: 'src/assets/projects',
      publicPath: '../../../assets/projects/',
    }),
    coverAlt: fields.text({ label: el ? 'Περιγραφή φωτογραφίας (alt)' : 'Photo description (alt)' }),
    gallery: fields.array(
      fields.image({
        label: el ? 'Φωτογραφία' : 'Photo',
        directory: 'src/assets/projects',
        publicPath: '../../../assets/projects/',
      }),
      { label: el ? 'Συλλογή φωτογραφιών' : 'Photo gallery' }
    ),
    body: fields.markdoc({
      label: el ? 'Περιγραφή έργου' : 'Project description',
      options: {
        image: { directory: 'src/assets/projects', publicPath: '../../../assets/projects/' },
      },
    }),
  };
};

export default config({
  storage: { kind: 'local' },
  ui: { brand: { name: 'Company CMS' } },
  collections: {
    projectsEl: collection({
      label: 'Έργα (Ελληνικά)',
      slugField: 'title',
      path: 'src/content/projects/el/*',
      format: { contentField: 'body' },
      entryLayout: 'content',
      columns: ['title', 'year'],
      schema: projectSchema('el'),
    }),
    projectsEn: collection({
      label: 'Projects (English)',
      slugField: 'title',
      path: 'src/content/projects/en/*',
      format: { contentField: 'body' },
      entryLayout: 'content',
      columns: ['title', 'year'],
      schema: projectSchema('en'),
    }),
    newsEl: collection({
      label: 'Νέα (Ελληνικά)',
      slugField: 'title',
      path: 'src/content/news/el/*',
      format: { contentField: 'body' },
      entryLayout: 'content',
      columns: ['title', 'date'],
      schema: newsSchema('el'),
    }),
    newsEn: collection({
      label: 'News (English)',
      slugField: 'title',
      path: 'src/content/news/en/*',
      format: { contentField: 'body' },
      entryLayout: 'content',
      columns: ['title', 'date'],
      schema: newsSchema('en'),
    }),
  },
});
