import type { Lang, ServiceKey } from '../lib/site';

export type Stage = { name: string; text: string; service: ServiceKey; anchor: string; cons: string; t?: [number, number] };
type Branch = { tab: string; tabNote: string; sw: string; stages: Stage[] };
type Air = {
  h1: string; lede: string; quote: string; call: string; more: string; prev: string; next: string; steps: string; sim: string; report: string; sceneLabel: string; temp: string;
  vent: Branch; cool: Branch;
};

const ventCons = 'Trauka dingsta, dūmai ir garai kaupiasi po gartraukiu.';
const ventConsEn = 'The draught is lost and smoke and steam build up under the hood.';

export const air: Record<Lang, Air> = {
  lt: {
    h1: 'Prižiūrime sistemas. Užtikriname jūsų veiklos tęstinumą.',
    lede: 'Profesionali vėdinimo, oro kondicionavimo ir šaldymo sistemų priežiūra, valymas bei remontas visose Baltijos šalyse.',
    quote: 'Gauti pasiūlymą', call: 'Skambinti', more: 'Daugiau apie paslaugą', prev: 'Ankstesnis etapas', next: 'Kitas etapas', steps: 'Etapai', sim: 'Iliustracinė simuliacija', report: 'Pranešti apie gedimą',
    sceneLabel: 'Interaktyvi 3D iliustracija', temp: 'Temperatūra',
    vent: {
      tab: 'Vėdinimo sistemų priežiūra ir ortakių valymas', tabNote: 'Virtuvės ištraukimas, vėdinimo kameros', sw: 'Kas, jei ventiliatorius sustoja?',
      stages: [
        { name: 'Virtuvė', text: 'Profesionaliose virtuvėse gaminant maistą susidaro garai, dūmai, riebalų dalelės ir kvapai. Efektyvi vėdinimo sistema padeda užtikrinti saugią, higienišką ir komfortišką darbo aplinką.', service: 'cleaning', anchor: '-5,1.6,0', cons: ventCons },
        { name: 'Gartraukiai', text: 'Gartraukiai surenka gaminimo metu susidarančius garus, dūmus ir riebalų daleles. Atliekame profesionalų gartraukių valymą ir priežiūrą, padedančius užtikrinti higieną bei sumažinti gaisro riziką.', service: 'cleaning', anchor: '-5,3.6,0', cons: ventCons },
        { name: 'Filtrai', text: 'Filtrai sulaiko riebalų daleles ir kitus oro teršalus, o aktyvintos anglies filtrai padeda mažinti kvapus. Atliekame filtrų valymą, keitimą ir parinkimą pagal sistemos poreikius.', service: 'filters', anchor: '-5,2.8,0', cons: ventCons },
        { name: 'Riebaliniai ortakiai', text: 'Eksploatacijos metu ortakių viduje kaupiasi riebalai ir kiti teršalai, didinantys gaisro riziką bei mažinantys sistemos efektyvumą. Atliekame profesionalų ortakių valymą specializuota įranga.', service: 'cleaning', anchor: '-5,5.2,0.6', cons: ventCons },
        { name: 'Ozonatoriai', text: 'Ozonatoriai naudojami ištraukiamo oro kvapams ir organiniams teršalams mažinti. Atliekame ozonavimo sistemų diagnostiką, techninę priežiūrą, parametrų nustatymą ir remontą.', service: 'ozonators', anchor: '-1.5,7.5,0', cons: ventCons },
        { name: 'Ventiliatoriai', text: 'Ventiliatoriai užtikrina reikiamą oro srautą sistemoje. Atliekame jų diagnostiką, priežiūrą, remontą ir keitimą. Esant poreikiui, pritaikome laikinus techninius sprendimus, siekdami sumažinti verslo prastovas.', service: 'fans', anchor: '2.5,7.7,0', cons: ventCons },
        { name: 'Vėdinimo įrenginiai (AHU)', text: 'Vėdinimo kameros užtikrina oro apdorojimą ir cirkuliaciją pastatuose. Atliekame kompleksinę jų techninę priežiūrą, filtrų keitimą, šildymo ir vėsinimo sekcijų remontą, automatikos diagnostiką bei valdymo sistemų programavimą.', service: 'ahu', anchor: '8,7.9,0', cons: ventCons },
        { name: 'Oro išmetimas į aplinką', text: 'Tinkamai prižiūrima vėdinimo sistema užtikrina efektyvų užteršto oro pašalinimą ir padeda sumažinti kvapų bei teršalų poveikį aplinkai.', service: 'cleaning', anchor: '13.5,7.2,0', cons: ventCons },
      ],
    },
    cool: {
      tab: 'Šaldymo ir oro kondicionavimo sistemų priežiūra', tabNote: 'Kondicionieriai, šaldytuvai, šaldikliai, kameros', sw: 'Kas, jei šaldymas sustoja?',
      stages: [
        { name: 'Restoranas', text: 'Patikimai veikiančios šaldymo ir oro kondicionavimo sistemos padeda užtikrinti maisto produktų saugą, komfortišką aplinką ir sklandžią verslo veiklą. Atliekame profesionalią įrangos diagnostiką, techninę priežiūrą ir remontą.', service: 'ac', anchor: '', cons: 'Kai sustoja šaldymas, kyla temperatūra salėje, virtuvėje ir kamerose.' },
        { name: 'Oro kondicionieriai', text: 'Oro kondicionavimo sistemos užtikrina komfortišką patalpų mikroklimatą. Atliekame komercinių oro kondicionavimo sistemų diagnostiką, profilaktinę priežiūrą, valymą, remontą ir šaltnešio nuotėkio patikrą.', service: 'ac', anchor: '-7.5,3.7,0', cons: 'Salėje kaista oras, svečiams nebėra komforto.', t: [22, 31] },
        { name: 'Komerciniai šaldytuvai', text: 'Komerciniai šaldytuvai užtikrina tinkamas maisto produktų laikymo sąlygas. Atliekame šaldymo įrangos diagnostiką, techninę priežiūrą, remontą ir susidėvėjusių komponentų keitimą, padėdami išvengti produkcijos nuostolių.', service: 'fridges', anchor: '0.2,2.7,-1.8', cons: 'Produktai įšyla, o juos gali tekti išmesti.', t: [4, 13] },
        { name: 'Šaldikliai', text: 'Šaldikliai skirti ilgalaikiam produktų laikymui žemoje temperatūroje. Atliekame komercinių šaldiklių diagnostiką, profilaktinę priežiūrą ir remontą, šalindami temperatūros palaikymo bei kitus eksploatacijos sutrikimus.', service: 'freezers', anchor: '3.8,2.7,-1.8', cons: 'Šaldyti produktai pradeda tirpti.', t: [-18, -4] },
        { name: 'Šaldymo kameros', text: 'Šaldymo kameros užtikrina kontroliuojamas didelio kiekio produktų laikymo sąlygas. Atliekame šaldymo ir užšaldymo kamerų techninę priežiūrą, gedimų diagnostiką, šaldymo agregatų, automatikos bei kitų sistemos komponentų remontą.', service: 'coldrooms', anchor: '9.2,3.4,-1.5', cons: 'Dideli produktų kiekiai gali sugesti.', t: [2, 14] },
      ],
    },
  },
  en: {
    h1: 'We maintain your systems. We keep your business running.',
    lede: 'Professional maintenance, cleaning and repair of ventilation, air conditioning and refrigeration systems across the Baltic states.',
    quote: 'Get a quote', call: 'Call', more: 'More about the service', prev: 'Previous stage', next: 'Next stage', steps: 'Stages', sim: 'Illustrative simulation', report: 'Report a fault',
    sceneLabel: 'Interactive 3D illustration', temp: 'Temperature',
    vent: {
      tab: 'Ventilation maintenance and duct cleaning', tabNote: 'Kitchen extraction, air handling units', sw: 'What if the fan stops?',
      stages: [
        { name: 'Kitchen', text: 'Cooking in a professional kitchen produces steam, smoke, grease particles and odours. An effective ventilation system helps keep the working environment safe, hygienic and comfortable.', service: 'cleaning', anchor: '-5,1.6,0', cons: ventConsEn },
        { name: 'Extraction hoods', text: 'Hoods capture the steam, smoke and grease particles produced while cooking. We clean and maintain hoods professionally, which helps keep the kitchen hygienic and lowers the fire risk.', service: 'cleaning', anchor: '-5,3.6,0', cons: ventConsEn },
        { name: 'Filters', text: 'Filters trap grease particles and other airborne contaminants, and activated carbon filters help reduce odours. We clean, replace and select filters to suit your system.', service: 'filters', anchor: '-5,2.8,0', cons: ventConsEn },
        { name: 'Grease ducts', text: 'During operation, grease and other contaminants build up inside ducts, raising the fire risk and reducing system efficiency. We clean ducts professionally with specialised machinery.', service: 'cleaning', anchor: '-5,5.2,0.6', cons: ventConsEn },
        { name: 'Ozonators', text: 'Ozonators reduce odours and organic contaminants in extracted air. We diagnose, maintain, set up and repair ozonation systems.', service: 'ozonators', anchor: '-1.5,7.5,0', cons: ventConsEn },
        { name: 'Fans', text: 'Fans provide the airflow the system needs. We diagnose, maintain, repair and replace them. Where needed we apply temporary technical solutions to reduce business downtime.', service: 'fans', anchor: '2.5,7.7,0', cons: ventConsEn },
        { name: 'Air handling units (AHU)', text: 'Air handling units treat and circulate air in buildings. We carry out their complete maintenance, filter replacement, repair of heating and cooling sections, automation diagnostics and programming of control systems.', service: 'ahu', anchor: '8,7.9,0', cons: ventConsEn },
        { name: 'Release to the outside', text: 'A properly maintained ventilation system removes contaminated air efficiently and helps reduce the impact of odours and pollutants on the surroundings.', service: 'cleaning', anchor: '13.5,7.2,0', cons: ventConsEn },
      ],
    },
    cool: {
      tab: 'Refrigeration and air conditioning maintenance', tabNote: 'Air conditioners, fridges, freezers, cold rooms', sw: 'What if cooling stops?',
      stages: [
        { name: 'Restaurant', text: 'Reliable refrigeration and air conditioning help keep food safe, the space comfortable and the business running smoothly. We carry out professional equipment diagnostics, maintenance and repair.', service: 'ac', anchor: '', cons: 'When cooling stops, temperatures rise in the hall, the kitchen and the cold rooms.' },
        { name: 'Air conditioners', text: 'Air conditioning keeps premises comfortable. We diagnose, maintain, clean and repair commercial air conditioning systems and check for refrigerant leaks.', service: 'ac', anchor: '-7.5,3.7,0', cons: 'The hall heats up and guests lose their comfort.', t: [22, 31] },
        { name: 'Commercial refrigerators', text: 'Commercial refrigerators keep food in the right conditions. We diagnose, maintain and repair refrigeration equipment and replace worn components, helping you avoid product losses.', service: 'fridges', anchor: '0.2,2.7,-1.8', cons: 'Food warms up and may have to be thrown away.', t: [4, 13] },
        { name: 'Freezers', text: 'Freezers store food long term at low temperature. We diagnose, maintain and repair commercial freezers and fix temperature control and other operating faults.', service: 'freezers', anchor: '3.8,2.7,-1.8', cons: 'Frozen products start to thaw.', t: [-18, -4] },
        { name: 'Cold rooms', text: 'Cold rooms provide controlled storage for large quantities of food. We maintain cold and freezer rooms, diagnose faults and repair refrigeration units, automation and other components.', service: 'coldrooms', anchor: '9.2,3.4,-1.5', cons: 'Large quantities of product can spoil.', t: [2, 14] },
      ],
    },
  },
};
