// ─────────────────────────────────────────────────────────────
//  Everything guests read lives in this file.
//  The invitation is in Arabic. Only the two venue names
//  (venueName) and the "Itinéraire" button are in Latin letters.
// ─────────────────────────────────────────────────────────────

export const invitation = {
  // language used to print the weekday and the month (Tunisian Arabic: فيفري)
  dateLocale: 'ar-TN',

  couple: {
    first: 'أحمد',
    second: 'تيسير',
    and: 'و',
  },

  cover: {
    openLabel: 'اضغط لفتح الدعوة',
    closeLabel: 'طيّ الدعوة',
    letter: 'دعوة زفاف',
  },

  // the map window of each event; its button is the one French word of the page
  map: {
    open: 'Itinéraire',
    external: 'فتح في خرائط غوغل',
    close: 'إغلاق',
    title: 'خريطة',
  },

  hero: {
    message: 'يتشرّفان بدعوتكم لمشاركتهما أجمل أيّام العمر، فبحضوركم تزداد الفرحة بهجةً والمناسبة بهاءً.',
  },

  events: [
    {
      title: 'حنّة العروسة',
      line: 'أمسيةٌ تتزيّن بالحنّاء والبهجة',
      date: '2027-02-04T20:00', // YYYY-MM-DDTHH:MM (24h)
      time: 'على الساعة الثامنة مساءً',
      venueKind: 'قاعة الأفراح',
      venueName: 'La Perla', // Latin letters
      address: 'قصر هلال',
      mapQuery: 'Salle des fêtes La Perla, Ksar Hellal', // what the Google Maps link searches for
      // the src="..." of the Google Maps "Embed a map" code
      mapEmbed:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6483.265218795397!2d10.873306332900833!3d35.661422311655066!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x130211a260c51c69%3A0xb95a9512c657151b!2sSalle%20des%20f%C3%AAtes%20La%20Perla!5e0!3m2!1sfr!2stn!4v1797360537717!5m2!1sfr!2stn',
    },
    {
      title: 'حفل الزفاف',
      line: 'ليلةٌ يزهو بها الفرح',
      date: '2027-02-05T18:00',
      time: 'على الساعة السادسة مساءً',
      venueKind: 'قاعة',
      venueName: 'Mawazine', // Latin letters
      address: 'قصر هلال',
      mapQuery: 'Salle Mawazine, Ksar Hellal',
      mapEmbed:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6483.265218795397!2d10.873306332900833!3d35.661422311655066!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x130211a3715d6e43%3A0xca62ffa414d73f66!2sMawazine%20Ksar%20Hellal!5e0!3m2!1sfr!2stn!4v1797360645615!5m2!1sfr!2stn',
    },
  ],

  // the calligraphy under the names and under the two days (it is a picture; this is its text)
  phrase: 'وبحضوركم يتمّ لنا الفرح والسرور',
}
