import type { Dict } from './tr';

const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdUXscqyML17OXnwAQktTBO6M0wHADs3okxPQWW-Wm9P602YA/viewform';

export const en: Dict = {
  brand: {
    short: 'HKMED',
    full: 'Halil Kale Science High School Alumni Association',
    school: 'Halil Kale Science High School',
  },

  nav: {
    home: 'Home',
    about: 'About Us',
    announcements: 'Announcements',
    map: 'Alumni Map',
    contact: 'Contact',
    join: 'Join',
    menuToggle: 'Toggle menu',
    language: 'Language',
  },

  footer: {
    tagline: 'Building the future together with the strength of our past. Our alumni are changing the world.',
    pages: 'Pages',
    contact: 'Contact',
    faq: 'Frequently Asked Questions',
    bylaws: 'Association Bylaws',
    privacy: 'Privacy Policy',
    rights: '© 2026 Halil Kale Science High School Alumni Association. All rights reserved.',
    address: ['Subaşı, Seyfi Demirsoy Sk. No:45,', '45400 Turgutlu/Manisa, Türkiye'],
  },

  faq: {
    anchor: 'faq',
    label: 'FAQ',
    title: 'Frequently Asked Questions',
    subtitle: 'The most common questions about our association and membership.',
    items: [
      {
        q: 'Who can become a member?',
        a: 'Graduates of Halil Kale Science High School, as well as anyone who studied at the school for at least one academic year, are eligible to join the association. Teachers and staff who have served at Halil Kale Science High School may also become honorary members.',
      },
      {
        q: 'How do I apply for membership?',
        a: 'Download the application form from our membership page, fill it in and sign it, then send it to iletisim@hkmed.org.',
        link: { label: 'Membership Page', route: 'membership' },
      },
      {
        q: 'How can I appear on the Alumni Map?',
        a: 'The map only shows alumni who have filled in our alumni information form. Complete the form to claim your place on the map.',
        link: { label: 'Alumni Information Form', href: GOOGLE_FORM_URL },
      },
      {
        q: 'Is my personal information visible on the map?',
        a: 'No. In line with Turkish data protection law (KVKK), names and individual employer details are never shown; only city-level statistics are shared.',
      },
      {
        q: 'How can I get in touch with the association?',
        a: 'Use the form on our contact page, e-mail us at iletisim@hkmed.org, or give us a call.',
        link: { label: 'Contact Page', route: 'contact' },
      },
      {
        q: 'How can I keep up with events and announcements?',
        a: 'Official notices are published on our Announcements page. Follow us on Instagram and LinkedIn to be the first to hear about our events and announcements.',
        link: { label: 'Announcements', route: 'announcements' },
      },
    ],
  },

  home: {
    hero: {
      imageAlt: 'Halil Kale Science High School',
      title: ['Halil Kale', 'Science High School', 'Alumni Association'],
      subtitle: 'Building the future together with the strength of our past.',
      ctaAbout: 'About Us',
      ctaContact: 'Contact Us',
    },
    stats: {
      alumni: 'Alumni',
      tradition: 'Years of Tradition',
      countries: 'Countries',
    },
    mission: {
      label: 'Our Mission',
      title: 'Building our future together.',
      text: 'As the Halil Kale Science High School Alumni Association, our mission is to remind our alumni how large a family they belong to and to build the future of our school together.',
      features: ['Belonging', 'Strong Alumni Network', 'Career Opportunities', 'Mentoring'],
    },
    cta: {
      title: 'Join Us',
      text: "Let's build our future together.",
    },
  },

  about: {
    hero: {
      label: 'About Us',
      title: ['Halil Kale Science High School', 'Alumni Association'],
      cardLabel: 'Since 1996',
      cardTitle: '30 Years of Success and Connection',
      cardText: "As proud graduates of Manisa's first science high school, we come together to strengthen the bonds between us and to walk into the future side by side.",
      statAlumni: '1,500+ Alumni',
      statCountries: '20+ Countries',
    },
    mission: {
      title: 'Our Mission',
      text: 'To remind Halil Kale Science High School alumni how large a family they belong to, and to build the future of our school together.',
    },
    vision: {
      title: 'Our Vision',
      text: 'To build a wide, supportive alumni network that contributes to the career and personal development of Halil Kale graduates and creates value for society.',
    },
    history: {
      label: 'Our History',
      titlePre: 'Halil Kale ',
      titleHighlight: 'Science High School',
      text: 'Halil Kale Science High School, the first science high school founded at district level in Türkiye, was built by Turgutlu philanthropist Halil Kale, donated to the Ministry of National Education, and opened its doors in the 1996–1997 academic year.',
    },
    campus: {
      title: 'Campus and Social Life',
      p1: 'Reflecting the educational vision of our school, the campus consists of three buildings: a dormitory, an administration building and a conference hall.',
      p2: 'Alongside clean, safe and well-kept living spaces, fully equipped physics, chemistry and biology laboratories are among the key facilities supporting the quality of education. A basketball court, a volleyball court and an artificial-turf football pitch in the school grounds let students spend their free time actively and socially.',
    },
    photos: [
      { alt: 'Front façade of the Halil Kale Science High School main building' },
      { alt: 'Close-up view of the main building and school entrance' },
      { alt: 'School entrance steps, garden path and flagpole' },
      { alt: 'Boys’ dormitory building behind the artificial-turf pitch' },
      { alt: 'Artificial-turf football pitch in the school grounds' },
      { alt: 'School grounds with basketball hoop and flagpole' },
    ],
    board: {
      title: 'Board of Directors',
      linkedin: 'LinkedIn',
      roles: {
        president: 'President',
        vicePresident: 'Vice President',
        secretary: 'Secretary General',
        boardMember: 'Board Member',
      },
    },
  },

  map: {
    hero: {
      titlePre: 'Alumni ',
      titleHighlight: 'Map',
      text: 'City-level distribution of Halil Kale Science High School alumni around the world and the sectors they work in.',
    },
    searchPlaceholder: 'Search a country or city...',
    cityCount: (n: number) => `${n} ${n === 1 ? 'city' : 'cities'}`,
    alumniCount: (n: number) => `${n} alumni`,
    alumni: 'Alumni',
    sectors: 'Sectors',
    kvkk1: 'In line with Turkish data protection law (KVKK), only statistical distribution is shared; alumni names and individual employer details are never shown.',
    kvkk2: 'The map only shows alumni who have filled in our alumni information form.',
    countryNames: {
      'Türkiye': 'Türkiye',
      'Almanya': 'Germany',
      'ABD': 'United States',
      'Hollanda': 'Netherlands',
      'İngiltere': 'United Kingdom',
      'İsveç': 'Sweden',
      'İsviçre': 'Switzerland',
      'Polonya': 'Poland',
      'Belçika': 'Belgium',
      'Tanzanya': 'Tanzania',
      'İtalya': 'Italy',
      'Avusturya': 'Austria',
      'Fransa': 'France',
      'Lüksemburg': 'Luxembourg',
      'Kanada': 'Canada',
      'Norveç': 'Norway',
      'Avustralya': 'Australia',
      'Danimarka': 'Denmark',
      'Kıbrıs': 'Cyprus',
    },
    sectorNames: {
      'Sağlık & Tıp': 'Health & Medicine',
      'Mühendislik & Tasarım': 'Engineering & Design',
      'Yazılım & Teknoloji': 'Software & Technology',
      'İdari & İktisadi Bilimler': 'Business & Economics',
      'Eğitim & Temel Bilimler': 'Education & Basic Sciences',
      'Diğer': 'Other',
    },
  },

  contact: {
    hero: {
      label: 'Contact',
      title: 'Get in Touch',
      text: 'We are here for all your questions about membership and sponsorship. Fill in the form or reach us directly by e-mail or phone.',
    },
    info: {
      label: 'Contact Details',
      titlePre: 'Get in ',
      titleHighlight: 'Touch',
      text: 'You can reach us using the details below or by filling in the form.',
      address: 'Address',
      addressLines: ['Subaşı, Seyfi Demirsoy Sk. No:45', '45400 Turgutlu/Manisa, Türkiye'],
      phone: 'Phone',
      email: 'E-mail',
      mapTitle: 'Halil Kale Science High School location',
    },
    form: {
      title: 'Send a Message',
      subtitle: 'Fill in all the fields and we will get back to you as soon as possible.',
      name: 'Full Name',
      namePlaceholder: 'Your full name',
      email: 'E-mail',
      emailPlaceholder: 'example@email.com',
      subject: 'Subject',
      subjectPlaceholder: 'Choose a subject...',
      subjects: ['Event Information', 'Membership Application', 'Sponsorship Proposal', 'Alumni Registration', 'Press & Media', 'Other'],
      message: 'Message',
      messagePlaceholder: 'Write your message here...',
      error: 'Something went wrong. Please try again.',
      sending: 'Sending...',
      submit: 'Send Message',
      successTitle: 'Message Sent!',
      successText: 'We will get back to you as soon as possible.',
    },
  },

  announcements: {
    hero: {
      title: 'Announcements',
      text: 'The latest news, meeting notices and events from our association.',
    },
    labels: {
      date: 'Date',
      time: 'Time',
      address: 'Address',
      agenda: 'Agenda',
      published: 'Published',
      directions: 'Get directions',
      posterOpen: 'Open poster in full size',
    },
    empty: 'There are no announcements at the moment.',
    items: [
      {
        id: 'genel-kurul-2026',
        published: '2026-11-11',
        tag: 'General Assembly',
        title: '1st Ordinary General Assembly Meeting',
        details: {
          date: 'Saturday, 28 November 2026',
          time: '17:00',
          address: 'Cihannüma, Barbaros Bulvarı No.55A Beşiktaş/İstanbul',
          mapQuery: 'Cihannüma, Barbaros Bulvarı No:55A, Beşiktaş, İstanbul',
        },
        note: '*If a quorum is not reached, the second meeting will be held on 5 December 2026 at the same venue and time, with the same agenda.',
        agenda: [
          'Opening and Roll Call',
          'Election of the Presiding Committee',
          'Election of the Association Bodies',
          'Wishes and Requests',
          'Closing',
        ],
        closing: ['All our members are invited.', 'Kind regards,', 'Halil Kale Science High School Alumni Association'],
        poster: {
          src: '/images/duyurular/genel-kurul-2026.jpg',
          alt: '1st Ordinary General Assembly poster (in Turkish): Saturday 28 November 2026, 17:00, Beşiktaş/İstanbul',
          width: 1122,
          height: 1402,
        },
      },
      {
        id: 'istanbul-bulusma-2026',
        published: '2026-11-11',
        tag: 'Meet-up',
        title: "Let's Meet in Istanbul",
        details: {
          date: 'Saturday, 28 November 2026',
          time: '19:00',
          venue: 'MissisiPi Pub Beşiktaş',
          address: 'Cihannüma, Barbaros Bulvarı No.55A Beşiktaş/İstanbul',
          mapQuery: 'MissisiPi Pub, Barbaros Bulvarı No:55A, Beşiktaş, İstanbul',
        },
        paragraphs: [
          "We're meeting at MissisiPi Pub on 28 November.",
          'All alumni who are available are warmly invited to join us.',
        ],
        poster: {
          src: '/images/duyurular/istanbul-bulusma-2026.jpg',
          alt: "Let's Meet in Istanbul poster (in Turkish): Saturday 28 November 2026, 19:00, MissisiPi Pub Beşiktaş",
          width: 1280,
          height: 1600,
        },
      },
      {
        id: 'secim-sonuclari-2026',
        published: '2026-11-28',
        tag: 'General Assembly',
        title: 'Our New Boards Have Been Elected',
        paragraphs: [
          'The members of our association\'s governing bodies were elected at our 1st Ordinary General Assembly held on 28 November 2026.',
          'We wish all elected members every success in the new term.',
        ],
        boards: [
          {
            title: 'Board of Directors',
            members: [
              { name: 'M. Haktan Badalı', role: 'President' },
              { name: 'Arif Burhan Kahya', role: 'Vice President' },
              { name: 'Oğuzhan Yazar', role: 'Vice President' },
              { name: 'Mustafa Sayar', role: 'Secretary General' },
              { name: 'Mustafa Çil', role: 'Board Member' },
            ],
          },
          {
            title: 'Audit Board',
            members: [
              { name: 'Fatih Atila', role: 'Chair of the Audit Board' },
              { name: 'Kılıç Ali Kalenderoğlu', role: 'Audit Board Member' },
              { name: 'Burak Atlı', role: 'Audit Board Member' },
            ],
          },
        ],
        posters: [
          {
            src: '/images/duyurular/yonetim-kurulu-2026.jpg',
            alt: 'Board of Directors poster (in Turkish): M. Haktan Badalı (President), Arif Burhan Kahya and Oğuzhan Yazar (Vice Presidents), Mustafa Sayar (Secretary General), Mustafa Çil (Board Member)',
            width: 1280,
            height: 1600,
          },
          {
            src: '/images/duyurular/denetim-kurulu-2026.jpg',
            alt: 'Audit Board poster (in Turkish): Fatih Atila (Chair), Kılıç Ali Kalenderoğlu and Burak Atlı (Members)',
            width: 1280,
            height: 1600,
          },
        ],
      },
      {
        id: 'izmir-bulusma-2026',
        published: '2026-12-07',
        tag: 'Meet-up',
        title: "Let's Meet in İzmir",
        details: {
          date: 'Saturday, 12 December 2026',
          time: '19:00',
          address: 'İzmir',
        },
        paragraphs: [
          "On Saturday, 12 December at 19:00, we're getting together in İzmir for a friendly alumni meet-up.",
          "We'd love to see all alumni who are available there.",
        ],
        note: '*The venue will be shared in our WhatsApp groups.',
        poster: {
          src: '/images/duyurular/izmir-bulusma-2026.jpg',
          alt: "Let's Meet in İzmir poster (in Turkish): Saturday 12 December 2026, 19:00, İzmir",
          width: 1638,
          height: 2048,
        },
      },
    ],
  },

  membership: {
    hero: {
      label: 'Membership',
      title: 'Become a Member',
      text: 'Follow the steps below to join our association.',
    },
    download: 'Download Membership Form',
    sendPre: 'After filling in and signing the membership form, you can send it to ',
    sendPost: '.',
    notes: [
      'You do not need to send the attached privacy notice; the wet-signed membership form is sufficient.',
      'Please keep the original of the signed document.',
    ],
  },

  join: {
    hero: {
      label: 'Join',
      title: 'Join Us',
      text: 'Become a member of our association, or apply to our Career Mentorship Programme as a mentor or a mentee.',
    },
    options: {
      membership: {
        title: 'Become a Member',
        text: 'Join our association and become part of our alumni network.',
        button: 'Go to Membership',
      },
      mentor: {
        title: 'Become a Mentor',
        text: 'Share your experience and guide our younger alumni on their career journey.',
        button: 'Mentor Application',
      },
      mentee: {
        title: 'Become a Mentee',
        text: 'Get career support from experienced alumni in your field.',
        button: 'Mentee Application',
      },
    },
    program: {
      title: 'Career Mentorship Programme',
      items: [
        {
          q: 'What is the Career Mentorship Programme?',
          a: [
            'The Career Mentorship Programme is a free, volunteer-based programme that brings Halil Kale Science High School graduates together as mentors and mentees. It aims to strengthen communication among graduates, increase interaction between graduates of different years and build a lasting network of solidarity.',
            'Matching is based on the field the mentee wants to work in and the sector the mentor works in, so that every mentee meets a graduate with experience in their target field.',
            'In the meetings, experience is shared on topics such as choosing a major and specialisation, internships, first jobs, graduate studies and career planning.',
          ],
        },
        {
          q: 'Rules',
          a: [
            'The programme is open only to Halil Kale Science High School graduates.',
            'The programme runs in one-year terms. Participants agree to hold at least 5 meetings during this period.',
            'Participation is free and voluntary. Mentors ask for nothing in return.',
            'The first meeting takes place within 1 month of matching. In this meeting, both sides agree on goals, meeting frequency and the communication channel.',
            'You can contact us for requests such as leaving the programme or changing your mentor/mentee.',
          ],
        },
      ],
    },
    form: {
      titles: { mentor: 'Mentor Application Form', mentee: 'Mentee Application Form' },
      subtitle: 'Career Mentorship Programme',
      firstName: 'First Name',
      lastName: 'Last Name',
      phone: 'Phone',
      phonePlaceholder: '+90 5XX XXX XX XX',
      phoneInvalid: 'Please enter a valid phone number.',
      email: 'E-mail',
      emailPlaceholder: 'name@example.com',
      gradYear: 'HKFL Graduation Year',
      gradYearPlaceholder: 'Select',
      university: 'University',
      universityPlaceholder: 'Your university',
      department: 'Department',
      departmentPlaceholder: 'Your department',
      city: 'City of Residence',
      cityPlaceholder: 'e.g. Izmir',
      classYear: 'Year of Study',
      classYearPlaceholder: 'Select',
      classYearOptions: ['Preparatory', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5', 'Year 6', 'Graduate'],
      sector: 'Sector You Work In',
      sectorPlaceholder: 'e.g. Software, Healthcare, Finance',
      linkedin: 'LinkedIn Profile URL',
      optional: '(optional)',
      linkedinPlaceholder: 'linkedin.com/in/username',
      linkedinInvalid: 'Please enter a valid LinkedIn profile URL.',
      lastQuestion: {
        mentor: 'What can you offer the mentee you are matched with?',
        mentee: 'What do you expect from the programme?',
      },
      lastQuestionPlaceholder: {
        mentor: 'Your experience, areas of expertise and the support you can offer…',
        mentee: 'Briefly describe the areas you would like support in…',
      },
      kvkkTitle: 'Personal Data Protection',
      kvkkHint: 'Please read the Privacy Notice and Explicit Consent Statement before applying.',
      kvkkShow: 'View Privacy Notice and Explicit Consent Statement',
      kvkkHide: 'Hide Text',
      consent: 'I have read and understood the Career Mentorship Programme Privacy Notice (Aydınlatma Metni) and the Explicit Consent Statement (Açık Rıza Beyanı), and I give my explicit consent to the processing and sharing of my personal data as described in it.',
      required: 'Required field',
      submit: 'Submit',
      sending: 'Sending...',
      successTitle: 'Application received!',
      successText: 'Thank you for your interest. We will contact you about the matching process.',
      newApplication: 'New Application',
      error: 'Your application could not be sent. Please try again later.',
      langNote: 'The legally binding text below is in Turkish.',
    },
  },

  privacy: {
    label: 'Privacy & Policies',
    title: 'Privacy Policy',
    text: 'As the Halil Kale Science High School Alumni Association, we value the privacy of our visitors.',
    sections: [
      {
        title: 'Information and Traffic Data',
        paragraphs: [
          'This website is used solely for information and promotional purposes. Standard server logs and traffic data generated by the technical systems used during your visit may be processed to keep the site secure and to resolve technical issues.',
          'This data is not shared with third parties and is disclosed to competent authorities only where required by law.',
        ],
      },
      {
        title: 'Intellectual Property and Use of Content',
        paragraphs: [
          'The texts, images, logo and other content on this website belong to the Halil Kale Science High School Alumni Association or are used under licence. Unauthorised use, reproduction or distribution of this content may give rise to legal liability.',
        ],
      },
      {
        title: 'Policy Updates',
        paragraphs: [
          'The association reserves the right to amend this Privacy Policy whenever it deems necessary. The current version of the policy is published on this website.',
        ],
      },
    ],
  },

  notFound: {
    title: 'Page Not Found',
    text: 'The page you are looking for does not exist or may have been moved.',
    home: 'Home',
    back: 'Go Back',
  },
};
