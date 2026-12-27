import type { Lang, ServiceKey } from '../lib/site';

type Stage = { name: string; text: string; service?: ServiceKey; anchor: string };
export const air: Record<Lang, { rail: string; stop: { label: string; msg: string; report: string; on: string; off: string }; stages: Stage[] }> = {
  lt: {
    rail: 'Oro kelias',
    stop: { label: 'Kas, jei ventiliatorius sustoja?', on: 'Sustojo', off: 'Veikia', msg: 'Trauka dingsta, dūmai ir garai kaupiasi po gartraukiu.', report: 'Pranešti apie šį gedimą' },
    stages: [
      { name: 'Pradžia', text: '', anchor: '0,0,0' },
      { name: 'Virtuvė', text: 'Kepant kyla garai, dūmai ir riebalai. Visa tai turi iškeliauti lauk.', anchor: '-5,1.5,0' },
      { name: 'Gartraukis', text: 'Gartraukis surenka orą virš kepimo įrangos. Valome gartraukius ir pašaliname riebalus.', service: 'cleaning', anchor: '-5,3.7,0' },
      { name: 'Riebalų ortakis', text: 'Ortakis neša orą aukštyn. Valome jį specializuota įranga dėl priešgaisrinės saugos ir higienos.', service: 'cleaning', anchor: '-5,5.2,0.6' },
      { name: 'Ozonatorius', text: 'Ozonatorius valo orą. Diagnozuojame, perprogramuojame ir remontuojame.', service: 'ozonators', anchor: '-1.5,7.5,0' },
      { name: 'Ventiliatorius', text: 'Ventiliatorius sukuria trauką. Prižiūrime ir remontuojame, o jei originalo reikėtų laukti, pritaikome alternatyvų.', service: 'fans', anchor: '2.5,7.7,0' },
      { name: 'Vėdinimo įrenginys', text: 'Įrenginys valdo oro srautą. Prižiūrime jį ir programuojame vėdinimo kameras.', service: 'fans', anchor: '8,7.9,0' },
      { name: 'Lauke', text: 'Į lauką išeina švarus oras. Kai sistema sustoja, atvykstame: avariniai iškvietimai visą parą.', service: 'emergency', anchor: '13,7,0' },
    ],
  },
  en: {
    rail: 'Air path',
    stop: { label: 'What if the fan stops?', on: 'Stopped', off: 'Running', msg: 'The draught is lost and smoke and steam build up under the hood.', report: 'Report this fault' },
    stages: [
      { name: 'Start', text: '', anchor: '0,0,0' },
      { name: 'Kitchen', text: 'Cooking sends up steam, smoke and grease. All of it has to travel outside.', anchor: '-5,1.5,0' },
      { name: 'Hood', text: 'The hood captures the air above the cooking equipment. We clean hoods and remove grease.', service: 'cleaning', anchor: '-5,3.7,0' },
      { name: 'Grease duct', text: 'The duct carries the air upwards. We clean it with specialised machinery, for fire safety and hygiene.', service: 'cleaning', anchor: '-5,5.2,0.6' },
      { name: 'Ozonator', text: 'The ozonator treats the air. We diagnose, reprogram and repair.', service: 'ozonators', anchor: '-1.5,7.5,0' },
      { name: 'Fan', text: 'The fan creates the draught. We maintain and repair it, and if the original would take long, we fit an alternative.', service: 'fans', anchor: '2.5,7.7,0' },
      { name: 'Air handling unit', text: 'The unit controls the airflow. We maintain it and programme ventilation units.', service: 'fans', anchor: '8,7.9,0' },
      { name: 'Outside', text: 'Clean air leaves the building. When the system stops, we show up: emergency call-outs around the clock.', service: 'emergency', anchor: '13,7,0' },
    ],
  },
};
