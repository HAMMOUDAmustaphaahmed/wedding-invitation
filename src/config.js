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
    first: 'تيسير',
    second: 'أحمد',
    and: 'و',
  },

  cover: {
    eyebrow: 'Vous êtes invités', // FR
    openLabel: 'افتح الدعوة',
    letter: 'دعوة زفاف',
  },

  hero: {
    // the Basmala as one calligraphic glyph (U+FDFD); the label is what screen readers say
    eyebrow: '\uFDFD',
    eyebrowLabel: 'بسم الله الرحمن الرحيم',
    message: 'يتشرّفان بدعوتكم لمشاركتهما أجمل أيّام العمر، فبحضوركم تزداد الفرحة بهجةً والمناسبة بهاءً.',
  },

  events: [
    {
      label: 'Premier jour', // FR
      title: 'حنّة العروسة',
      line: 'أمسيةٌ تتزيّن بالحنّاء والبهجة',
      date: '2027-02-04T20:00', // YYYY-MM-DDTHH:MM (24h)
      venue: 'Salle des fêtes La Perla', // FR
      address: 'Ksar Hellal', // FR
      // the src="..." of the Google Maps "Embed a map" code
      mapEmbed:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6483.265218795397!2d10.873306332900833!3d35.661422311655066!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x130211a260c51c69%3A0xb95a9512c657151b!2sSalle%20des%20f%C3%AAtes%20La%20Perla!5e0!3m2!1sfr!2stn!4v1797360537717!5m2!1sfr!2stn',
    },
    {
      label: 'Deuxième jour', // FR
      title: 'حفل الزفاف',
      line: 'ليلةٌ يزهو بها الفرح',
      date: '2027-02-05T18:00',
      venue: 'Salle Mawazine', // FR
      address: 'Ksar Hellal', // FR
      mapEmbed:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6483.265218795397!2d10.873306332900833!3d35.661422311655066!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x130211a3715d6e43%3A0xca62ffa414d73f66!2sMawazine%20Ksar%20Hellal!5e0!3m2!1sfr!2stn!4v1797360645615!5m2!1sfr!2stn',
    },
  ],

  footer: {
    message: 'حضوركم شرفٌ لنا وسرورٌ لقلوبنا',
  },
}
