/**
 * Centralized Wedding Data Configuration
 * --------------------------------------------------------------------------
 * Every name, date, timing, phone number, venue detail, and photo slot is
 * kept here so updates (such as adding real bride & groom portraits later)
 * only require editing this single file.
 */

export const weddingData = {
  monogram: 'A & W',
  bride: {
    name: 'Alisha Faisal Bhatti',
    shortName: 'Alisha',
    initials: 'A',
    role: 'Bride',
    photoUrl: '/images/bride-portrait.jpg',
    photoPosition: '56% top',
  },
  groom: {
    name: 'Waleed-ul-Haq Kayani',
    shortName: 'Waleed',
    initials: 'W',
    role: 'Groom',
    photoUrl: '/images/groom-portrait.jpg',
    photoPosition: '55% top',
  },

  welcome: {
    eyebrow: 'You Are Cordially Invited',
    subtitle: 'To Celebrate The Wedding Of',
    splitDate: {
      left: 'Wed – Thu',
      center: '20–21',
      right: 'January 2027',
    },
    ctaLabel: 'Open Your Invitation',
  },

  bismillah: {
    arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    translation: 'In the Name of Allah, the Most Beneficent and the Most Merciful',
    prayersHeading: 'With Special Prayers For',
    inMemoryOf: 'Mr. & Mrs. Khadaam Hussain Bhatti (Late)',
    hosts: 'Mr. & Mrs. Faisal Hussain Bhatti',
    inviteLine:
      'Request the pleasure of your company at the wedding ceremony of our beloved daughter',
    quote:
      'Come celebrate with us, bless the couple, and share in the memories we are about to make.',
    quoteSignature: 'With love, Mr. & Mrs. Faisal Hussain Bhatti',
  },

  celebration: {
    heading: 'The Celebration',
    subtitle: 'Two auspicious evenings, two families, and a lifetime of blessings.',
  },

  events: {
    mehndi: {
      id: 'mehndi',
      title: 'Rasm-e-Hina / Mehndi',
      badge: 'Programme (In Sha Allah)',
      dayLabel: 'Wednesday',
      dayNumber: '20',
      monthYear: 'January 2027',
      fullDate: 'Wednesday, 20th January 2027',
      schedule: [
        { label: 'Reception of Guests', time: '6:30 PM', icon: 'users' },
        { label: 'Mehndi', time: '8:00 PM', icon: 'sparkles' },
        { label: 'Dinner', time: '9:00 PM', icon: 'utensils' },
      ],
    },
    barat: {
      id: 'barat',
      title: 'Barat',
      badge: 'Reception of Barat',
      subBadge: 'Programme (In Sha Allah)',
      dayLabel: 'Thursday',
      dayNumber: '21',
      monthYear: 'January 2027',
      fullDate: 'Thursday, 21st January 2027',
      schedule: [
        { label: 'Reception of Barat', time: '6:30 PM', icon: 'crown' },
        { label: 'Dinner', time: '8:00 PM', icon: 'utensils' },
        { label: 'Rukhsati', time: '9:30 PM', icon: 'heart' },
      ],
    },
  },

  // Primary countdown target: Barat — Thursday, 21 January 2027, 6:30 PM PKT (UTC+5)
  countdown: {
    heading: 'Counting the Moments',
    subtitle: 'Until the Barat celebration begins',
    targetIso: '2027-01-21T18:30:00+05:00',
    caption: 'Barat: Thursday, 21 January 2027 at 6:30 PM',
  },

  venue: {
    heading: 'The Venue',
    name: 'Le Aura Marquee',
    photoUrl: '/images/OIP.jfif',
    addressLines: [
      'Pine Avenue Square,',
      'Opposite Attock Petrol Pump,',
      'Defence Road, Lahore.',
    ],
    // Functional Google Maps search link — no fabricated coordinates
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Le+Aura+Marquee+Pine+Avenue+Square+Opposite+Attock+Petrol+Pump+Defence+Road+Lahore',
    buttonLabel: 'View Location',
  },

  coupleQuote: {
    heading: 'The Bride & Groom',
    verse: '“And We created you in pairs.”',
    blessing:
      'May this bond be filled with mercy, laughter and a lifetime of gentle days.',
  },

  rsvp: {
    heading: 'R.S.V.P.',
    subtitle: 'Your Presence Is Our Greatest Gift',
    members: [
      'Mr. & Mrs. Tufail Hussain Bhatti',
      'Mr. & Mrs. Iqbal Hussain Bhatti',
      'Mr. & Mrs. Anwaar Hussain Bhatti',
      'Zain-ul-Abdeen',
      'M. Hanan Faisal',
      'Qasim Sajjad Bhatti',
      'M. Azan Bhatti',
      'M. Ayan Bhatti',
      '& All Cousins',
    ],
  },

  contacts: [
    {
      name: 'Faisal Hussain Bhatti',
      displayPhone: '0300-4249148',
      telHref: 'tel:+923004249148',
      whatsappHref: 'https://wa.me/923004249148',
    },
    {
      name: 'Anwaar Hussain Bhatti',
      displayPhone: '0323-5556054',
      telHref: 'tel:+923235556054',
      whatsappHref: 'https://wa.me/923235556054',
    },
    {
      name: 'Iqbal Hussain Bhatti',
      displayPhone: '0300-4883726',
      telHref: 'tel:+923004883726',
      whatsappHref: 'https://wa.me/923004883726',
    },
  ],

  lookingForward: {
    heading: 'Looking Forward',
    members: [
      'Mr. & Mrs. Rana M. Anwar Bhatti (U.K)',
      'Mr. & Mrs. Rana M. Shahzad Bhatti (U.K)',
      'Mr. & Mrs. Rana M. Zahid Bhatti (U.K)',
      'Mr. & Mrs. Rana M. Qayyum Bhatti',
      'Mr. & Mrs. Rana M. Mustafa Bhatti',
      '& All Family Members',
    ],
  },

  awaitingEyes: {
    heading: 'Awaiting Eyes',
    members: [
      'Alina Faisal',
      'Minahil Sajjad',
      'Aima Faisal',
      'Basma Zahid',
      'Nayab Mustafa',
      'All Sisters & Cousins',
    ],
  },

  closing: {
    heading: 'Your Presence Is Our Greatest Gift',
    message:
      'Your presence will make our celebration even more special. We would be honoured to celebrate these precious moments with you.',
    date: '21st January 2027',
    revisitLabel: 'View the Opening Again',
  },

  // Optional custom audio file placed at `public/music/music.mp3`.
  // If absent, the MusicController gracefully synthesizes a gentle ambient
  // wedding melody using Web Audio API upon user interaction.
  audio: {
    customSrc: '/music/music.mp3',
  },
};
