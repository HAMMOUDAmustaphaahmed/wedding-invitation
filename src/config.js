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
    letter: 'دعوة',
  },

  hero: {
    eyebrow: 'قلبان على وعدٍ واحد',
    message: 'اختارا أن يكملا العمر معًا، ويسعدهما أن تكونوا أوّل الشاهدين على بداية الحكاية.',
  },

  events: [
    {
      label: 'Premier jour', // FR
      title: 'عقد القران',
      line: 'حين يُكتب الوعد',
      date: '2027-08-13T17:00', // YYYY-MM-DDTHH:MM (24h)
      venue: 'Nom du lieu', // FR
      address: 'Adresse, Ville', // FR
    },
    {
      label: 'Deuxième jour', // FR
      title: 'حفل الزفاف',
      line: 'ليلةٌ تكتمل فيها الفرحة',
      date: '2027-08-14T20:00',
      venue: 'Nom de la salle', // FR
      address: 'Adresse, Ville', // FR
    },
  ],

  footer: {
    message: 'بحضوركم تكتمل فرحتنا',
  },
}
