// Avvikande opningstider (jul og nyttår) for kalendrane på nettsida.
// Same datoar som components/ChristmasHoursTable.tsx og seo/generate.ts.
export const SPECIAL_HOURS: Record<string, { opens: string; closes: string } | null> = {
  '2026-12-23': null,
  '2026-12-25': { opens: '16:00', closes: '00:00' },
  '2026-12-26': { opens: '16:00', closes: '21:00' },
  '2026-12-27': { opens: '16:00', closes: '00:00' },
  '2026-12-28': null,
  '2026-12-29': null,
  '2026-12-30': { opens: '12:00', closes: '00:00' },
  '2026-12-31': null,
  '2027-01-01': null,
  '2027-01-02': null,
  '2027-01-03': null,
};

const pad = (n: number) => String(n).padStart(2, '0');

/** Gir opningstida i jula for datoen, eller undefined om det er ein vanleg dag. */
export const getSpecialPubHours = (date: Date) => {
  const key = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  if (!(key in SPECIAL_HOURS)) return undefined;
  const h = SPECIAL_HOURS[key];
  return h
    ? { isOpen: true, hours: `${h.opens}—${h.closes}`, label: 'Opningstid i jula' }
    : { isOpen: false, hours: 'Stengt', label: 'Stengt i jula' };
};

/** Når dørene opnar ein gitt dato: opningstida i jula om ho gjeld, elles fallback. */
export const getDoorsOpen = (date: Date, fallback = '12:00') => {
  const key = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  const h = SPECIAL_HOURS[key];
  return h ? h.opens : fallback;
};
