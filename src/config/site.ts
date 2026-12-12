/**
 * Clinic facts. Everything marked `placeholder: true` or wrapped in [[double brackets]]
 * has NOT been supplied by the clinic yet and is rendered with a visible placeholder marker.
 * Replace the values here and the whole site updates.
 */
export const site = {
  name: 'Klinika Dentare Dr. Petriti & Dr. Vlera',
  shortName: 'Dr. Petriti & Dr. Vlera',
  city: 'Prishtinë',

  phone: {
    display: '+383 44 292 393',
    // International format without spaces or "+", used for tel:, WhatsApp and Viber links.
    // Assumes WhatsApp and Viber use the same number as the phone line.
    number: '38344292393',
  },
  email: 'klinikadentaredrpetritidrvlera@gmail.com',
  address: {
    // The street stays in Albanian (as on signs and maps); the city line follows the page language.
    // Non-breaking spaces keep "Lamela B, nr. 3" together on narrow screens
    line1: 'Rruga Muharrem Fejza, Royal City, Lamela B, nr. 3',
    line2: { sq: '10000 Prishtinë, Kosovë', en: '10000 Prishtina, Kosovo', de: '10000 Prishtina, Kosovo' },
  },
  // Exact location of the clinic (latitude,longitude), used for the embedded map and the
  // "open in Google Maps" link. The embed is centred here, where the site draws its own red dot.
  mapQuery: '42.646378,21.172317',

  // Opening hours, confirmed by the clinic. `days` keys are translated in src/i18n.
  // `byAppointment` adds the "appointments recommended" note under that day.
  hours: [
    { days: 'weekdays', time: '10:00–19:00', byAppointment: false },
    { days: 'saturday', time: '11:00–14:00', byAppointment: true },
    { days: 'sunday', time: 'closed', byAppointment: false },
  ],

  social: {
    instagram: '', // e.g. https://www.instagram.com/...
    facebook: '',
  },

  // Online booking form (popup that saves to the database and notifies the admin).
  // OFF for now: every "Book appointment" button just calls the clinic's phone number.
  // Set to `true` to bring the form back — all its code is kept untouched.
  onlineBooking: false,

  // Photographer of the Prishtina photos (src/assets/photos/prishtina-*.jpg), credited on the page.
  cityPhotoCredit: 'Vlera Hoxha',

  // Introductory clinic video. Leave `src` empty until the clinic supplies the file (e.g. /video/klinika.mp4).
  video: { src: '' },
} as const;

export const links = {
  tel: `tel:+${site.phone.number}`,
  whatsapp: `https://wa.me/${site.phone.number}`,
  /** WhatsApp with a ready-to-edit first message. Nothing is sent until the visitor presses send. */
  whatsappWith: (text: string) => `https://wa.me/${site.phone.number}?text=${encodeURIComponent(text)}`,
  viber: `viber://chat?number=%2B${site.phone.number}`,
  maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`,
  // Centred with `ll` rather than `q`, so Google adds no pin of its own under the site's red dot.
  mapEmbed: `https://www.google.com/maps?ll=${encodeURIComponent(site.mapQuery)}&z=16&output=embed`,
};
