import type { Lang } from '../lib/site';
import home from '../data/pages/home.json';
import about from '../data/pages/about.json';
import contactPage from '../data/pages/contact.json';

const errorsLt = { contact: 'Įveskite telefono numerį arba el. paštą.', phone: 'Įveskite telefono numerį.', email: 'Įveskite teisingą el. paštą.', message: 'Aprašykite savo užklausą.', address: 'Nurodykite objekto adresą.', equipment: 'Pasirinkite įrangą.', summary: 'Pataisykite pažymėtus laukus.', file: 'Failas per didelis arba netinkamo tipo (iki 10 MB, iki 5 failų).' };
const errorsEn = { contact: 'Enter a phone number or an email.', phone: 'Enter a phone number.', email: 'Enter a valid email.', message: 'Describe your request.', address: 'Enter the site address.', equipment: 'Choose the equipment.', summary: 'Fix the marked fields.', file: 'File too large or not allowed (up to 10 MB, up to 5 files).' };

const base = {
  lt: {
    home: 'Pradžia',
    nav: { services: 'Paslaugos', about: 'Apie mus', contact: 'Kontaktai' },
    unconfirmed: 'Nepatvirtinta',
    services: { h2: 'Mūsų paslaugos', lead: 'Kompleksinė inžinerinių sistemų techninė priežiūra, valymas, diagnostika ir remontas verslo klientams.', maintenance: { name: 'Ilgalaikė techninė priežiūra', short: 'Individualūs periodinės įrangos priežiūros sprendimai verslui.' }, emergency: { name: 'Avarinis servisas 24/7', short: 'Skubi pagalba sutrikus įrangos veikimui.' } },
    map: { h2: 'Vienas techninės priežiūros partneris visose Baltijos šalyse', lead: 'Teikiame kompleksines vėdinimo, šaldymo ir oro kondicionavimo sistemų priežiūros paslaugas Lietuvoje, Latvijoje ir Estijoje.', alt: 'Lietuvos, Latvijos ir Estijos žemėlapis', countries: { lt: 'Lietuva', lv: 'Latvija', ee: 'Estija' } },
    contact: { h2: 'Susisiekime', lead: 'Reikalinga techninė priežiūra, įrangos remontas ar ilgalaikis aptarnavimas? Susisiekite su mumis ir aptarsime jūsų verslo poreikius.', phone: 'Telefonas', emergency: 'Avarinis servisas 24/7', email: 'El. paštas', area: 'Veiklos teritorija', details: 'Įmonės rekvizitai', code: 'Įmonės kodas', vat: 'PVM mokėtojo kodas', address: 'Registracijos adresas' },
    footer: { tag: 'Vėdinimo, šaldymo ir oro kondicionavimo sistemų servisas verslui.', emergency: 'Avarinis servisas 24/7', fault: 'Avarinis servisas', nav: 'Navigacija', contacts: 'Kontaktai', areas: 'Lietuva · Latvija · Estija', rights: 'Visos teisės saugomos', privacy: 'Privatumo politika', cookies: 'Slapukų nustatymai', ventilation: 'Vėdinimo sistemos', cooling: 'Šaldymo sistemos' },
    svc: { works: 'Atliekami darbai', related: 'Susijusios paslaugos', fgasTitle: 'Kvalifikuoti šaldymo sistemų specialistai', fgasText: 'Turime fluorintų šiltnamio efektą sukeliančių dujų (F-dujų) darbams reikalingus sertifikatus.', emergency: 'Avarinis servisas 24/7', fault: 'Pranešti apie gedimą', photo: 'Nuotrauka bus pridėta' },
    forms: {
      quote: { h: 'Gauti pasiūlymą', service: 'Dominanti paslauga', servicePh: 'Pasirinkite', company: 'Įmonės pavadinimas', companyPh: 'Įmonė', person: 'Kontaktinis asmuo', personPh: 'Vardas, pavardė', email: 'El. paštas', emailPh: 'vardas@imone.lt', phone: 'Telefonas', phonePh: '+370…', country: 'Objekto šalis', message: 'Jūsų užklausa', messagePh: 'Trumpai aprašykite savo poreikį.', send: 'Siųsti užklausą' },
      fault: { h: 'Pranešti apie gedimą', box: 'Skubi techninė pagalba 24/7', boxNote: 'Jeigu reikalinga neatidėliotina pagalba, skambinkite.', equipment: 'Sugedusi įranga', equipmentPh: 'Pasirinkite įrangos tipą', address: 'Objekto adresas', addressPh: 'Šalis, miestas, adresas', message: 'Gedimo aprašymas', messagePh: 'Trumpai aprašykite, kas nutiko.', send: 'Registruoti gedimą' },
      tabs: { quote: 'Gauti pasiūlymą', fault: 'Pranešti apie gedimą' },
      serviceExtra: ['Ilgalaikė techninės priežiūros sutartis', 'Kita paslauga'],
      equipment: ['Oro kondicionierius', 'Komercinis šaldytuvas', 'Komercinis šaldiklis', 'Šaldymo kamera', 'Ventiliatorius', 'Vėdinimo įrenginys (AHU)', 'Ozonatorius', 'Gartraukis ar ortakiai', 'Kita įranga'],
      countries: ['Lietuva', 'Latvija', 'Estija'],
      attach: 'Pridėti nuotraukas ar dokumentus', attachHint: 'Iki 5 failų, kiekvienas iki 10 MB.', remove: 'Pašalinti',
      hint: 'Kontaktui pakanka nurodyti telefono numerį arba el. paštą.', gdpr: 'Duomenys naudojami atsakymui į jūsų užklausą. Daugiau:', sending: 'Siunčiama…', close: 'Uždaryti',
      errors: errorsLt,
      success: { quote: 'Užklausa gauta', fault: 'Gedimas užregistruotas', ref: 'Užklausos numeris', sent: 'Ką išsiuntėte', next: 'Susisieksime su jumis nurodytais kontaktais. Jei reikia skubiai, skambinkite.' },
      failure: { h: 'Užklausa neišsiųsta', p: 'Nepavyko išsiųsti. Tai, ką įvedėte, nepradingo. Skambinkite arba rašykite el. paštu:', retry: 'Bandyti dar kartą' },
      test: 'Testinė versija: užklausa neišsiųsta',
      labels: { service: 'Paslauga', company: 'Įmonė', person: 'Kontaktinis asmuo', email: 'El. paštas', phone: 'Telefonas', country: 'Šalis', equipment: 'Įranga', address: 'Adresas', message: 'Aprašymas' },
    },
    consent: { h: 'Slapukų nustatymai', p: 'Naudojame būtinus slapukus svetainės veikimui užtikrinti. Jums sutikus, naudojame analitikos ir rinkodaros slapukus svetainės tobulinimui bei reklamos efektyvumo vertinimui.', reject: 'Atmesti nebūtinus', accept: 'Priimti visus', custom: 'Individualūs nustatymai', save: 'Išsaugoti pasirinkimą', necessary: 'Būtini (visada įjungti)', analytics: 'Analitikos', marketing: 'Rinkodaros ir reklamos' },
    breadcrumb: 'Naršymo kelias',
    skip: 'Pereiti prie turinio',
    notFound: { h: 'Puslapio nerasta', p: 'Tokio adreso nėra. Grįžkite į pradžią arba skambinkite.', link: 'Į pradžią' },
  },
  en: {
    home: 'Home',
    nav: { services: 'Services', about: 'About', contact: 'Contact' },
    unconfirmed: 'Unconfirmed',
    services: { h2: 'Our services', lead: 'Complete maintenance, cleaning, diagnostics and repair of engineering systems for business clients.', maintenance: { name: 'Long-term maintenance', short: 'Tailored periodic equipment maintenance for business.' }, emergency: { name: 'Emergency service 24/7', short: 'Urgent help when equipment stops working.' } },
    map: { h2: 'One maintenance partner across the Baltic states', lead: 'We provide complete maintenance of ventilation, refrigeration and air conditioning systems in Lithuania, Latvia and Estonia.', alt: 'Map of Lithuania, Latvia and Estonia', countries: { lt: 'Lithuania', lv: 'Latvia', ee: 'Estonia' } },
    contact: { h2: 'Get in touch', lead: 'Need maintenance, an equipment repair or a long-term service agreement? Contact us and we will discuss what your business needs.', phone: 'Phone', emergency: 'Emergency service 24/7', email: 'Email', area: 'Service area', details: 'Company details', code: 'Company code', vat: 'VAT code', address: 'Registered address' },
    footer: { tag: 'Ventilation, refrigeration and air conditioning service for business.', emergency: 'Emergency service 24/7', fault: 'Emergency service', nav: 'Navigation', contacts: 'Contact', areas: 'Lithuania · Latvia · Estonia', rights: 'All rights reserved', privacy: 'Privacy policy', cookies: 'Cookie settings', ventilation: 'Ventilation systems', cooling: 'Refrigeration systems' },
    svc: { works: 'What we do', related: 'Related services', fgasTitle: 'Qualified refrigeration specialists', fgasText: 'We hold the certificates required for work with fluorinated greenhouse gases (F-gases).', emergency: 'Emergency service 24/7', fault: 'Report a fault', photo: 'Photo to be added' },
    forms: {
      quote: { h: 'Get a quote', service: 'Main service', servicePh: 'Choose', company: 'Company name', companyPh: 'Company', person: 'Contact person', personPh: 'First and last name', email: 'Email', emailPh: 'name@company.com', phone: 'Phone', phonePh: '+370…', country: 'Site country', message: 'Your request', messagePh: 'Briefly describe what you need.', send: 'Send the request' },
      fault: { h: 'Report a fault', box: 'Urgent technical help 24/7', boxNote: 'If you need help right away, call.', equipment: 'Faulty equipment', equipmentPh: 'Choose the equipment type', address: 'Site address', addressPh: 'Country, city, address', message: 'Fault description', messagePh: 'Briefly describe what happened.', send: 'Register the fault' },
      tabs: { quote: 'Get a quote', fault: 'Report a fault' },
      serviceExtra: ['Long-term maintenance agreement', 'Other service'],
      equipment: ['Air conditioner', 'Commercial refrigerator', 'Commercial freezer', 'Cold room', 'Fan', 'Air handling unit (AHU)', 'Ozonator', 'Hood or ducts', 'Other equipment'],
      countries: ['Lithuania', 'Latvia', 'Estonia'],
      attach: 'Add photos or documents', attachHint: 'Up to 5 files, each up to 10 MB.', remove: 'Remove',
      hint: 'A phone number or an email is enough for contact.', gdpr: 'Data is used to reply to your request. More:', sending: 'Sending…', close: 'Close',
      errors: errorsEn,
      success: { quote: 'Request received', fault: 'Fault registered', ref: 'Request number', sent: 'What you sent', next: 'We will contact you using the details you gave. If it is urgent, call.' },
      failure: { h: 'Request not sent', p: 'Sending failed. What you typed is still here. Call or email:', retry: 'Try again' },
      test: 'Test version: request not sent',
      labels: { service: 'Service', company: 'Company', person: 'Contact person', email: 'Email', phone: 'Phone', country: 'Country', equipment: 'Equipment', address: 'Address', message: 'Description' },
    },
    consent: { h: 'Cookie settings', p: 'We use necessary cookies to make the website work. With your consent we also use analytics and marketing cookies to improve the site and measure advertising.', reject: 'Reject non-essential', accept: 'Accept all', custom: 'Customise', save: 'Save choice', necessary: 'Necessary (always on)', analytics: 'Analytics', marketing: 'Marketing and advertising' },
    breadcrumb: 'Breadcrumb',
    skip: 'Skip to content',
    notFound: { h: 'Page not found', p: 'There is no such address. Go back to the start or call us.', link: 'Back to start' },
  },
} satisfies Record<Lang, unknown>;

const compose = (l: Lang) => ({
  ...base[l],
  services: { ...base[l].services, h2: home[l].servicesH2, lead: home[l].servicesLead },
  map: { ...base[l].map, h2: home[l].mapH2, lead: home[l].mapLead },
  contact: { ...base[l].contact, h2: home[l].contactH2, lead: home[l].contactLead },
  about: about[l],
  contactPage: contactPage[l],
});
export const ui = { lt: compose('lt'), en: compose('en') };
