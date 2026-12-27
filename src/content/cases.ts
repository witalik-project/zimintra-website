import type { Lang, ServiceKey } from '../lib/site';
import type { PartId } from './hero';

export type CaseText = {
  city: string;
  title: string;
  seoTitle: string;
  description: string;
  h1: string;
  happened: string;
  tried: string;
  cause: string;
  fix: string;
};
export type Case = { key: string; slugs: Record<Lang, string>; part: PartId; service: ServiceKey; text: Record<Lang, CaseText> };

export const cases: Case[] = [
  {
    key: 'talinas-kondicionierius',
    slugs: { lt: 'talinas-kondicionierius', en: 'tallinn-air-conditioning' },
    part: 'ac',
    service: 'cooling',
    text: {
      lt: {
        city: 'Talinas',
        title: 'Kondicionierius, kurio nesutvarkė penkios įmonės',
        seoTitle: 'Kondicionieriaus gedimas Taline: nuotėkis, kurio neradė penkios įmonės | Zimintra',
        description: 'Salės oro kondicionavimas visiškai sustojo. Penkios įmonės neradusios priežasties, Zimintra nustatė itin mažą šaldymo agento nuotėkį ir sutvarkė sistemą.',
        h1: 'Talinas: kondicionierius, kurio nesutvarkė penkios įmonės',
        happened: 'Salės oro kondicionavimo sistema visiškai sustojo.',
        tried: 'Penkios vietinės įmonės apžiūrėjo sistemą, bet gedimo priežasties nerado.',
        cause: 'Slėgio nuostolį sukėlė itin mažas šaldymo agento nuotėkis: įtrūkusi veržlė ant vario vamzdžio jungties. Jungtis įtrūko, nes lauko bloko jungtis buvo sumontuota netinkamai.',
        fix: 'Naudodami pažangias diagnostikos priemones, atsekėme slėgio nuostolį, radome įtrūkusią jungtį, ją sutvarkėme ir visiškai atkūrėme sistemos veikimą.',
      },
      en: {
        city: 'Tallinn',
        title: 'Air conditioning that five companies could not fix',
        seoTitle: 'Air conditioning failure in Tallinn: the leak five companies missed | Zimintra',
        description: 'A hall’s air conditioning failed completely. Five companies found no cause. Zimintra traced an extremely small refrigerant leak and restored the system.',
        h1: 'Tallinn: air conditioning that five companies could not fix',
        happened: 'The air conditioning in a hall had failed completely.',
        tried: 'Five local companies inspected the system and did not find the cause.',
        cause: 'The pressure loss came from an extremely small refrigerant leak: a cracked nut on a copper pipe joint, after the outdoor unit connection had been mounted incorrectly.',
        fix: 'Using advanced diagnostic tools we traced the pressure loss, found the cracked joint, repaired it and fully restored the system.',
      },
    },
  },
  {
    key: 'ryga-ozonatorius',
    slugs: { lt: 'ryga-ozonatorius', en: 'riga-ozonator' },
    part: 'ozonator',
    service: 'ozonators',
    text: {
      lt: {
        city: 'Ryga',
        title: 'Oro valymo sistema, kurią sustabdė vienas jungiklis',
        seoTitle: 'Ozonatoriaus klaida Rygoje: sugedęs automatinis jungiklis | Zimintra',
        description: 'Ozonatorius rodė klaidą ir sustabdė visą oro valymo sistemą. Trys įmonės nesėkmingai bandė, Zimintra rado sugedusį jungiklį skyde ir perprogramavo ozonatorių.',
        h1: 'Ryga: oro valymo sistema, kurią sustabdė vienas jungiklis',
        happened: 'Ozonatorius nuolat rodė klaidos pranešimą, dėl kurio buvo sustabdyta visa oro valymo sistema.',
        tried: 'Trys vietinės įmonės bandė nustatyti ir pašalinti gedimą, tačiau nesėkmingai.',
        cause: 'Sugedęs automatinis jungiklis pagrindiniame elektros valdymo skyde.',
        fix: 'Pakeitėme jungiklį ir perprogramavome ozonatorių, kuris po ilgo neveikimo nebegalėjo automatiškai įsijungti. Sistemos veikimas visiškai atkurtas.',
      },
      en: {
        city: 'Riga',
        title: 'A purification system stopped by one switch',
        seoTitle: 'Ozonator error in Riga: a faulty circuit breaker | Zimintra',
        description: 'An ozonator kept showing an error and shut down the whole air purification system. Three companies failed. Zimintra found a faulty breaker in the panel and reprogrammed the ozonator.',
        h1: 'Riga: a purification system stopped by one switch',
        happened: 'An ozonator kept showing an error, which shut down the whole air purification system.',
        tried: 'Three local companies tried to find and fix the fault, without success.',
        cause: 'A faulty circuit breaker in the main electrical panel.',
        fix: 'We replaced it, then reprogrammed the ozonator, which could not restart by itself after standing idle for so long. The system was fully restored.',
      },
    },
  },
  {
    key: 'talinas-ventiliatorius',
    slugs: { lt: 'talinas-ventiliatorius', en: 'tallinn-extraction-fan' },
    part: 'fan',
    service: 'fans',
    text: {
      lt: {
        city: 'Talinas',
        title: 'Restoranas, išlikęs atidarytas nelaukiant dalių',
        seoTitle: 'Ištraukimo ventiliatoriaus gedimas restorane Taline | Zimintra',
        description: 'Prekybos centro restorane sugedo ištraukimas. Originalaus ventiliatoriaus reikėjo laukti savaitę, todėl Zimintra pritaikė alternatyvų ir pertvarkė ortakius.',
        h1: 'Talinas: restoranas, išlikęs atidarytas nelaukiant dalių',
        happened: 'Prekybos centre esančiame restorane sugedo oro ištraukimo sistema. Dėl neįprastų garsų ir dingusios traukos centro administracija pareikalavo skubiai pašalinti gedimą arba sustabdyti restorano veiklą.',
        tried: 'Originalaus ventiliatoriaus pristatymas būtų užtrukęs mažiausiai savaitę.',
        cause: 'Į sistemą patekęs svetimkūnis išbalansavo ventiliatoriaus sparnuotę. Dėl stiprios vibracijos variklis buvo išplėštas iš korpuso.',
        fix: 'Pritaikėme alternatyvų ventiliatorių ir pertvarkėme ortakių sistemą. Kelias dienas trukę nepertraukiami darbai leido atkurti oro ištraukimą ir išsaugoti restorano veiklą nelaukiant naujos įrangos.',
      },
      en: {
        city: 'Tallinn',
        title: 'A restaurant kept open without waiting for parts',
        seoTitle: 'Extraction fan failure in a Tallinn restaurant | Zimintra',
        description: 'A restaurant’s extraction failed in a shopping centre. The original fan would take a week, so Zimintra fitted an alternative and rebuilt the ductwork.',
        h1: 'Tallinn: a restaurant kept open without waiting for parts',
        happened: 'The extraction system failed in a restaurant inside a shopping centre. Because of unusual noises and lost draught, the centre demanded an urgent repair or closure.',
        tried: 'An original fan would have taken at least a week to arrive.',
        cause: 'A foreign object had unbalanced the fan impeller, and the vibration tore the motor from its housing.',
        fix: 'We fitted an alternative fan and rebuilt the ductwork. Several days of continuous work restored extraction and kept the restaurant running without waiting for new equipment.',
      },
    },
  },
];

export const caseByKey = (k: string) => cases.find((c) => c.key === k)!;
