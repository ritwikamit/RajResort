export interface ServicePageConfig {
  slug: string;
  title: string;
  description: string;
  breadcrumbName: string;
  kicker: string;
  h1: string;
  intro: string;
  heroImage: string;
  heroAlt: string;
  capacityLabel: string;
  highlights: { title: string; detail: string }[];
  faqs: { question: string; answer: string }[];
}

export const SERVICE_PAGES: Record<string, ServicePageConfig> = {
  'wedding-venue-in-patna': {
    slug: 'wedding-venue-in-patna',
    title: 'Wedding Venue in Patna | Raj Resort Patliputra',
    description:
      'Host weddings & receptions at Raj Resort Patna near Kurji Mor. 3.5-acre open lawns for 400-1,200+ guests, AC banquet hall, 25+ rooms & 400+ car parking.',
    breadcrumbName: 'Wedding Venue in Patna',
    kicker: 'Weddings & Receptions in Patliputra',
    h1: 'Wedding Venue in Patna – Raj Resort, Patliputra',
    intro:
      'Located near Gate No. 62, Kurji Mor in Patliputra, Raj Resort offers a 3.5-acre open celebration lawn for 400 to 1,200+ guests, the Shahi Darbar AC banquet hall, a 150-ft illuminated floral walkway, 25+ AC guest rooms, and dedicated on-site parking for 400+ cars.',
    heroImage: '/images/dedicated-pages/Wedding&LawnHero.webp',
    heroAlt: 'Open wedding celebration lawn and stage setup at Raj Resort Patna',
    capacityLabel: '400 to 1,200+ Guests',
    highlights: [
      {
        title: 'Starlit Open Celebration Lawn',
        detail: 'Expansive green lawn for 400 to 1,200+ guests with 150-ft floral walkway, glass-walk bridal entry, and themed Varmala stage setups.',
      },
      {
        title: 'Shahi Darbar AC Banquet Hall',
        detail: 'Air-conditioned indoor hall for 150 to 500 guests, suited for ring ceremonies, sangeet, haldi, and intimate wedding rituals.',
      },
      {
        title: 'Ganga River-View Dining & Catering',
        detail: 'Covered and open-air riverside dining with live chaat, tandoor, and multi-cuisine buffets served by our hotel-management trained team.',
      },
      {
        title: '25+ AC Rooms & 400+ Car Parking',
        detail: 'On-site air-conditioned rooms and bridal dressing suites, plus gated parking for 400+ vehicles with valet support and 24/7 generator backup.',
      },
    ],
    faqs: [
      {
        question: 'What is the guest capacity for weddings at Raj Resort Patna?',
        answer: 'Our open-air celebration lawn accommodates 400 to 1,200+ guests, while the Shahi Darbar AC banquet hall hosts 150 to 500 guests.',
      },
      {
        question: 'Are guest rooms and car parking available on-site?',
        answer: 'Yes, we offer 25+ air-conditioned guest rooms including bridal suites, and dedicated on-site parking for 400+ cars.',
      },
      {
        question: 'How can we check wedding date availability?',
        answer: 'Call or WhatsApp our 24/7 reception desk at +91 7360800001 or submit an enquiry on our contact page.',
      },
    ],
  },
  'banquet-hall-in-patna': {
    slug: 'banquet-hall-in-patna',
    title: 'Banquet Hall in Patna | Raj Resort Patliputra',
    description:
      'Book Shahi Darbar AC banquet hall in Patna near Kurji Mor for 150-500 guests. Ideal for engagements, receptions & family functions with 400+ car parking.',
    breadcrumbName: 'Banquet Hall in Patna',
    kicker: 'Air-Conditioned Indoor Celebrations',
    h1: 'AC Banquet Hall in Patna – Shahi Darbar at Raj Resort',
    intro:
      'Shahi Darbar at Raj Resort is a fully air-conditioned indoor banquet hall in Patliputra, Patna accommodating 150 to 500 guests. Backed by continuous heavy-duty generator power, dedicated catering, and 400+ car parking near Kurji Mor.',
    heroImage: '/images/dedicated-pages/Venue&FacilitiesHero.webp',
    heroAlt: 'Shahi Darbar air-conditioned banquet hall interior at Raj Resort Patna',
    capacityLabel: '150 to 500 Guests',
    highlights: [
      {
        title: 'Climate-Controlled Indoor Comfort',
        detail: 'Centralized air conditioning and acoustic management for comfortable year-round functions across summer and monsoon seasons.',
      },
      {
        title: 'Flexible Seating & Stage Layouts',
        detail: 'Configurable for 150 to 500 guests for sagai, sangeet, reception dinners, anniversary parties, and formal gatherings.',
      },
      {
        title: '24/7 Heavy-Duty Power Backup',
        detail: 'Industrial diesel generators keep air conditioning, stage lighting, and sound systems running without interruption.',
      },
      {
        title: '400+ Car Parking & Guest Rooms',
        detail: 'Hassle-free arrival with gated parking for 400+ cars, valet support, and 25+ AC guest rooms on the same 3.5-acre campus.',
      },
    ],
    faqs: [
      {
        question: 'How many guests can the AC banquet hall accommodate?',
        answer: 'The Shahi Darbar AC banquet hall comfortably hosts 150 to 500 guests depending on seating and stage layout.',
      },
      {
        question: 'Is power backup included for AC and lighting?',
        answer: 'Yes, continuous heavy-duty generator backup powers all air conditioning, lighting, and sound equipment.',
      },
      {
        question: 'Can we combine the banquet hall with the open lawn?',
        answer: 'Yes, families frequently book both the AC banquet hall and the open celebration lawn for multi-ceremony functions.',
      },
    ],
  },
  'birthday-party-venue-patna': {
    slug: 'birthday-party-venue-patna',
    title: 'Birthday Party Venue in Patna | Raj Resort',
    description:
      'Celebrate milestone birthdays & anniversaries at Raj Resort Patna near Kurji Mor. AC banquet hall, Ganga-view dining, custom decor & 400+ car parking.',
    breadcrumbName: 'Birthday Party Venue in Patna',
    kicker: 'Family Milestones & Gatherings',
    h1: 'Birthday Party & Family Function Venue in Patna',
    intro:
      'Host birthday parties, milestone anniversaries, and family get-togethers at Raj Resort near Kurji Mor, Patliputra. Choose between our Shahi Darbar AC banquet hall for 150–500 guests or open-air riverside dining setups with custom decor and live food counters.',
    heroImage: '/images/spaces/ganga-river-view-dining.webp',
    heroAlt: 'Ganga River-view dining and party setup at Raj Resort Patna',
    capacityLabel: '150 to 500+ Guests',
    highlights: [
      {
        title: 'Indoor AC Hall & Open-Air Dining',
        detail: 'Host intimate or large birthday dinners in our climate-controlled banquet hall or Ganga River-view dining area.',
      },
      {
        title: 'Live Food Stations & Multi-Cuisine Buffets',
        detail: 'In-house hospitality team serving live chaat, tandoor starters, desserts, and pure vegetarian or multi-cuisine menus.',
      },
      {
        title: 'Custom Stage & Lighting Decor',
        detail: 'Tailored floral, backdrop, and lighting setups for kids birthdays, 25th/50th anniversaries, and family celebrations.',
      },
      {
        title: 'Easy Access & 400+ Car Parking',
        detail: 'Conveniently located near Gate No. 62, Kurji Mor and Ganga Marine Drive with spacious, guarded on-site parking.',
      },
    ],
    faqs: [
      {
        question: 'Can we host a birthday or anniversary party for 150–300 guests?',
        answer: 'Yes, our Shahi Darbar AC banquet hall and Ganga-view dining area are ideal for 150 to 500 guests.',
      },
      {
        question: 'Is in-house catering available for birthday parties?',
        answer: 'Yes, our hotel-management trained catering team handles live counters, snacks, and full dinner buffets.',
      },
      {
        question: 'Is parking available for evening party guests?',
        answer: 'Yes, dedicated on-site parking for 400+ cars with security personnel is available for all guests.',
      },
    ],
  },
  'corporate-event-venue-patna': {
    slug: 'corporate-event-venue-patna',
    title: 'Corporate Event Venue in Patna | Raj Resort',
    description:
      'Book Raj Resort Patna for corporate seminars, annual dinners & conferences near Kurji Mor. AC banquet hall for 150-500 guests, generator backup & 400+ parking.',
    breadcrumbName: 'Corporate Event Venue in Patna',
    kicker: 'Conferences, Seminars & Annual Dinners',
    h1: 'Corporate Event & Conference Venue in Patna',
    intro:
      'Organize corporate conferences, product launches, dealer meets, and annual gala dinners at Raj Resort in Patliputra, Patna. Equipped with an acoustic-managed AC banquet hall for 150–500 attendees, 24/7 generator backup, 25+ AC rooms, and parking for 400+ cars.',
    heroImage: '/images/spaces/shahi-darbar-ac-banquet.webp',
    heroAlt: 'Air-conditioned banquet and conference hall at Raj Resort Patna',
    capacityLabel: '150 to 500 Attendees',
    highlights: [
      {
        title: 'AC Banquet & Conference Space',
        detail: 'Sound-managed indoor hall for 150 to 500 delegates with stage, audio-visual support, and flexible seating arrangements.',
      },
      {
        title: 'Uninterrupted Power & Connectivity',
        detail: 'Continuous heavy-duty industrial generator backup ensures presentations, lighting, and AC operate without interruption.',
      },
      {
        title: 'Executive Dining & Hospitality',
        detail: 'Structured lunch/dinner buffets and tea/coffee breaks managed by our trained hospitality staff.',
      },
      {
        title: '25+ Guest Rooms & 400+ Parking',
        detail: 'On-site AC accommodation for outstation speakers and 400+ car parking just minutes from Patliputra Station and Patna Airport.',
      },
    ],
    faqs: [
      {
        question: 'How far is Raj Resort from Patna Airport and Railway Stations?',
        answer: 'Raj Resort is approximately 3.8 km from Patliputra Junction, 7.5 km from Patna Junction, and 9.2 km from Jay Prakash Narayan International Airport.',
      },
      {
        question: 'Does the hall support stage and sound setups for seminars?',
        answer: 'Yes, the Shahi Darbar AC banquet hall features acoustic management, stage space, and continuous generator power.',
      },
      {
        question: 'Can outstation delegates stay on-site?',
        answer: 'Yes, we have 25+ air-conditioned rooms on the campus for visiting guests and corporate delegates.',
      },
    ],
  },
  'rooms-and-accommodation': {
    slug: 'rooms-and-accommodation',
    title: 'Guest Rooms & Accommodation | Raj Resort Patna',
    description:
      '25+ air-conditioned guest rooms and bridal suites on-site at Raj Resort Patna near Kurji Mor. Comfortable family stays with 24/7 power backup & parking.',
    breadcrumbName: 'Rooms & Accommodation',
    kicker: 'On-Site Family & Wedding Stays',
    h1: 'Guest Rooms & Bridal Suites at Raj Resort Patna',
    intro:
      'Keep your visiting relatives and wedding party comfortable on the same 3.5-acre campus in Patliputra, Patna. Raj Resort provides 25+ air-conditioned guest rooms and private bridal dressing suites with attached washrooms, 24/7 power backup, and secure parking.',
    heroImage: '/images/spaces/150-foot-floral-walkway.webp',
    heroAlt: 'Raj Resort Patna campus and celebration spaces near guest accommodation',
    capacityLabel: '25+ AC Rooms & Suites',
    highlights: [
      {
        title: '25+ Air-Conditioned Guest Rooms',
        detail: 'Clean, well-maintained AC rooms located directly on the resort grounds for out-of-town relatives and elderly family members.',
      },
      {
        title: 'Dedicated Bridal Dressing Suites',
        detail: 'Private preparation rooms featuring full-length vanity mirrors, attached washrooms, and secure luggage storage.',
      },
      {
        title: '24/7 Power Backup & Reception',
        detail: 'Round-the-clock front desk support and continuous generator backup so stays remain comfortable throughout multi-day functions.',
      },
      {
        title: 'Steps Away from Lawns & Banquet',
        detail: 'Guests walk directly between their rooms, the Shahi Darbar AC banquet hall, and Ganga-view dining without leaving the gated property.',
      },
    ],
    faqs: [
      {
        question: 'How many guest rooms are available at Raj Resort Patna?',
        answer: 'Raj Resort offers 25+ air-conditioned guest rooms and bridal suites on-site for wedding families and event guests.',
      },
      {
        question: 'Are bridal preparation rooms included for weddings?',
        answer: 'Yes, private bridal suites with vanity mirrors and attached washrooms are available on the property.',
      },
      {
        question: 'Is parking available for guests staying overnight?',
        answer: 'Yes, our gated 400+ car parking facility with security personnel is available 24/7 for staying guests.',
      },
    ],
  },
};
