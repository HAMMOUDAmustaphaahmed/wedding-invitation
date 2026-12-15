// ─────────────────────────────────────────────────────────────
//  Everything guests read lives in this file.
//  The invitation is in Arabic. The few French parts are marked
//  "FR": the cover line, the day labels, and each event's date,
//  time and place.
// ─────────────────────────────────────────────────────────────

export const invitation = {
  // FR — language used to print the dates and times
  dateLocale: 'fr-FR',

  couple: {
    first: 'لينا',
    second: 'آدم',
    and: 'و',
  },

  cover: {
    eyebrow: 'Vous êtes invités', // FR
    openLabel: 'افتح الدعوة',
    letter: 'دعوة زفاف',
  },

  hero: {
    eyebrow: 'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
    message: 'يتشرّفان بدعوتكم لمشاركتهما أجمل أيّام العمر، فبحضوركم تزداد الفرحة بهجةً والمناسبة بهاءً.',
  },

  events: [
    {
      label: 'Premier jour', // FR
      title: 'عقد القران',
      line: 'ميثاقٌ يُكتب بالمودّة والوفاء',
      date: '2027-08-13T17:00', // YYYY-MM-DDTHH:MM (24h)
      venue: 'Nom du lieu', // FR
      address: 'Adresse, Ville', // FR
    },
    {
      label: 'Deuxième jour', // FR
      title: 'حفل الزفاف',
      line: 'ليلةٌ يزهو بها الفرح',
      date: '2027-08-14T20:00',
      venue: 'Nom de la salle', // FR
      address: 'Adresse, Ville', // FR
    },
  ],

  footer: {
    message: 'حضوركم شرفٌ لنا وسرورٌ لقلوبنا',
  },
}
