import type { Lang, ServiceKey } from '../lib/site';

export const partIds = ['hood', 'duct', 'ozonator', 'fan', 'ahu', 'ac', 'coldroom'] as const;
export type PartId = (typeof partIds)[number];

type PartText = { name: string; does: string; we: string; breaks: string; service: ServiceKey };

type HeroText = {
  h1: string;
  lede: string;
  report: string;
  quote: string;
  call: string;
  figure: string;
  partsLabel: string;
  doesLabel: string;
  weLabel: string;
  switchLabel: string;
  switchOn: string;
  switchOff: string;
  repaired: string;
  reportPart: string;
  restore: string;
  moreAbout: string;
  stopped: string;
  hud: { title: string; flow: string; outlet: string; cooling: string; ok: string; low: string; off: string; clean: string; dirty: string };
  parts: Record<PartId, PartText>;
};

export const hero: Record<Lang, HeroText> = {
  lt: {
    h1: 'Kai vėdinimas sustoja, atvykstame.',
    lede: 'Valome, prižiūrime ir remontuojame vėdinimo, oro kondicionavimo ir šaldymo sistemas visose Baltijos šalyse. Avariniai iškvietimai visą parą.',
    report: 'Pranešti apie gedimą',
    quote: 'Gauti pasiūlymą',
    call: 'Skambinti',
    figure: 'Restorano virtuvės vėdinimo ir šaldymo sistema. Pasirinkite dalį ir pažiūrėkite, kas nutinka, kai ji sustoja.',
    partsLabel: 'Sistemos dalys',
    doesLabel: 'Ką daro',
    weLabel: 'Ką daro Zimintra',
    switchLabel: 'Kas, jei sustoja?',
    switchOn: 'Sustojo',
    switchOff: 'Veikia',
    repaired: 'Sutvarkyta. Oras vėl švarėja.',
    reportPart: 'Pranešti apie šį gedimą',
    restore: 'Atstatyti veikimą',
    moreAbout: 'Daugiau apie paslaugą',
    stopped: 'sustojo',
    hud: { title: 'Sistemos rodmenys', flow: 'Oro srautas', outlet: 'Išmetamas oras', cooling: 'Šaldymas', ok: 'Normalus', low: 'Sumažėjęs', off: 'Beveik sustojo', clean: 'Švarus', dirty: 'Nešvarus' },
    parts: {
      hood: {
        name: 'Gartraukis',
        does: 'Surenka garus, dūmus ir riebalus virš kepimo įrangos.',
        we: 'Valome gartraukius ir pašaliname riebalus specializuota įranga, kad būtų laikomasi priešgaisrinės saugos ir higienos reikalavimų.',
        breaks: 'Ištraukimas silpnėja. Dūmai ir garai lieka po gartraukiu.',
        service: 'cleaning',
      },
      duct: {
        name: 'Riebalų ortakis',
        does: 'Išneša ištrauktą orą iš virtuvės į vėdinimo įrenginius.',
        we: 'Valome ortakius specializuota įranga: pašaliname riebalus dėl priešgaisrinės saugos ir higienos.',
        breaks: 'Per ortakį pereina mažiau oro. Dūmai ir garai kaupiasi virtuvėje.',
        service: 'cleaning',
      },
      ozonator: {
        name: 'Ozonatorius',
        does: 'Valo ištraukiamą orą prieš išleidžiant jį lauk.',
        we: 'Diagnozuojame, perprogramuojame ir paruošiame ozonatorius eksploatacijai, taip pat juos remontuojame.',
        breaks: 'Rodoma klaida ir sustoja visa oro valymo sistema. Oras lieka nevalytas.',
        service: 'ozonators',
      },
      fan: {
        name: 'Ventiliatorius',
        does: 'Sukuria traukos jėgą, kuri varo orą per visą sistemą.',
        we: 'Prižiūrime ir remontuojame ventiliatorius. Jei originalo reikėtų laukti, pritaikome alternatyvų.',
        breaks: 'Sparnuotė sulėtėja, trauka dingsta. Dūmai kaupiasi po gartraukiu.',
        service: 'fans',
      },
      ahu: {
        name: 'Vėdinimo įrenginys',
        does: 'Valdo oro srautą: ištraukiamą orą išleidžia lauk.',
        we: 'Prižiūrime vėdinimo įrenginius, kad oro srautas būtų tinkamas ir sistema veiktų patikimai. Programuojame vėdinimo kameras.',
        breaks: 'Oro srautas sumažėja, virtuvė vėdinama prasčiau.',
        service: 'fans',
      },
      ac: {
        name: 'Oro kondicionierius',
        does: 'Vėsina patalpą, kurioje dirba žmonės ir įranga.',
        we: 'Atliekame sertifikuotus F-dujų darbus: remontuojame, montuojame ir profilaktiškai prižiūrime.',
        breaks: 'Patalpoje šyla oras.',
        service: 'cooling',
      },
      coldroom: {
        name: 'Šaldymo kamera',
        does: 'Laiko produktus šaldomus.',
        we: 'Atliekame sertifikuotus F-dujų darbus: remontuojame, montuojame ir profilaktiškai prižiūrime šaldymo įrangą.',
        breaks: 'Kameroje šyla. Produktams kyla pavojus.',
        service: 'cooling',
      },
    },
  },
  en: {
    h1: 'When your ventilation stops, we show up.',
    lede: 'We clean, maintain and repair ventilation, air conditioning and refrigeration systems across the Baltics. Emergency call-outs 24/7.',
    report: 'Report a fault',
    quote: 'Request a quote',
    call: 'Call',
    figure: 'Ventilation and cooling system of a restaurant kitchen. Select a part and see what happens when it stops.',
    partsLabel: 'System parts',
    doesLabel: 'What it does',
    weLabel: 'What Zimintra does',
    switchLabel: 'What if it stops?',
    switchOn: 'Stopped',
    switchOff: 'Running',
    repaired: 'Repaired. The air is clearing again.',
    reportPart: 'Report this fault',
    restore: 'Restore operation',
    moreAbout: 'More about this service',
    stopped: 'stopped',
    hud: { title: 'System readout', flow: 'Airflow', outlet: 'Outlet air', cooling: 'Cooling', ok: 'Normal', low: 'Reduced', off: 'Nearly stopped', clean: 'Clean', dirty: 'Dirty' },
    parts: {
      hood: {
        name: 'Extraction hood',
        does: 'Captures steam, smoke and grease above the cooking equipment.',
        we: 'We clean hoods and remove grease with specialised machinery, for fire safety and hygiene compliance.',
        breaks: 'Extraction weakens. Smoke and steam stay under the hood.',
        service: 'cleaning',
      },
      duct: {
        name: 'Grease duct',
        does: 'Carries the extracted air from the kitchen to the ventilation equipment.',
        we: 'We clean ducts with specialised machinery, removing grease for fire safety and hygiene.',
        breaks: 'Less air gets through the duct. Smoke and steam build up in the kitchen.',
        service: 'cleaning',
      },
      ozonator: {
        name: 'Ozonator',
        does: 'Treats the extracted air before it is released outside.',
        we: 'We diagnose, reprogram and recommission ozonators, and repair them.',
        breaks: 'An error shows and the whole air purification system shuts down. The air stays untreated.',
        service: 'ozonators',
      },
      fan: {
        name: 'Fan',
        does: 'Creates the draught that drives air through the whole system.',
        we: 'We maintain and repair fans. If the original would take too long to arrive, we fit an alternative.',
        breaks: 'The impeller slows and the draught is lost. Smoke builds up under the hood.',
        service: 'fans',
      },
      ahu: {
        name: 'Air handling unit',
        does: 'Controls the airflow and releases the extracted air outside.',
        we: 'We maintain air handling units for optimal airflow and reliable operation, and programme ventilation units.',
        breaks: 'Airflow drops and the kitchen is ventilated less.',
        service: 'fans',
      },
      ac: {
        name: 'Air conditioner',
        does: 'Cools the room where people and equipment work.',
        we: 'We do certified F-gas work: repair, installation and preventive maintenance.',
        breaks: 'The room gets warmer.',
        service: 'cooling',
      },
      coldroom: {
        name: 'Cold room',
        does: 'Keeps food chilled.',
        we: 'We do certified F-gas work: repair, installation and preventive maintenance of refrigeration equipment.',
        breaks: 'The room warms up. The food is at risk.',
        service: 'cooling',
      },
    },
  },
};
