import type { Lang } from '../i18n/ui';
import hero1 from '../assets/site/hero-1.jpg';
import hero2 from '../assets/site/hero-2.jpg';
import hero3 from '../assets/site/hero-3.jpg';

// ---- Company details (footer, contact page) ------------------------------
export const company = {
  legalName: 'EDIL HELLAS ΑΤΕΒΕ',
  address: { el: 'ΒΙΠΕ Σίνδου, Οικ. Τετρ. 36, Οδός ΝΒ7, Θεσσαλονίκη', en: 'Sindos Industrial Area, Block 36, NB7 Street, Thessaloniki' },
  phone: '2311 990500-1',
  phoneHref: 'tel:+302311990500',
  email: 'info@edil.gr',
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
    text: { el: 'Φυσικό αέριο, τηλεπικοινωνίες, κατασκευές και διαχείριση αποβλήτων σε όλη την Ελλάδα.', en: 'Natural gas, telecommunications, construction and waste management across Greece.' },
    link: '/company/',
  },
  {
    image: hero2,
    title: { el: 'Δίκτυα Φυσικού Αερίου', en: 'Natural Gas Networks' },
    text: { el: 'Μελέτη, κατασκευή και συντήρηση δικτύων χαμηλής και μέσης πίεσης.', en: 'Design, construction and maintenance of low- and medium-pressure networks.' },
    link: '/services/fysiko-aerio/',
  },
  {
    image: hero3,
    title: { el: 'Τηλεπικοινωνίες', en: 'Telecommunications' },
    text: { el: 'Κατασκευή και συντήρηση σταθμών βάσης κινητής τηλεφωνίας από το 1993.', en: 'Building and maintaining mobile base stations since 1993.' },
    link: '/services/tilepikoinonies/',
  },
  {
    image: hero1,
    title: { el: 'Δημόσια & Ιδιωτικά Έργα', en: 'Public & Private Projects' },
    text: { el: 'Έργα υποδομής, κτίρια, ανακαινίσεις και αποκαταστάσεις διατηρητέων.', en: 'Infrastructure, buildings, renovations and restoration of listed buildings.' },
    link: '/services/dimosia-kai-idiotika-erga/',
  },
];

// ---- Services (one page each at /services/<slug>/) -----------------------
// `body` is HTML: use <p>, <h2>, <h3>, <ul><li>, <strong>.
export const services: {
  slug: string;
  icon: string;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  body: Record<Lang, string>;
}[] = [
  {
    slug: 'fysiko-aerio',
    icon: '🔥',
    title: { el: 'Φυσικό Αέριο', en: 'Natural Gas' },
    summary: {
      el: 'Μελέτη, κατασκευή, συντήρηση δικτύων και ενεργειακή διαχείριση για οικιακούς και βιομηχανικούς πελάτες.',
      en: 'Design, construction and maintenance of gas networks, and energy management for residential and industrial clients.',
    },
    body: {
      el: `
<p>Η EDIL HELLAS ήταν από τις πρώτες εταιρείες στην Ελλάδα που υιοθέτησαν την τεχνολογία του φυσικού αερίου. Παρέχει υπηρεσίες μελέτης, κατασκευής, συντήρησης εξοπλισμού και ενεργειακής διαχείρισης σε οικιακούς και βιομηχανικούς πελάτες, με περισσότερους από 80 μηχανικούς, τεχνικούς και εξειδικευμένους εργάτες και ιδιόκτητο εξοπλισμό.</p>
<h2>Υπηρεσίες</h2>
<ul>
  <li>Κατασκευή δικτύων χαμηλής (4 bar) και μέσης πίεσης (19 bar)</li>
  <li>Κατασκευή παροχετευτικών αγωγών και ανυψωτικών στηλών</li>
  <li>Υπηρεσία ετοιμότητας για επεμβάσεις έκτακτης ανάγκης και συντήρηση δικτύων</li>
  <li>Επιθεώρηση δικτύων (patrolling) και ανίχνευση διαρροών</li>
  <li>Hot-tapping, smart pigging, συστήματα SCADA και καθοδική προστασία</li>
  <li>Υπόγειες διατρήσεις (tunneling) και αξιολόγηση κατάστασης δικτύων</li>
  <li>Σταθμοί CNG για αστική και βιομηχανική χρήση</li>
</ul>
<h2>Ενδεικτικά έργα</h2>
<ul>
  <li><strong>ΤΙΤΑΝ Α.Ε.</strong> — Κατασκευή του εσωτερικού δικτύου φυσικού αερίου στο εργοστάσιο της Ευκαρπίας Θεσσαλονίκης.</li>
  <li><strong>ΕΠΑ Θεσσαλονίκης – ΕΠΑ Θεσσαλίας</strong> — Επεκτάσεις δικτύου πολυαιθυλενίου χαμηλής πίεσης, παροχετευτικοί αγωγοί, ανυψωτικές στήλες και σημεία παροχής, υπηρεσία έκτακτης ανάγκης και συντήρηση χαλύβδινου δικτύου, καθώς και καταμέτρηση μετρητών βιομηχανικών και οικιακών καταναλωτών. Περιοχές: Θεσσαλονίκη, Τρίκαλα, Καρδίτσα.</li>
  <li><strong>Έλεγχοι διαρροών</strong> — Προγραμματισμένη ανίχνευση διαρροών σε δίκτυα χαμηλής και μέσης πίεσης από το 2008, σε Θεσσαλονίκη, Λάρισα, Βόλο, Καρδίτσα και Τρίκαλα.</li>
  <li><strong>ΕΥΑΘ Α.Ε.</strong> — Έλεγχος και συντήρηση καυστήρων και λεβήτων στα κτίρια της εταιρείας.</li>
  <li><strong>Δήμοι και ΝΠΔΔ</strong> — Συντηρήσεις, κατασκευές δικτύων και επεμβάσεις σε δήμους της Θεσσαλονίκης και της Θεσσαλίας.</li>
</ul>`,
      en: `
<p>EDIL HELLAS was one of the first companies in Greece to adopt natural gas technology. It provides design, construction, equipment maintenance and energy management services to residential and industrial clients, with more than 80 engineers, technicians and skilled workers and its own equipment.</p>
<h2>Services</h2>
<ul>
  <li>Construction of low-pressure (4 bar) and medium-pressure (19 bar) networks</li>
  <li>Service lines and risers</li>
  <li>Standby service for emergency interventions and network maintenance</li>
  <li>Network patrolling and leak detection</li>
  <li>Hot-tapping, smart pigging, SCADA systems and cathodic protection</li>
  <li>Tunneling and network condition assessment</li>
  <li>CNG stations for civil and industrial use</li>
</ul>
<h2>Selected projects</h2>
<ul>
  <li><strong>TITAN S.A.</strong> — Internal natural gas network at the Evkarpia plant, Thessaloniki.</li>
  <li><strong>Thessaloniki and Thessaly Gas Supply Companies (EPA)</strong> — Polyethylene low-pressure network extensions, service lines, risers and supply points, emergency service and steel network maintenance, and meter reading for industrial and household customers. Areas: Thessaloniki, Trikala, Karditsa.</li>
  <li><strong>Leak surveys</strong> — Scheduled leak detection on low- and medium-pressure networks since 2008 in Thessaloniki, Larissa, Volos, Karditsa and Trikala.</li>
  <li><strong>EYATH S.A.</strong> — Inspection and maintenance of burners and boilers in the company's buildings.</li>
  <li><strong>Municipalities and public bodies</strong> — Maintenance, network construction and interventions for municipalities in Thessaloniki and Thessaly.</li>
</ul>`,
    },
  },
  {
    slug: 'tilepikoinonies',
    icon: '📡',
    title: { el: 'Τηλεπικοινωνίες', en: 'Telecommunications' },
    summary: {
      el: 'Ανάπτυξη δικτύων, αδειοδότηση, κατασκευή και συντήρηση σταθμών βάσης κινητής τηλεφωνίας σε όλη την Ελλάδα.',
      en: 'Network roll-out, permitting, construction and maintenance of mobile base stations across Greece.',
    },
    body: {
      el: `
<p>Η EDIL HELLAS δραστηριοποιείται στις τηλεπικοινωνίες από το 1993, καλύπτοντας ανάπτυξη δικτύων, εξεύρεση και αδειοδότηση θέσεων, εγκατάσταση και θέση σε λειτουργία εξοπλισμού και συντήρηση σταθμών βάσης. Είναι πιστοποιημένη κατά ISO 9001:2015 για την κατασκευή, εγκατάσταση και συντήρηση σταθμών βάσης κινητής τηλεφωνίας και μπορεί να αναλάβει έργα σε όλη την Ελλάδα. Συνεργάζεται με τους παρόχους κινητής τηλεφωνίας από την αρχή της λειτουργίας τους.</p>
<h2>Μελέτη και σχεδιασμός</h2>
<ul>
  <li>Εξεύρεση θέσεων σταθμών βάσης</li>
  <li>Τοπογραφικοί, στατικοί και αρχιτεκτονικοί έλεγχοι</li>
  <li>Μελέτες Περιβαλλοντικών Επιπτώσεων (ΜΠΕ)</li>
  <li>Αδειοδοτήσεις από ΥΠΑ, ΕΕΤΤ, ΕΕΑΕ, δασαρχεία, αρχαιολογικές και πολεοδομικές υπηρεσίες</li>
</ul>
<h2>Κατασκευή και συντήρηση</h2>
<ul>
  <li>Νέοι σταθμοί βάσης GSM, DCS, UMTS και LTE με κυματοδηγούς, κεραίες, μικροκυματικό εξοπλισμό και μετάδοση PDH/SDH</li>
  <li>Θέση σε λειτουργία BTS και κεραιών σε αστικές και αγροτικές περιοχές</li>
  <li>Εγκατάσταση, ενεργοποίηση και αναβάθμιση μικροκυματικών ζεύξεων και LMDS</li>
  <li>Προκατασκευασμένα οικίσκοι και ιστοί με κλιματισμό, ανορθωτές, συσσωρευτές, ασφάλεια και πυρανίχνευση</li>
  <li>BTS swap, ενσωμάτωση, επαναδιαμόρφωση και εγκατάσταση αναμεταδοτών</li>
  <li>Ηλεκτρολογικές εργασίες και τροφοδοσία σταθμών και κέντρων μεταγωγής (BSC, MSC, MGW, RNC)</li>
  <li>Προληπτική και διορθωτική συντήρηση: Η/Μ συστήματα, ηλεκτροπαραγωγά ζεύγη, κλιματιστικά, υποσταθμοί Μ.Τ., γειώσεις και αντικεραυνική προστασία</li>
  <li>Μελέτη, κατασκευή και ενίσχυση μεταλλικών φορέων</li>
</ul>
<h2>Ενέργεια, μεταφορά και αποθήκευση</h2>
<ul>
  <li>Υβριδική μονάδα ενέργειας για συνεχή τροφοδοσία απομακρυσμένων θέσεων, με τεχνικούς σε 24ωρη ετοιμότητα</li>
  <li>Μεταφορά και εγκατάσταση οικίσκων και ιστών με γερανοφόρα οχήματα</li>
  <li>Αποθήκευση και διαχείριση εξοπλισμού και μεταλλικών κατασκευών</li>
  <li>Άδεια συλλογής, μεταφοράς και προσωρινής αποθήκευσης μεταχειρισμένων συσσωρευτών, λιπαντικών ελαίων και καλωδίων</li>
</ul>
<h2>Σταθερή τηλεφωνία</h2>
<p>Προετοιμασία χώρων (ψευδοδάπεδα, ψύξη), τερματισμοί καλωδίων, εγκατάσταση και έλεγχος εξοπλισμού και προμήθεια προκατασκευασμένων οικίσκων. Ενδεικτικά έργα: επέκταση δικτύου ADSL για ΟΤΕ και TELLAS (υπεργολάβος Alcatel Hellas), αντικατάσταση εξοπλισμού σε Πελοπόννησο, Ήπειρο και Θράκη (υπεργολάβος Ericsson Hellas), καθώς και έργα για την ΕΕΤΤ και την ΤΡΑΜ Α.Ε.</p>
<p>Για την εξυπηρέτηση της ελληνικής και της βαλκανικής αγοράς ιδρύθηκε η θυγατρική <strong>EDIL TELECOM Α.Ε.</strong></p>`,
      en: `
<p>EDIL HELLAS has worked in telecommunications since 1993, covering network roll-out, site acquisition and permitting, equipment installation and commissioning, and base station maintenance. It is ISO 9001:2015 certified for the construction, installation and maintenance of mobile base stations and can deliver projects anywhere in Greece. It has worked with the mobile operators since they started operating.</p>
<h2>Design and planning</h2>
<ul>
  <li>Base station site acquisition</li>
  <li>Topographic, structural and architectural surveys</li>
  <li>Environmental Impact Studies</li>
  <li>Permits from the Civil Aviation Authority, EETT, the Greek Atomic Energy Commission, and forestry, archaeological and planning authorities</li>
</ul>
<h2>Construction and maintenance</h2>
<ul>
  <li>New GSM, DCS, UMTS and LTE base stations, with waveguides, antennas, microwave equipment and PDH/SDH transmission</li>
  <li>BTS and antenna commissioning in urban and rural areas</li>
  <li>Installation, activation and upgrade of microwave links and LMDS</li>
  <li>Prefabricated shelters and masts with air conditioning, rectifiers, batteries, security and fire detection</li>
  <li>BTS swaps, integration, reconfiguration and repeater installation</li>
  <li>Electrical work and power supply for sites and switching centres (BSC, MSC, MGW, RNC)</li>
  <li>Preventive and corrective maintenance: electromechanical systems, generators, air conditioning, MV substations, earthing and lightning protection</li>
  <li>Design, construction and strengthening of steel structures</li>
</ul>
<h2>Energy, transport and storage</h2>
<ul>
  <li>Hybrid energy units for continuous power at remote sites, with technicians on 24-hour call</li>
  <li>Transport and installation of shelters and masts with crane vehicles</li>
  <li>Storage and management of equipment and steel structures</li>
  <li>Licensed collection, transport and temporary storage of used batteries, lubricating oils and cables</li>
</ul>
<h2>Fixed-line telephony</h2>
<p>Site preparation (raised floors, cooling), cable termination, equipment installation and testing, and supply of prefabricated shelters. Selected projects: ADSL network extension for OTE and TELLAS (subcontractor to Alcatel Hellas), equipment replacement in the Peloponnese, Epirus and Thrace (subcontractor to Ericsson Hellas), and projects for EETT and TRAM S.A.</p>
<p>The subsidiary <strong>EDIL TELECOM S.A.</strong> was founded to serve the Greek and Balkan markets.</p>`,
    },
  },
  {
    slug: 'dimosia-kai-idiotika-erga',
    icon: '🏗️',
    title: { el: 'Δημόσια & Ιδιωτικά Έργα', en: 'Public & Private Projects' },
    summary: {
      el: 'Μελέτη και κατασκευή δημόσιων έργων υποδομής και ιδιωτικών κτιρίων, ανακαινίσεις και αποκαταστάσεις.',
      en: 'Design and construction of public infrastructure and private buildings, renovations and restorations.',
    },
    body: {
      el: `
<p>Η EDIL HELLAS είναι εγγεγραμμένη στη Δ' τάξη του Μητρώου Εργοληπτικών Επιχειρήσεων (ΜΕΕΠ). Το τεχνικό και οικονομικό της μέγεθος της επιτρέπει να αναλαμβάνει έργα υποδομής στις κατηγορίες οδοποιίας, οικοδομικών, υδραυλικών, λιμενικών, ηλεκτρομηχανολογικών, βιομηχανικών και ενεργειακών έργων. Διαθέτει συνεχώς ανανεούμενο μηχανολογικό εξοπλισμό, πλήθος μεταφορικών μέσων και έμπειρο επιστημονικό και τεχνικό προσωπικό.</p>
<h2>Υπηρεσίες</h2>
<ul>
  <li>Μελέτη και υλοποίηση δημόσιων και ιδιωτικών έργων</li>
  <li>Κατασκευή και ανακαίνιση κτιρίων κάθε είδους</li>
  <li>Μελέτες περιβαλλοντικών επιπτώσεων και μελέτες για πολεοδομικές άδειες</li>
  <li>Ανέγερση κτιρίων με το σύστημα της αντιπαροχής σε όλη την Ελλάδα</li>
  <li>Μελέτες κτιρίων ιδιαίτερης αρχιτεκτονικής ευαισθησίας</li>
  <li>Ανάπλαση και αποκατάσταση διατηρητέων κτιρίων</li>
</ul>
<h2>Ιδιωτικά έργα</h2>
<p>Εμπορικοί και βιομηχανικοί πελάτες και μεγάλος αριθμός ξενοδοχειακών μονάδων. Η αξιόπιστη κατασκευή, η τήρηση των συμβατικών όρων και η έγκαιρη παράδοση έχουν χαρίσει στην εταιρεία αναγνώριση σε όλη την Ελλάδα.</p>
<h2>Δημόσια έργα</h2>
<p>Πολυετής εμπειρία με μεγάλο αριθμό ολοκληρωμένων έργων και προσωπικό ικανό να παραδίδει έργα υψηλής ποιότητας στο συντομότερο δυνατό χρόνο.</p>
<h2>Ενδεικτικά έργα</h2>
<ul>
  <li><strong>Δίκτυο ύδρευσης Σκάλας Ραχωνίου, Θάσος</strong> — Αντικατάσταση του παλαιού δικτύου του λιμανιού, επέκταση σε περιοχές με προβλήματα και νέοι, ακριβέστεροι μετρητές κατανάλωσης.</li>
  <li><strong>Ακίνητο «Φοίνιξ», Πυλαία Θεσσαλονίκης</strong> — Εσωτερικές διαρρυθμίσεις, τροποποιήσεις όψεων και διαμόρφωση περιβάλλοντος χώρου για την ΟΤΕ Estate Α.Ε.</li>
</ul>`,
      en: `
<p>EDIL HELLAS is registered in Class 4 of the Greek Registry of Construction Companies (MEEP). Its technical and financial capacity allows it to undertake infrastructure projects in road, building, hydraulic, port, electromechanical, industrial and energy works. It has continuously renewed machinery, a large vehicle fleet and experienced scientific and technical staff.</p>
<h2>Services</h2>
<ul>
  <li>Design and delivery of public and private projects</li>
  <li>Construction and renovation of buildings of all types</li>
  <li>Environmental impact studies and studies for planning permits</li>
  <li>Residential construction under the land-for-apartments (antiparochi) scheme throughout Greece</li>
  <li>Studies for buildings of special architectural significance</li>
  <li>Redevelopment and restoration of listed buildings</li>
</ul>
<h2>Private projects</h2>
<p>Commercial and industrial clients and a large number of hotels. Reliable construction, compliance with contract terms and on-time delivery have earned the company recognition across Greece.</p>
<h2>Public projects</h2>
<p>Decades of experience with a large number of completed projects, and staff able to deliver high-quality work in the shortest possible time.</p>
<h2>Selected projects</h2>
<ul>
  <li><strong>Skala Rachoniou water supply network, Thasos</strong> — Replacement of the old harbour network, extension to areas with supply problems, and new, more accurate consumption meters.</li>
  <li><strong>"Phoenix" property, Pylaia, Thessaloniki</strong> — Interior reconfiguration, facade alterations and landscaping for OTE Estate S.A.</li>
</ul>`,
    },
  },
  {
    slug: 'diaxeirisi-aporrimaton',
    icon: '♻️',
    title: { el: 'Διαχείριση Απορριμμάτων – Νέες Τεχνολογίες', en: 'Waste Management – New Technologies' },
    summary: {
      el: 'Αδειοδοτημένη συλλογή, μεταφορά, αξιοποίηση και διάθεση αποβλήτων, και κατασκευή σταθμών μεταφόρτωσης.',
      en: 'Licensed waste collection, transport, recovery and disposal, and construction of transfer stations.',
    },
    body: {
      el: `
<p>Η EDIL HELLAS παρέχει υπηρεσίες συλλογής, μεταφοράς, αξιοποίησης και διάθεσης στερεών αποβλήτων σε ιδιωτικούς και δημόσιους φορείς, καθώς και επίβλεψη εργασιών διαχείρισης αποβλήτων. Συνεργάζεται με ελληνικές και ξένες εταιρείες για τεχνογνωσία και εξοπλισμό, και εφαρμόζει κώδικα δεοντολογίας για την εργατική νομοθεσία, τα δικαιώματα των εργαζομένων και την υγεία και ασφάλεια, με τακτικούς ελέγχους σε εργοτάξια, προμηθευτές και συνεργάτες.</p>
<h2>Κατηγορίες αποβλήτων</h2>
<ul>
  <li>Αδρανή και οικιακά απόβλητα</li>
  <li>Ανακυκλώσιμα υλικά</li>
  <li>Μεταχειρισμένοι συσσωρευτές και μπαταρίες</li>
  <li>Συλλογή και μεταφορά χρησιμοποιημένων λιπαντικών ελαίων</li>
  <li>Αποξήλωση και διαχείριση αμιάντου</li>
</ul>
<h2>Άδειες (για όλη την Ελλάδα)</h2>
<ul>
  <li>Συλλογή και μεταφορά μη επικίνδυνων στερεών αποβλήτων</li>
  <li>Διαχείριση μη επικίνδυνων στερεών αποβλήτων, με προσωρινή αποθήκευση και μεταφόρτωση ογκωδών</li>
  <li>Συλλογή, μεταφορά και αποθήκευση μεταχειρισμένων συσσωρευτών</li>
  <li>Συλλογή και μεταφορά χρησιμοποιημένων λιπαντικών ελαίων</li>
</ul>
<p>Η εταιρεία είναι μέλος των συστημάτων εναλλακτικής διαχείρισης ΣΥΔΕΣΥΣ (συσσωρευτές) και ΕΛΤΕΠΕ (λιπαντικά έλαια) και διαθέτει ιδιόκτητο αδειοδοτημένο χώρο προσωρινής αποθήκευσης και μεταφόρτωσης ογκωδών και αδρανών υλικών στη θέση Αγρόκτημα Νεοχωρούδας του Δήμου Ωραιοκάστρου.</p>
<h2>Πιστοποιημένες δραστηριότητες</h2>
<ul>
  <li>Διαχείριση στερεών αποβλήτων</li>
  <li>Καθαρισμός κοινόχρηστων χώρων και μηχανική σάρωση οδών</li>
  <li>Πλύσιμο κάδων οικιακών απορριμμάτων</li>
  <li>Αποχιονισμός</li>
</ul>
<p>Πιστοποιήσεις: ISO 9001:2015, ISO 14001 και ISO 45001:2018.</p>
<h2>Σταθμοί Μεταφόρτωσης Απορριμμάτων (ΣΜΑ)</h2>
<p>Η εταιρεία μελετά και κατασκευάζει σταθμούς μεταφόρτωσης σε όλη την Ελλάδα, σταθερούς ή κινητούς. Οι ΣΜΑ επιτρέπουν γρήγορη και ασφαλή εκφόρτωση των απορριμματοφόρων, άμεση συμπίεση και κλιμακούμενη χωρητικότητα, ενώ οι περιέκτες μεταφοράς 35–70 m³ μειώνουν τον αριθμό των δρομολογίων.</p>`,
      en: `
<p>EDIL HELLAS provides collection, transport, recovery and disposal of solid waste for private and public bodies, and supervision of waste management operations. It works with Greek and international companies for know-how and equipment, and applies a code of conduct covering labour law, workers' rights and health and safety, with regular checks at worksites and with suppliers and partners.</p>
<h2>Waste categories</h2>
<ul>
  <li>Inert and household waste</li>
  <li>Recyclable materials</li>
  <li>Used batteries and accumulators</li>
  <li>Collection and transport of used lubricating oils</li>
  <li>Asbestos removal and handling</li>
</ul>
<h2>Licences (nationwide)</h2>
<ul>
  <li>Collection and transport of non-hazardous solid waste</li>
  <li>Management of non-hazardous solid waste, including temporary storage and transfer of bulky waste</li>
  <li>Collection, transport and storage of used batteries and accumulators</li>
  <li>Collection and transport of used lubricating oils</li>
</ul>
<p>The company is a member of the national alternative management systems SYDESYS (batteries) and ELTEPE (lubricating oils), and owns a licensed site for temporary storage and transfer of bulky and inert materials in Neochorouda, Municipality of Oraiokastro, Thessaloniki.</p>
<h2>Certified activities</h2>
<ul>
  <li>Solid waste management</li>
  <li>Cleaning of public spaces and mechanical road sweeping</li>
  <li>Household waste bin washing</li>
  <li>Snow clearing</li>
</ul>
<p>Certifications: ISO 9001:2015, ISO 14001 and ISO 45001:2018.</p>
<h2>Waste transfer stations</h2>
<p>The company designs and builds transfer stations throughout Greece, fixed or mobile. Transfer stations allow fast and safe unloading of collection vehicles, immediate compaction and scalable capacity, while 35–70 m³ transport containers reduce the number of trips.</p>`,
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
