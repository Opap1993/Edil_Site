import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/ui';
import hero1 from '../assets/site/hero-1.jpg';
import hero2 from '../assets/site/hero-2.jpg';
import hero3 from '../assets/site/hero-3.jpg';
// Service photos (cards + service page header). Add more here as they arrive.
import imgDataCenters from '../assets/services/data-centers.jpg';
import imgBuildingRenovation from '../assets/services/building-renovation.jpg';
import imgFiber from '../assets/services/fiber-optics.jpg';
import imgSpecialServices from '../assets/services/special-services.png';
import imgMaintenance from '../assets/services/maintenance-services.png';
import imgNaturalGas from '../assets/services/natural-gas.png';
import imgCompressorStations from '../assets/services/compressor-stations.png';
import imgMobileSites from '../assets/services/mobile-sites.png';

// ---- Company details (footer, contact page) ------------------------------
export const company = {
  legalName: 'EDIL HELLAS ΑΤΕΒΕ',
  address: { el: 'ΒΙΠΕ Σίνδου, Οικ. Τετρ. 36, Οδός ΝΒ7, Θεσσαλονίκη', en: 'Sindos Industrial Area, Block 36, NB7 Street, Thessaloniki' },
  phone: '2311 990500-1',
  phoneHref: 'tel:+302311990500',
  email: 'info@edil.gr',
  linkedin: 'https://www.linkedin.com/company/edil-hellas-sa/',
  vat: 'ΑΦΜ 000000000',      // TODO
  gemi: 'ΓΕΜΗ 000000000000', // TODO
  hours: {
    el: ['Δευτέρα – Παρασκευή: 09:00 – 18:00', 'Σάββατο – Κυριακή: 09:00 – 12:00'],
    en: ['Monday – Friday: 09:00 – 18:00', 'Saturday – Sunday: 09:00 – 12:00'],
  },
};

// ---- Offices (contact page) ----------------------------------------------
export const offices = [
  {
    name: { el: 'Θεσσαλονίκη (Έδρα)', en: 'Thessaloniki (Headquarters)' },
    address: { el: 'ΒΙΠΕ Σίνδου, Οικ. Τετρ. 36, Οδός ΝΒ7', en: 'Sindos Industrial Area, Block 36, NB7 Street' },
    phone: '2311 990500-1', phoneHref: 'tel:+302311990500',
    fax: '2311 990516, 2310 330553',
    map: 'https://www.google.com/maps/search/?api=1&query=EDIL+HELLAS+%CE%91%CE%A4%CE%95%CE%92%CE%95+%CE%A3%CE%AF%CE%BD%CE%B4%CE%BF%CF%82',
  },
  {
    name: { el: 'Αθήνα', en: 'Athens' },
    address: { el: 'Ύδρας 7, 153 44 Γέρακας', en: '7 Ydras Street, 153 44 Gerakas' },
    phone: '211 777 4400', phoneHref: 'tel:+302117774400',
    fax: '210 651 4700',
    map: 'https://www.google.com/maps/search/?api=1&query=%CE%8E%CE%B4%CF%81%CE%B1%CF%82+7+%CE%93%CE%AD%CF%81%CE%B1%CE%BA%CE%B1%CF%82+15344',
  },
  {
    name: { el: 'Λάρισα', en: 'Larissa' },
    address: { el: 'Θεοφράστου 91, Νέα Πολιτεία, 413 35 Λάρισα', en: '91 Theofrastou Street, Nea Politeia, 413 35 Larissa' },
    phone: '2410 620401', phoneHref: 'tel:+302410620401',
    fax: '2410 627309',
    map: 'https://www.google.com/maps/search/?api=1&query=%CE%98%CE%B5%CE%BF%CF%86%CF%81%CE%AC%CF%83%CF%84%CE%BF%CF%85+91+%CE%9B%CE%AC%CF%81%CE%B9%CF%83%CE%B1',
  },
];

// ---- Hero slider ---------------------------------------------------------
export const heroSlides = [
  {
    image: hero1,
    title: { el: 'Τεχνικά έργα και υπηρεσίες από το 1985', en: 'Technical projects and services since 1985' },
    text: { el: 'Τηλεπικοινωνίες, φυσικό αέριο, κέντρα δεδομένων και κτιριακά έργα σε όλη την Ελλάδα.', en: 'Telecommunications, natural gas, data centers and building works across Greece.' },
    link: '/company/',
  },
  {
    image: hero2,
    title: { el: 'Δίκτυα Οπτικών Ινών & Κινητής', en: 'Fiber & Mobile Networks' },
    text: { el: 'Κατασκευή δικτύων οπτικών ινών και σταθμών βάσης κινητής τηλεφωνίας.', en: 'Building fiber optic networks and mobile base stations.' },
    link: '/services/fiber-optic-networks/',
  },
  {
    image: hero3,
    title: { el: 'Δίκτυα Φυσικού Αερίου', en: 'Natural Gas Networks' },
    text: { el: 'Δίκτυα, σταθμοί συμπίεσης και ειδικές υπηρεσίες για το φυσικό αέριο.', en: 'Networks, compressor stations and special services for natural gas.' },
    link: '/services/natural-gas-networks/',
  },
  {
    image: hero1,
    title: { el: 'Συντήρηση με 24ωρη Ετοιμότητα', en: 'Maintenance with 24-hour Standby' },
    text: { el: 'Προληπτική και διορθωτική συντήρηση σταθμών βάσης, δικτύων και εγκαταστάσεων.', en: 'Preventive and corrective maintenance of base stations, networks and installations.' },
    link: '/services/maintenance-services/',
  },
];

// ---- Services (one page each at /services/<slug>/) -----------------------
// `body` is HTML: use <p>, <h2>, <h3>, <ul><li>, <strong>.
// Optional `image` (import it at the top) shows as the service page header.
export const services: {
  slug: string;
  icon: string;
  image?: ImageMetadata;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  body: Record<Lang, string>;
}[] = [
  {
    slug: 'fiber-optic-networks',
    icon: '🔆',
    image: imgFiber,
    title: { el: 'Δίκτυα Οπτικών Ινών', en: 'Fiber Optic Networks' },
    summary: {
      el: 'Μελέτη, αδειοδότηση, κατασκευή και σύνδεση δικτύων οπτικών ινών, από τον κορμό έως τον τελικό χρήστη.',
      en: 'Design, permitting, construction and connection of fiber optic networks, from backbone to end user.',
    },
    body: {
      el: `
<p>Η EDIL HELLAS κατασκευάζει δίκτυα οπτικών ινών για παρόχους τηλεπικοινωνιών, δημόσιους φορείς και ιδιωτικές επιχειρήσεις, αξιοποιώντας την πολυετή εμπειρία της στις σταθερές και κινητές τηλεπικοινωνίες.</p>
<h2>Υπηρεσίες</h2>
<ul>
  <li>Μελέτη όδευσης και αδειοδοτήσεις</li>
  <li>Χωματουργικές εργασίες, εκσκαφές και μικροχαντάκια (microtrenching)</li>
  <li>Τοποθέτηση σωληνώσεων, φρεατίων και καμπινών</li>
  <li>Εγκατάσταση καλωδίων με έλξη ή εμφύσηση</li>
  <li>Συγκολλήσεις (splicing) και τερματισμοί</li>
  <li>Μετρήσεις OTDR και πιστοποίηση δικτύου</li>
  <li>Συνδέσεις FTTH / FTTB σε κτίρια και τελικούς χρήστες</li>
  <li>Τεκμηρίωση και αποτύπωση δικτύου (as-built)</li>
</ul>`,
      en: `
<p>EDIL HELLAS builds fiber optic networks for telecom operators, public bodies and private companies, drawing on its long experience in fixed and mobile telecommunications.</p>
<h2>Services</h2>
<ul>
  <li>Route design and permitting</li>
  <li>Civil works, excavation and microtrenching</li>
  <li>Installation of ducts, manholes and street cabinets</li>
  <li>Cable installation by pulling or blowing</li>
  <li>Splicing and terminations</li>
  <li>OTDR testing and network certification</li>
  <li>FTTH / FTTB connections to buildings and end users</li>
  <li>Network documentation and as-built records</li>
</ul>`,
    },
  },
  {
    slug: 'mobile-sites',
    icon: '📡',
    image: imgMobileSites,
    title: { el: 'Κατασκευή Σταθμών Κινητής Τηλεφωνίας', en: 'Mobile Sites Construction' },
    summary: {
      el: 'Εξεύρεση θέσεων, αδειοδότηση, κατασκευή και θέση σε λειτουργία σταθμών βάσης σε όλη την Ελλάδα.',
      en: 'Site acquisition, permitting, construction and commissioning of base stations across Greece.',
    },
    body: {
      el: `
<p>Η EDIL HELLAS δραστηριοποιείται στις τηλεπικοινωνίες από το 1993 και συνεργάζεται με τους παρόχους κινητής τηλεφωνίας από την αρχή της λειτουργίας τους. Είναι πιστοποιημένη κατά ISO 9001:2015 για την κατασκευή, εγκατάσταση και συντήρηση σταθμών βάσης και αναλαμβάνει έργα σε όλη την Ελλάδα.</p>
<h2>Μελέτη και αδειοδότηση</h2>
<ul>
  <li>Εξεύρεση θέσεων σταθμών βάσης</li>
  <li>Τοπογραφικοί, στατικοί και αρχιτεκτονικοί έλεγχοι</li>
  <li>Μελέτες Περιβαλλοντικών Επιπτώσεων (ΜΠΕ)</li>
  <li>Αδειοδοτήσεις από ΥΠΑ, ΕΕΤΤ, ΕΕΑΕ, δασαρχεία, αρχαιολογικές και πολεοδομικές υπηρεσίες</li>
</ul>
<h2>Κατασκευή και εγκατάσταση</h2>
<ul>
  <li>Νέοι σταθμοί βάσης GSM, DCS, UMTS και LTE, σε αστικές και αγροτικές περιοχές</li>
  <li>Κυματοδηγοί, κεραίες, μικροκυματικός εξοπλισμός και μετάδοση PDH/SDH</li>
  <li>Εγκατάσταση, ενεργοποίηση και αναβάθμιση μικροκυματικών ζεύξεων</li>
  <li>Προκατασκευασμένοι οικίσκοι και ιστοί με κλιματισμό, ανορθωτές, συσσωρευτές, ασφάλεια και πυρανίχνευση</li>
  <li>BTS swap, ενσωμάτωση, επαναδιαμόρφωση και εγκατάσταση αναμεταδοτών</li>
  <li>Μελέτη, κατασκευή και ενίσχυση μεταλλικών φορέων</li>
  <li>Μεταφορά και εγκατάσταση οικίσκων και ιστών με γερανοφόρα οχήματα</li>
</ul>
<p>Για την εξυπηρέτηση της ελληνικής και της βαλκανικής αγοράς ιδρύθηκε η θυγατρική <strong>EDIL TELECOM Α.Ε.</strong></p>`,
      en: `
<p>EDIL HELLAS has worked in telecommunications since 1993 and has partnered with the mobile operators since they started operating. It is ISO 9001:2015 certified for the construction, installation and maintenance of base stations and delivers projects anywhere in Greece.</p>
<h2>Planning and permitting</h2>
<ul>
  <li>Base station site acquisition</li>
  <li>Topographic, structural and architectural surveys</li>
  <li>Environmental Impact Studies</li>
  <li>Permits from the Civil Aviation Authority, EETT, the Greek Atomic Energy Commission, and forestry, archaeological and planning authorities</li>
</ul>
<h2>Construction and installation</h2>
<ul>
  <li>New GSM, DCS, UMTS and LTE base stations in urban and rural areas</li>
  <li>Waveguides, antennas, microwave equipment and PDH/SDH transmission</li>
  <li>Installation, activation and upgrade of microwave links</li>
  <li>Prefabricated shelters and masts with air conditioning, rectifiers, batteries, security and fire detection</li>
  <li>BTS swaps, integration, reconfiguration and repeater installation</li>
  <li>Design, construction and strengthening of steel structures</li>
  <li>Transport and installation of shelters and masts with crane vehicles</li>
</ul>
<p>The subsidiary <strong>EDIL TELECOM S.A.</strong> was founded to serve the Greek and Balkan markets.</p>`,
    },
  },
  {
    slug: 'data-centers',
    icon: '🖥️',
    image: imgDataCenters,
    title: { el: 'Κέντρα Δεδομένων', en: 'Data Centers' },
    summary: {
      el: 'Προετοιμασία χώρων, ηλεκτρομηχανολογικές υποδομές και εγκατάσταση εξοπλισμού για κέντρα δεδομένων και κέντρα μεταγωγής.',
      en: 'Site preparation, electromechanical infrastructure and equipment installation for data centers and switching centers.',
    },
    body: {
      el: `
<p>Με εμπειρία στην προετοιμασία χώρων και την τροφοδοσία κέντρων μεταγωγής τηλεπικοινωνιών (BSC, MSC, MGW, RNC), η EDIL HELLAS υλοποιεί τις υποδομές που χρειάζεται ένα κέντρο δεδομένων για να λειτουργεί αξιόπιστα.</p>
<h2>Υπηρεσίες</h2>
<ul>
  <li>Προετοιμασία χώρων και κτιριακές εργασίες</li>
  <li>Ψευδοδάπεδα και διαμόρφωση αιθουσών εξοπλισμού</li>
  <li>Ηλεκτρικές εγκαταστάσεις, πίνακες, UPS και ηλεκτροπαραγωγά ζεύγη</li>
  <li>Συστήματα ψύξης και κλιματισμού</li>
  <li>Δομημένη καλωδίωση χαλκού και οπτικών ινών, τερματισμοί</li>
  <li>Εγκατάσταση ικριωμάτων (racks) και εξοπλισμού</li>
  <li>Πυρανίχνευση, πυρόσβεση, γειώσεις και συστήματα ασφαλείας</li>
  <li>Έλεγχοι, θέση σε λειτουργία και συντήρηση</li>
</ul>`,
      en: `
<p>With experience in site preparation and power supply for telecom switching centers (BSC, MSC, MGW, RNC), EDIL HELLAS delivers the infrastructure a data center needs to run reliably.</p>
<h2>Services</h2>
<ul>
  <li>Site preparation and building works</li>
  <li>Raised floors and equipment room fit-out</li>
  <li>Electrical installations, switchboards, UPS and generators</li>
  <li>Cooling and air conditioning systems</li>
  <li>Structured copper and fiber cabling, terminations</li>
  <li>Rack and equipment installation</li>
  <li>Fire detection and suppression, earthing and security systems</li>
  <li>Testing, commissioning and maintenance</li>
</ul>`,
    },
  },
  {
    slug: 'building-renovation',
    icon: '🏗️',
    image: imgBuildingRenovation,
    title: { el: 'Ανακαινίσεις Κτιρίων', en: 'Building Renovation' },
    summary: {
      el: 'Ανακαινίσεις, διαρρυθμίσεις και αποκαταστάσεις κτιρίων για ιδιωτικούς και δημόσιους πελάτες.',
      en: 'Renovation, refurbishment and restoration of buildings for private and public clients.',
    },
    body: {
      el: `
<p>Η EDIL HELLAS είναι εγγεγραμμένη στη Δ' τάξη του Μητρώου Εργοληπτικών Επιχειρήσεων (ΜΕΕΠ) και διαθέτει τον εξοπλισμό και το έμπειρο επιστημονικό και τεχνικό προσωπικό για έργα κάθε κλίμακας. Η αξιόπιστη κατασκευή, η τήρηση των συμβατικών όρων και η έγκαιρη παράδοση έχουν χαρίσει στην εταιρεία αναγνώριση σε όλη την Ελλάδα.</p>
<h2>Υπηρεσίες</h2>
<ul>
  <li>Ανακαίνιση γραφείων, εμπορικών και βιομηχανικών κτιρίων</li>
  <li>Ανακαίνιση ξενοδοχειακών μονάδων</li>
  <li>Εσωτερικές διαρρυθμίσεις και τροποποιήσεις όψεων</li>
  <li>Διαμόρφωση περιβάλλοντος χώρου</li>
  <li>Ανάπλαση και αποκατάσταση διατηρητέων κτιρίων</li>
  <li>Μελέτες κτιρίων ιδιαίτερης αρχιτεκτονικής ευαισθησίας</li>
  <li>Μελέτες για πολεοδομικές άδειες</li>
</ul>
<h2>Ενδεικτικό έργο</h2>
<p><strong>Ακίνητο «Φοίνιξ», Πυλαία Θεσσαλονίκης</strong> — Εσωτερικές διαρρυθμίσεις, τροποποιήσεις όψεων και διαμόρφωση περιβάλλοντος χώρου για την ΟΤΕ Estate Α.Ε.</p>`,
      en: `
<p>EDIL HELLAS is registered in Class 4 of the Greek Registry of Construction Companies (MEEP) and has the equipment and experienced scientific and technical staff for projects of any scale. Reliable construction, compliance with contract terms and on-time delivery have earned the company recognition across Greece.</p>
<h2>Services</h2>
<ul>
  <li>Renovation of offices, commercial and industrial buildings</li>
  <li>Hotel renovation</li>
  <li>Interior reconfiguration and facade alterations</li>
  <li>Landscaping and outdoor areas</li>
  <li>Redevelopment and restoration of listed buildings</li>
  <li>Studies for buildings of special architectural significance</li>
  <li>Studies for planning permits</li>
</ul>
<h2>Selected project</h2>
<p><strong>"Phoenix" property, Pylaia, Thessaloniki</strong> — Interior reconfiguration, facade alterations and landscaping for OTE Estate S.A.</p>`,
    },
  },
  {
    slug: 'natural-gas-networks',
    icon: '🔥',
    image: imgNaturalGas,
    title: { el: 'Δίκτυα Φυσικού Αερίου', en: 'Natural Gas Networks' },
    summary: {
      el: 'Κατασκευή και επέκταση δικτύων χαμηλής και μέσης πίεσης, παροχετευτικοί αγωγοί και σημεία παροχής.',
      en: 'Construction and extension of low- and medium-pressure networks, service lines and supply points.',
    },
    body: {
      el: `
<p>Η EDIL HELLAS ήταν από τις πρώτες εταιρείες στην Ελλάδα που υιοθέτησαν την τεχνολογία του φυσικού αερίου. Με περισσότερους από 80 μηχανικούς, τεχνικούς και εξειδικευμένους εργάτες και ιδιόκτητο εξοπλισμό, κατασκευάζει δίκτυα για εταιρείες διανομής, βιομηχανίες και δημόσιους φορείς.</p>
<h2>Υπηρεσίες</h2>
<ul>
  <li>Κατασκευή δικτύων χαμηλής (4 bar) και μέσης πίεσης (19 bar)</li>
  <li>Επεκτάσεις δικτύου πολυαιθυλενίου</li>
  <li>Παροχετευτικοί αγωγοί, ανυψωτικές στήλες και σημεία παροχής</li>
  <li>Εσωτερικά δίκτυα βιομηχανικών εγκαταστάσεων</li>
  <li>Υπόγειες διατρήσεις (tunneling)</li>
</ul>
<h2>Ενδεικτικά έργα</h2>
<ul>
  <li><strong>ΤΙΤΑΝ Α.Ε.</strong> — Εσωτερικό δίκτυο φυσικού αερίου στο εργοστάσιο της Ευκαρπίας Θεσσαλονίκης.</li>
  <li><strong>ΕΠΑ Θεσσαλονίκης – ΕΠΑ Θεσσαλίας</strong> — Επεκτάσεις δικτύου, παροχετευτικοί αγωγοί και ανυψωτικές στήλες σε Θεσσαλονίκη, Τρίκαλα και Καρδίτσα.</li>
  <li><strong>Δήμοι και ΝΠΔΔ</strong> — Κατασκευές δικτύων σε δήμους της Θεσσαλονίκης και της Θεσσαλίας.</li>
</ul>`,
      en: `
<p>EDIL HELLAS was one of the first companies in Greece to adopt natural gas technology. With more than 80 engineers, technicians and skilled workers and its own equipment, it builds networks for distribution companies, industry and public bodies.</p>
<h2>Services</h2>
<ul>
  <li>Construction of low-pressure (4 bar) and medium-pressure (19 bar) networks</li>
  <li>Polyethylene network extensions</li>
  <li>Service lines, risers and supply points</li>
  <li>Internal networks for industrial plants</li>
  <li>Tunneling</li>
</ul>
<h2>Selected projects</h2>
<ul>
  <li><strong>TITAN S.A.</strong> — Internal natural gas network at the Evkarpia plant, Thessaloniki.</li>
  <li><strong>Thessaloniki and Thessaly Gas Supply Companies (EPA)</strong> — Network extensions, service lines and risers in Thessaloniki, Trikala and Karditsa.</li>
  <li><strong>Municipalities and public bodies</strong> — Network construction for municipalities in Thessaloniki and Thessaly.</li>
</ul>`,
    },
  },
  {
    slug: 'compressor-stations',
    icon: '⚙️',
    image: imgCompressorStations,
    title: { el: 'Σταθμοί Συμπίεσης', en: 'Compressor Stations' },
    summary: {
      el: 'Κατασκευή και εγκατάσταση σταθμών συμπίεσης φυσικού αερίου και σταθμών CNG.',
      en: 'Construction and installation of natural gas compressor stations and CNG stations.',
    },
    body: {
      el: `
<p>Η EDIL HELLAS αναλαμβάνει την κατασκευή και εγκατάσταση σταθμών συμπίεσης φυσικού αερίου και σταθμών CNG για αστική και βιομηχανική χρήση, από τα έργα πολιτικού μηχανικού έως τη θέση σε λειτουργία.</p>
<h2>Υπηρεσίες</h2>
<ul>
  <li>Έργα πολιτικού μηχανικού και θεμελιώσεις εξοπλισμού</li>
  <li>Μηχανολογικές εγκαταστάσεις και σωληνώσεις</li>
  <li>Εγκατάσταση συμπιεστών, δεξαμενών αποθήκευσης και διανομέων</li>
  <li>Ηλεκτρολογικές εγκαταστάσεις και αυτοματισμοί</li>
  <li>Όργανα μέτρησης, ελέγχου και συστήματα SCADA</li>
  <li>Συστήματα ασφαλείας και πυροπροστασίας</li>
  <li>Δοκιμές, θέση σε λειτουργία και συντήρηση</li>
</ul>`,
      en: `
<p>EDIL HELLAS builds and installs natural gas compressor stations and CNG stations for civil and industrial use, from civil works through to commissioning.</p>
<h2>Services</h2>
<ul>
  <li>Civil works and equipment foundations</li>
  <li>Mechanical installations and piping</li>
  <li>Installation of compressors, storage vessels and dispensers</li>
  <li>Electrical installations and automation</li>
  <li>Instrumentation, control and SCADA systems</li>
  <li>Safety and fire protection systems</li>
  <li>Testing, commissioning and maintenance</li>
</ul>`,
    },
  },
  {
    slug: 'special-services',
    icon: '🛠️',
    image: imgSpecialServices,
    title: { el: 'Ειδικές Υπηρεσίες', en: 'Special Services' },
    summary: {
      el: 'Hot-tapping, ανίχνευση διαρροών, καθοδική προστασία, smart pigging και άλλες εξειδικευμένες εργασίες.',
      en: 'Hot-tapping, leak detection, cathodic protection, smart pigging and other specialised work.',
    },
    body: {
      el: `
<p>Πέρα από την κατασκευή, η EDIL HELLAS παρέχει εξειδικευμένες υπηρεσίες που απαιτούν ειδικό εξοπλισμό και πιστοποιημένο προσωπικό.</p>
<h2>Υπηρεσίες</h2>
<ul>
  <li>Hot-tapping: συνδέσεις σε αγωγούς υπό πίεση χωρίς διακοπή λειτουργίας</li>
  <li>Επιθεώρηση δικτύων (patrolling) και ανίχνευση διαρροών</li>
  <li>Καθοδική προστασία αγωγών</li>
  <li>Smart pigging και αξιολόγηση κατάστασης δικτύων</li>
  <li>Υπόγειες διατρήσεις (tunneling)</li>
  <li>Υβριδικές μονάδες ενέργειας για συνεχή τροφοδοσία απομακρυσμένων θέσεων</li>
  <li>Μεταφορά και ανύψωση φορτίων με γερανοφόρα οχήματα</li>
</ul>
<h2>Ενδεικτικό έργο</h2>
<p><strong>Έλεγχοι διαρροών</strong> — Προγραμματισμένη ανίχνευση διαρροών σε δίκτυα χαμηλής και μέσης πίεσης από το 2008, σε Θεσσαλονίκη, Λάρισα, Βόλο, Καρδίτσα και Τρίκαλα.</p>`,
      en: `
<p>Beyond construction, EDIL HELLAS provides specialised services that require dedicated equipment and certified staff.</p>
<h2>Services</h2>
<ul>
  <li>Hot-tapping: connections to pressurised pipelines without interrupting supply</li>
  <li>Network patrolling and leak detection</li>
  <li>Cathodic protection of pipelines</li>
  <li>Smart pigging and network condition assessment</li>
  <li>Tunneling</li>
  <li>Hybrid energy units for continuous power at remote sites</li>
  <li>Transport and lifting with crane vehicles</li>
</ul>
<h2>Selected project</h2>
<p><strong>Leak surveys</strong> — Scheduled leak detection on low- and medium-pressure networks since 2008 in Thessaloniki, Larissa, Volos, Karditsa and Trikala.</p>`,
    },
  },
  {
    slug: 'maintenance-services',
    icon: '🔧',
    image: imgMaintenance,
    title: { el: 'Υπηρεσίες Συντήρησης', en: 'Maintenance Services' },
    summary: {
      el: 'Προληπτική και διορθωτική συντήρηση σταθμών βάσης, δικτύων φυσικού αερίου και Η/Μ εγκαταστάσεων, με 24ωρη ετοιμότητα.',
      en: 'Preventive and corrective maintenance of base stations, gas networks and electromechanical installations, with 24-hour standby.',
    },
    body: {
      el: `
<p>Η EDIL HELLAS διατηρεί συνεργεία συντήρησης και τεχνικούς σε 24ωρη ετοιμότητα, ώστε οι εγκαταστάσεις των πελατών της να λειτουργούν χωρίς διακοπές.</p>
<h2>Τηλεπικοινωνίες</h2>
<ul>
  <li>Κτιριακή και Η/Μ συντήρηση σταθμών βάσης</li>
  <li>Κλιματιστικά, ανορθωτές, συσσωρευτές και ηλεκτροπαραγωγά ζεύγη</li>
  <li>Υποσταθμοί Μ.Τ., γειώσεις και αντικεραυνική προστασία</li>
  <li>Συντήρηση πύργων: έλεγχος κοχλιών, βαφές, έλεγχος γειώσεων</li>
  <li>Λειτουργική υποστήριξη σταθμών (πρόσβαση, μεταφορά προσωπικού)</li>
</ul>
<h2>Φυσικό αέριο</h2>
<ul>
  <li>Υπηρεσία ετοιμότητας για επεμβάσεις έκτακτης ανάγκης</li>
  <li>Συντήρηση χαλύβδινων δικτύων και δικτύων πολυαιθυλενίου</li>
  <li>Καταμέτρηση μετρητών βιομηχανικών και οικιακών καταναλωτών</li>
  <li>Έλεγχος και συντήρηση καυστήρων και λεβήτων</li>
</ul>
<h2>Ενδεικτικά έργα</h2>
<ul>
  <li><strong>TIM Hellas</strong> — Κτιριακή συντήρηση 400 σταθμών βάσης, Η/Μ συντήρηση και συντήρηση πύργων.</li>
  <li><strong>ΕΥΑΘ Α.Ε.</strong> — Έλεγχος και συντήρηση καυστήρων και λεβήτων στα κτίρια της εταιρείας.</li>
</ul>`,
      en: `
<p>EDIL HELLAS keeps maintenance crews and technicians on 24-hour standby, so its clients' installations keep running without interruption.</p>
<h2>Telecommunications</h2>
<ul>
  <li>Building and electromechanical maintenance of base stations</li>
  <li>Air conditioning, rectifiers, batteries and generators</li>
  <li>MV substations, earthing and lightning protection</li>
  <li>Tower maintenance: bolt checks, painting, earthing checks</li>
  <li>Operational support (site access, staff transport)</li>
</ul>
<h2>Natural gas</h2>
<ul>
  <li>Standby service for emergency interventions</li>
  <li>Maintenance of steel and polyethylene networks</li>
  <li>Meter reading for industrial and household customers</li>
  <li>Inspection and maintenance of burners and boilers</li>
</ul>
<h2>Selected projects</h2>
<ul>
  <li><strong>TIM Hellas</strong> — Building maintenance of 400 base stations, electromechanical and tower maintenance.</li>
  <li><strong>EYATH S.A.</strong> — Inspection and maintenance of burners and boilers in the company's buildings.</li>
</ul>`,
    },
  },
];

// ---- Stats block ---------------------------------------------------------
export const stats = [
  { value: 496, decimals: 0, suffix: '+', label: { el: 'Ολοκληρωμένα Έργα', en: 'Completed Projects' } },
  { value: 2.8, decimals: 1, suffix: ' GW', label: { el: 'Διασυνδεδεμένα Έργα', en: 'Interconnected Projects' } },
  { value: 272, decimals: 0, suffix: '', label: { el: 'Μηχανικοί', en: 'Engineers' } },
  { value: 419, decimals: 0, suffix: '+', label: { el: 'Πιστοποιημένοι Συνεργάτες', en: 'Certified Partners' } },
];
