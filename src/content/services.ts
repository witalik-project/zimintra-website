import type { Lang, ServiceKey } from '../lib/site';
import type { PartId } from './hero';

export type Faq = { q: string; a: string };
export type ServiceText = {
  name: string;
  short: string;
  h1: string;
  title: string;
  description: string;
  intro: string;
  when: string[];
  does: string[];
  premises: string;
  faq: Faq[];
};
export type Service = { key: ServiceKey; part: PartId | null; cases: string[]; text: Record<Lang, ServiceText> };

const PHONE = '+370 611 11584';

export const services: Service[] = [
  {
    key: 'cleaning',
    part: 'hood',
    cases: [],
    text: {
      lt: {
        name: 'Vėdinimo sistemų, ortakių ir gartraukių valymas',
        short: 'Specializuota įranga pašaliname riebalus iš gartraukių ir ortakių, kad būtų laikomasi priešgaisrinės saugos ir higienos reikalavimų.',
        h1: 'Ortakių, gartraukių ir vėdinimo sistemų valymas',
        title: 'Ortakių ir gartraukių valymas restoranams ir parduotuvėms | Zimintra',
        description: 'Valome ortakius, gartraukius ir vėdinimo sistemas specializuota įranga, pašalindami riebalus. Lietuvoje, Latvijoje ir Estijoje.',
        intro: 'Virtuvės gartraukiuose ir ortakiuose kaupiasi riebalai. Juos pašaliname specializuota pramonine įranga, kad sistema atitiktų priešgaisrinės saugos ir higienos reikalavimus.',
        when: [
          'Jūsų virtuvėje veikia gartraukis ir riebalų ortakis.',
          'Norite užtikrinti priešgaisrinę saugą ir higieną.',
          'Ištraukimas pasidarė silpnesnis, o virtuvėje daugiau garų ir dūmų.',
        ],
        does: [
          'Valome gartraukius, ortakius ir vėdinimo sistemas specializuota pramonine įranga.',
          'Pašaliname riebalus, kad sistema atitiktų priešgaisrinės saugos ir higienos reikalavimus.',
          'Jei valydami pastebime gedimą, pavyzdžiui ventiliatoriaus, galime jį sutvarkyti.',
          'Dirbame Lietuvoje, Latvijoje ir Estijoje.',
        ],
        premises: 'Restoranams, kavinėms, prekybos centrams ir kitoms patalpoms, kuriose veikia virtuvės ar bendra vėdinimo sistema.',
        faq: [
          { q: 'Ką apima valymas?', a: 'Vėdinimo sistemų, ortakių ir gartraukių valymą specializuota pramonine įranga, pašalinant riebalus.' },
          { q: 'Kam reikalingas valymas?', a: 'Priešgaisrinei saugai ir higienos reikalavimų laikymuisi.' },
          { q: 'Kuriose šalyse dirbate?', a: 'Lietuvoje, Latvijoje ir Estijoje.' },
          { q: 'Ar galite atvykti skubiai?', a: `Avarinius iškvietimus priimame visą parą, visomis savaitės dienomis. Skambinkite ${PHONE}.` },
        ],
      },
      en: {
        name: 'Ventilation, duct and hood cleaning',
        short: 'We remove grease from hoods and ducts with specialised machinery, for fire safety and hygiene compliance.',
        h1: 'Duct, hood and ventilation system cleaning',
        title: 'Kitchen duct and hood cleaning for restaurants | Zimintra',
        description: 'We clean ducts, extraction hoods and ventilation systems with specialised industrial machinery and remove grease. Lithuania, Latvia and Estonia.',
        intro: 'Grease builds up in kitchen hoods and ducts. We remove it with specialised industrial machinery so the system meets fire safety and hygiene requirements.',
        when: [
          'Your kitchen has an extraction hood and a grease duct.',
          'You want to ensure fire safety and hygiene.',
          'Extraction has become weaker and there is more steam and smoke in the kitchen.',
        ],
        does: [
          'We clean hoods, ducts and ventilation systems with specialised industrial machinery.',
          'We remove grease so the system meets fire safety and hygiene requirements.',
          'If we notice a fault while cleaning, for example in a fan, we can repair it.',
          'We work in Lithuania, Latvia and Estonia.',
        ],
        premises: 'Restaurants, cafés, shopping centres and other premises with a kitchen or shared ventilation system.',
        faq: [
          { q: 'What does cleaning include?', a: 'Cleaning of ventilation systems, ducts and hoods with specialised industrial machinery, removing grease.' },
          { q: 'Why is cleaning needed?', a: 'For fire safety and to meet hygiene requirements.' },
          { q: 'Which countries do you cover?', a: 'Lithuania, Latvia and Estonia.' },
          { q: 'Can you come urgently?', a: `We take emergency calls around the clock, every day. Call ${PHONE}.` },
        ],
      },
    },
  },
  {
    key: 'fans',
    part: 'fan',
    cases: ['talinas-ventiliatorius'],
    text: {
      lt: {
        name: 'Ventiliatorių ir vėdinimo įrenginių priežiūra',
        short: 'Prižiūrime ventiliatorius ir vėdinimo įrenginius, kad oro srautas būtų tinkamas, o sistema veiktų patikimai.',
        h1: 'Ventiliatorių ir vėdinimo įrenginių priežiūra bei remontas',
        title: 'Vėdinimo sistemų ir ventiliatorių priežiūra, remontas | Zimintra',
        description: 'Prižiūrime ir remontuojame ventiliatorius bei vėdinimo įrenginius, programuojame vėdinimo kameras. Lietuvoje, Latvijoje ir Estijoje.',
        intro: 'Ventiliatorius ir vėdinimo įrenginys lemia, kiek oro praeina per visą sistemą. Prižiūrime juos, kad oro srautas būtų optimalus, o veikimas patikimas.',
        when: [
          'Ventiliatorius neįprastai garsiai ar su vibracija veikia.',
          'Trauka silpna arba jos nėra.',
          'Reikia reguliarios vėdinimo įrenginių priežiūros ar jų programavimo.',
        ],
        does: [
          'Prižiūrime ventiliatorius ir vėdinimo įrenginius, kad oro srautas būtų optimalus.',
          'Programuojame vėdinimo kameras.',
          'Remontuojame ventiliatorius. Jei originalo reikėtų laukti ilgai, pritaikome alternatyvų.',
          'Atsargines dalis tiekiame iš Lietuvos, Estijos, Kanados, JAV ir kitų šalių.',
        ],
        premises: 'Restoranams, prekybos vietoms ir viešoms erdvėms su virtuvės ištraukimo ar bendra vėdinimo sistema.',
        faq: [
          { q: 'Ką apima priežiūra?', a: 'Ventiliatorių ir vėdinimo įrenginių techninę priežiūrą, kad būtų užtikrintas optimalus oro srautas ir patikimas veikimas.' },
          { q: 'Ar programuojate vėdinimo kameras?', a: 'Taip, vėdinimo kamerų programavimas yra mūsų paslaugų dalis.' },
          { q: 'Ką darote, jei originalaus ventiliatoriaus reikia laukti?', a: 'Vienu atveju Taline originalaus ventiliatoriaus pristatymas būtų užtrukęs mažiausiai savaitę. Pritaikėme alternatyvų ventiliatorių ir pertvarkėme ortakių sistemą.' },
          { q: 'Iš kur gaunate atsargines dalis?', a: 'Iš Lietuvos, Estijos, Kanados, JAV ir kitų šalių.' },
        ],
      },
      en: {
        name: 'Fan and air handling unit maintenance',
        short: 'We maintain fans and air handling units so airflow stays right and the system runs reliably.',
        h1: 'Fan and air handling unit maintenance and repair',
        title: 'Ventilation system and fan maintenance, repair | Zimintra',
        description: 'We maintain and repair fans and air handling units and programme ventilation units. Lithuania, Latvia and Estonia.',
        intro: 'The fan and the air handling unit decide how much air moves through the whole system. We maintain them for optimal airflow and reliable operation.',
        when: [
          'A fan is unusually loud or vibrating.',
          'The draught is weak or gone.',
          'You need regular maintenance or programming of ventilation units.',
        ],
        does: [
          'We maintain fans and air handling units for optimal airflow.',
          'We programme ventilation units.',
          'We repair fans. If the original would take long to arrive, we fit an alternative.',
          'We source spare parts from Lithuania, Estonia, Canada, the USA and elsewhere.',
        ],
        premises: 'Restaurants, retail sites and public venues with a kitchen extraction or shared ventilation system.',
        faq: [
          { q: 'What does maintenance include?', a: 'Technical maintenance of fans and air handling units, ensuring optimal airflow and reliable operation.' },
          { q: 'Do you programme ventilation units?', a: 'Yes, programming of ventilation units is part of our service.' },
          { q: 'What if the original fan takes long to arrive?', a: 'In one case in Tallinn the original fan would have taken at least a week. We fitted an alternative fan and rebuilt the ductwork.' },
          { q: 'Where do you source spare parts?', a: 'From Lithuania, Estonia, Canada, the USA and elsewhere.' },
        ],
      },
    },
  },
  {
    key: 'ozonators',
    part: 'ozonator',
    cases: ['ryga-ozonatorius'],
    text: {
      lt: {
        name: 'Ozonatorių priežiūra ir remontas',
        short: 'Diagnozuojame, perprogramuojame ir paruošiame ozonatorius eksploatacijai, taip pat juos remontuojame.',
        h1: 'Ozonatorių priežiūra ir remontas',
        title: 'Ozonatorių remontas ir priežiūra | Zimintra',
        description: 'Ozonatorių diagnostika, perprogramavimas, remontas ir paruošimas eksploatacijai Lietuvoje, Latvijoje ir Estijoje.',
        intro: 'Ozonatorius valo ištraukiamą orą. Kai jis rodo klaidą, sustoja visa oro valymo sistema. Nustatome tikrąją priežastį ir sugrąžiname sistemą į darbą.',
        when: [
          'Ozonatorius rodo klaidos pranešimą.',
          'Oro valymo sistema sustojo arba po ilgo neveikimo neįsijungia.',
          'Kitos įmonės nerado gedimo priežasties.',
        ],
        does: [
          'Diagnozuojame ozonatorių ir su juo susijusią sistemą.',
          'Perprogramuojame ozonatorių.',
          'Paruošiame jį eksploatacijai po remonto ar ilgo neveikimo.',
          'Remontuojame ozonatorius.',
        ],
        premises: 'Restoranams, prekybos centrams ir kitoms vietoms, kuriose veikia ištraukiamo oro valymo sistema.',
        faq: [
          { q: 'Ką atliekate su ozonatoriumi?', a: 'Diagnostiką, perprogramavimą, remontą ir paruošimą eksploatacijai.' },
          { q: 'Ozonatorius rodo klaidą. Kas gali būti?', a: 'Techninė apžiūra vietoje nustato tikrąją priežastį. Vienu atveju Rygoje klaidą sukėlė ne pats ozonatorius, o sugedęs automatinis jungiklis pagrindiniame elektros skyde.' },
          { q: 'Kodėl po remonto reikėjo perprogramuoti?', a: 'Minėtu atveju ozonatorius po ilgo neveikimo nebegalėjo automatiškai įsijungti, todėl jį perprogramavome.' },
        ],
      },
      en: {
        name: 'Ozonator service and repair',
        short: 'We diagnose, reprogram and recommission ozonators, and repair them.',
        h1: 'Ozonator service and repair',
        title: 'Ozonator repair and service | Zimintra',
        description: 'Ozonator diagnostics, reprogramming, repair and recommissioning in Lithuania, Latvia and Estonia.',
        intro: 'An ozonator treats the extracted air. When it shows an error, the whole air purification system stops. We find the real cause and get the system running again.',
        when: [
          'The ozonator shows an error message.',
          'The air purification system has stopped or will not start after standing idle.',
          'Other companies could not find the cause.',
        ],
        does: [
          'We diagnose the ozonator and the system around it.',
          'We reprogram the ozonator.',
          'We recommission it after repair or a long idle period.',
          'We repair ozonators.',
        ],
        premises: 'Restaurants, shopping centres and other sites with an extract air treatment system.',
        faq: [
          { q: 'What do you do with an ozonator?', a: 'Diagnostics, reprogramming, repair and recommissioning.' },
          { q: 'My ozonator shows an error. What could it be?', a: 'A technician confirms the real cause on site. In one case in Riga the fault was not the ozonator itself but a defective circuit breaker in the main electrical panel.' },
          { q: 'Why did it need reprogramming after the repair?', a: 'In that case the ozonator could not restart by itself after standing idle for so long, so we reprogrammed it.' },
        ],
      },
    },
  },
  {
    key: 'cooling',
    part: 'ac',
    cases: ['talinas-kondicionierius'],
    text: {
      lt: {
        name: 'Šaldymo ir oro kondicionavimo sistemos',
        short: 'Sertifikuoti F-dujų darbai: remontas, montavimas ir profilaktinė priežiūra.',
        h1: 'Šaldymo įrangos ir kondicionierių remontas, montavimas, priežiūra',
        title: 'Šaldymo įrangos ir kondicionierių remontas | Zimintra',
        description: 'Sertifikuoti F-dujų darbai: šaldymo ir oro kondicionavimo sistemų remontas, montavimas ir profilaktinė priežiūra Baltijos šalyse.',
        intro: 'Šaldymo ir oro kondicionavimo sistemoms atliekame sertifikuotus F-dujų darbus: remontuojame, montuojame ir prižiūrime jas profilaktiškai.',
        when: [
          'Kondicionierius nebeatvėsina patalpos.',
          'Šaldymo kamera ar šaldymo įranga šyla.',
          'Norite sistemą prižiūrėti profilaktiškai arba sumontuoti naują.',
        ],
        does: [
          'Remontuojame šaldymo ir oro kondicionavimo sistemas.',
          'Montuojame šaldymo ir kondicionavimo įrangą.',
          'Atliekame profilaktinę priežiūrą.',
          'Naudojame pažangias diagnostikos priemones sunkiai randamiems gedimams nustatyti.',
        ],
        premises: 'Restoranams, parduotuvėms, prekybos centrams ir kitoms patalpoms su šaldymo ar kondicionavimo įranga.',
        faq: [
          { q: 'Ar turite F-dujų licencijas?', a: 'Taip. F-dujų darbams reikalingas licencijas ir sertifikatus gavome 2025 metais.' },
          { q: 'Kokius darbus atliekate?', a: 'Šaldymo ir oro kondicionavimo sistemų remontą, montavimą ir profilaktinę priežiūrą.' },
          { q: 'Ar randate sunkiai randamus gedimus?', a: 'Vienu atveju Taline penkios vietinės įmonės gedimo priežasties nerado. Mes nustatėme itin mažą šaldymo agento nuotėkį įtrūkusioje veržlėje ant vario vamzdžio jungties ir sutvarkėme sistemą.' },
        ],
      },
      en: {
        name: 'Refrigeration and air conditioning',
        short: 'Certified F-gas work: repair, installation and preventive maintenance.',
        h1: 'Refrigeration and air conditioning repair, installation and maintenance',
        title: 'Refrigeration and air conditioning repair | Zimintra',
        description: 'Certified F-gas work: repair, installation and preventive maintenance of refrigeration and air conditioning systems in the Baltics.',
        intro: 'For refrigeration and air conditioning systems we carry out certified F-gas work: repair, installation and preventive maintenance.',
        when: [
          'An air conditioner no longer cools the room.',
          'A cold room or refrigeration unit is getting warm.',
          'You want preventive maintenance or a new installation.',
        ],
        does: [
          'We repair refrigeration and air conditioning systems.',
          'We install refrigeration and air conditioning equipment.',
          'We carry out preventive maintenance.',
          'We use advanced diagnostic tools to find hard-to-detect faults.',
        ],
        premises: 'Restaurants, shops, shopping centres and other premises with refrigeration or air conditioning equipment.',
        faq: [
          { q: 'Do you hold F-gas licences?', a: 'Yes. We obtained the licences and certification required for F-gas work in 2025.' },
          { q: 'What work do you do?', a: 'Repair, installation and preventive maintenance of refrigeration and air conditioning systems.' },
          { q: 'Can you find faults others missed?', a: 'In one case in Tallinn five local companies had not found the cause. We traced an extremely small refrigerant leak in a cracked nut on a copper pipe joint and restored the system.' },
        ],
      },
    },
  },
  {
    key: 'postconstruction',
    part: null,
    cases: [],
    text: {
      lt: {
        name: 'Valymas po statybų',
        short: 'Paruošiame patalpas saugiam naudojimui po statybų, remonto ar įrangos montavimo.',
        h1: 'Valymas po statybų',
        title: 'Valymas po statybų ir remonto | Zimintra',
        description: 'Postatybinis valymas: paruošiame patalpas saugiam naudojimui po statybų, remonto ar įrangos montavimo. Lietuvoje, Latvijoje ir Estijoje.',
        intro: 'Po statybų, remonto ar įrangos montavimo patalpas reikia paruošti saugiam naudojimui. Tai darome mes.',
        when: [
          'Baigėsi statybos, remontas ar įrangos montavimas.',
          'Patalpas reikia paruošti atidarymui ar naudojimui.',
        ],
        does: [
          'Paruošiame patalpas saugiam naudojimui po statybų, remonto ar montavimo darbų.',
          'Dirbame Lietuvoje, Latvijoje ir Estijoje.',
        ],
        premises: 'Komercinėms patalpoms po statybos, remonto ar įrangos montavimo.',
        faq: [
          { q: 'Kada reikalingas valymas po statybų?', a: 'Baigus statybos, remonto ar įrangos montavimo darbus, prieš pradedant naudoti patalpas.' },
          { q: 'Kuriose šalyse teikiate šią paslaugą?', a: 'Lietuvoje, Latvijoje ir Estijoje.' },
          { q: 'Ar valote ir vėdinimo sistemas?', a: 'Taip, vėdinimo sistemų, ortakių ir gartraukių valymas yra atskira mūsų paslauga.' },
        ],
      },
      en: {
        name: 'Post-construction cleaning',
        short: 'We prepare premises for safe use after construction, renovation or installation.',
        h1: 'Post-construction cleaning',
        title: 'Post-construction and renovation cleaning | Zimintra',
        description: 'Post-construction cleaning: we prepare premises for safe use after construction, renovation or installation. Lithuania, Latvia and Estonia.',
        intro: 'After construction, renovation or equipment installation, premises must be prepared for safe use. That is what we do.',
        when: [
          'Construction, renovation or equipment installation has finished.',
          'The premises must be prepared for opening or use.',
        ],
        does: [
          'We prepare premises for safe use after construction, renovation or installation work.',
          'We work in Lithuania, Latvia and Estonia.',
        ],
        premises: 'Commercial premises after construction, renovation or equipment installation.',
        faq: [
          { q: 'When is post-construction cleaning needed?', a: 'After construction, renovation or installation work, before the premises are put to use.' },
          { q: 'Which countries do you cover?', a: 'Lithuania, Latvia and Estonia.' },
          { q: 'Do you also clean ventilation systems?', a: 'Yes, cleaning of ventilation systems, ducts and hoods is a separate service of ours.' },
        ],
      },
    },
  },
  {
    key: 'emergency',
    part: null,
    cases: ['talinas-ventiliatorius', 'ryga-ozonatorius', 'talinas-kondicionierius'],
    text: {
      lt: {
        name: 'Skubus reagavimas į gedimus',
        short: 'Avarinis iškvietimas prieinamas visą parą, visomis savaitės dienomis. Mažiname prastovas.',
        h1: 'Avarinis vėdinimo ir šaldymo sistemų remontas visą parą',
        title: 'Avarinis vėdinimo ir šaldymo remontas 24/7 | Zimintra',
        description: 'Skubus reagavimas į vėdinimo, kondicionavimo ir šaldymo sistemų gedimus visą parą, visomis savaitės dienomis. Lietuvoje, Latvijoje ir Estijoje.',
        intro: 'Kai sustoja ištraukimas ar šaldymas, kiekviena valanda kainuoja. Avarinius iškvietimus priimame visą parą, visomis savaitės dienomis, kad prastovos būtų kuo trumpesnės.',
        when: [
          'Sustojo oro ištraukimas, o administracija reikalauja skubiai pašalinti gedimą.',
          'Sugedo kondicionierius arba šaldymo įranga.',
          'Kitos įmonės gedimo priežasties nerado.',
        ],
        does: [
          'Atvykstame avariniu atveju bet kurią paros valandą ir bet kurią savaitės dieną.',
          'Nustatome tikrąją gedimo priežastį. Ne kartą išsprendėme gedimus, kurių nepavyko pašalinti 3–5 kitoms vietinėms įmonėms.',
          'Jei reikia, pritaikome sprendimą, kad nereikėtų laukti dalių: Taline restoranas liko veikti nelaukdamas naujo ventiliatoriaus.',
        ],
        premises: 'Restoranams, parduotuvėms, prekybos centrams ir kitoms vietoms, kurioms kenkia prastova.',
        faq: [
          { q: 'Kaip pranešti apie gedimą?', a: `Skambinkite ${PHONE} arba užpildykite avarinę užklausą. Skambutis yra greičiausias būdas.` },
          { q: 'Ar dirbate savaitgaliais ir naktį?', a: 'Taip. Avarinis iškvietimas prieinamas visą parą, visomis savaitės dienomis.' },
          { q: 'Kuriose šalyse atvykstate?', a: 'Lietuvoje, Latvijoje ir Estijoje.' },
          { q: 'Ar išsprendžiate sudėtingus gedimus?', a: 'Taip. Ne kartą išsprendėme technines problemas, kurių nepavyko pašalinti 3–5 kitoms vietinėms įmonėms.' },
        ],
      },
      en: {
        name: 'Emergency response',
        short: 'Emergency call-outs around the clock, every day. We minimise downtime.',
        h1: 'Emergency ventilation and refrigeration repair, 24/7',
        title: 'Emergency ventilation and refrigeration repair 24/7 | Zimintra',
        description: 'Emergency response to ventilation, air conditioning and refrigeration faults around the clock, every day. Lithuania, Latvia and Estonia.',
        intro: 'When extraction or cooling stops, every hour costs. We take emergency calls around the clock, every day, to keep downtime as short as possible.',
        when: [
          'Extraction has stopped and management demands a fast fix.',
          'An air conditioner or refrigeration unit has failed.',
          'Other companies could not find the cause.',
        ],
        does: [
          'We come out in an emergency at any hour, any day of the week.',
          'We find the real cause. We have repeatedly solved faults that 3–5 other local companies could not.',
          'Where needed we adapt the solution so nobody waits for parts: in Tallinn a restaurant stayed open without waiting for a new fan.',
        ],
        premises: 'Restaurants, shops, shopping centres and other sites that cannot afford downtime.',
        faq: [
          { q: 'How do I report a fault?', a: `Call ${PHONE} or fill in the urgent request. Calling is fastest.` },
          { q: 'Do you work at night and on weekends?', a: 'Yes. Emergency call-outs are available around the clock, every day of the week.' },
          { q: 'Which countries do you cover?', a: 'Lithuania, Latvia and Estonia.' },
          { q: 'Can you fix complex faults?', a: 'Yes. We have repeatedly solved technical problems that 3–5 other local companies could not.' },
        ],
      },
    },
  },
];

export const serviceByKey = (k: ServiceKey) => services.find((s) => s.key === k)!;
