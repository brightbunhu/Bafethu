// Dedicated service landing pages for commercial "hire in Gweru" searches.
// Every claim here is limited to equipment the business actually advertises in
// src/data/services.js and the About page. Prices are quotation-based.

const DELIVERY_NOTE =
  'Bafethu Events & Logistics is based at 1357 Mkoba 3, Gweru, and delivers, sets up and collects hired equipment across Gweru and surrounding areas, with Midlands Province and Bulawayo bookings arranged in advance.';

export const servicePages = [
  {
    slug: 'chair-hire-gweru',
    path: '/chair-hire-gweru',
    navLabel: 'Chair Hire',
    serviceTitle: 'Chair Hire',
    h1: 'Chair Hire in Gweru',
    title: 'Chair Hire Gweru | Tiffany, Phoenix & Plastic Chairs',
    description:
      'Hire chairs in Gweru for weddings, church services, graduations and conferences. Tiffany, Phoenix, plastic and conference chairs with delivery and setup. Get a WhatsApp quote.',
    keywords:
      'chair hire Gweru, chairs for hire Gweru, Tiffany chairs for hire Gweru, Phoenix chairs Gweru, wedding chairs Gweru, plastic chairs for hire Gweru, conference chairs Gweru',
    sitemapPriority: 0.92,
    hero: {
      src: '/real/chairs-tables/30-white-ceremony-chairs.webp',
      alt: 'White ceremony chairs arranged in rows for a wedding in Gweru'
    },
    gallery: [
      {
        src: '/real/chairs-tables/32-event-seating-arrangement.webp',
        alt: 'Event seating arrangement with chairs laid out for a reception'
      },
      {
        src: '/real/chairs-tables/34-chair-style-selection.webp',
        alt: 'Selection of event chair styles available for hire in Gweru'
      },
      {
        src: '/real/chairs-tables/41-white-chair-stack.webp',
        alt: 'Stack of white event chairs ready for delivery and setup'
      }
    ],
    intro: [
      'Bafethu Events & Logistics hires chairs for weddings, church services, graduations, corporate conferences and memorials across Gweru. Every chair is cleaned and checked before dispatch, and our crew delivers, arranges and collects on site so your family or committee is not left moving furniture on the morning of the event.',
      'You can choose Tiffany chairs for a formal wedding look, Phoenix chairs for comfortable banquet seating, moulded plastic chairs for large community gatherings, or conference chairs for meetings and seminars. Tell us your guest count and venue in Gweru and we will recommend a mix that fits your layout and your budget.'
    ],
    options: [
      {
        name: 'Tiffany chairs',
        detail:
          'A classic wedding chair with a rounded back, usually finished in white or gold. Popular for ceremony aisles, reception top tables and photo areas.'
      },
      {
        name: 'Phoenix chairs',
        detail:
          'Padded banquet chairs that stay comfortable through long ceremonies, speeches and dinner service.'
      },
      {
        name: 'Plastic chairs',
        detail:
          'Practical, stackable seating for large church gatherings, funerals, community meetings and outdoor events.'
      },
      {
        name: 'Conference chairs',
        detail:
          'Upright seating for seminars, AGMs, training sessions, registration desks and boardroom-style setups.'
      },
      {
        name: 'Chair covers and tie-backs',
        detail:
          'Fabric covers and coloured sashes hired with the chairs so the seating matches your wedding or corporate colour theme.'
      }
    ],
    planning: [
      'For a seated wedding meal, plan one chair per guest plus a small buffer for late arrivals and suppliers. For theatre-style conferences, rows of eight to ten chairs leave clear aisles and sight lines. Send us your guest count and venue details on WhatsApp and we will suggest a straightforward layout before you commit.',
      'Gweru venues range from church halls and hotel ballrooms to open grounds and family homes. Tell us whether the setup is indoors or outdoors, whether the ground is grass, concrete or gravel, and what time the venue allows access. That information lets us schedule delivery and collection without delaying your programme.',
      DELIVERY_NOTE
    ],
    faqs: [
      {
        question: 'How much does chair hire cost in Gweru?',
        answer:
          'Chair hire is quoted per event because the price depends on the chair style, quantity, delivery distance and whether setup is required. Send your date, guest count and venue to Bafethu Events on WhatsApp for an itemised quotation.'
      },
      {
        question: 'Do you deliver and set up chairs in Gweru?',
        answer:
          'Yes. We deliver chairs to venues across Gweru, arrange them to an agreed layout, and collect them after the event. Delivery, setup and collection are included in the quotation so there are no surprise charges.'
      },
      {
        question: 'What is the difference between Tiffany and Phoenix chairs?',
        answer:
          'Tiffany chairs have a distinctive rounded back and are usually chosen for weddings and formal ceremonies. Phoenix chairs are padded banquet chairs that offer more comfort for long seated events such as graduations and conferences.'
      },
      {
        question: 'Are the chairs cleaned before hire?',
        answer:
          'Yes. Chairs are inspected and cleaned before every dispatch, and damaged stock is removed from rotation rather than sent to a client.'
      },
      {
        question: 'Can I hire chairs for a funeral or church service?',
        answer:
          'Yes. We regularly supply plastic and Phoenix chairs for funerals, church services and community gatherings in Gweru, and we can work with short notice where stock is available.'
      },
      {
        question: 'Do you hire chairs outside Gweru?',
        answer:
          'We deliver across Midlands Province and to Bulawayo by arrangement. Confirm the date early so transport and crew time can be scheduled.'
      }
    ],
    related: ['table-hire-gweru', 'tent-hire-gweru', 'event-decoration-hire-gweru'],
    whatsappMessage:
      'Hello Bafethu Events & Logistics, I would like a quotation for chair hire in Gweru. Event date: ___. Guest count: ___. Venue: ___.'
  },
  {
    slug: 'table-hire-gweru',
    path: '/table-hire-gweru',
    navLabel: 'Table Hire',
    serviceTitle: 'Table Hire',
    h1: 'Table Hire in Gweru',
    title: 'Table Hire Gweru | Round, Trestle & Cocktail Tables',
    description:
      'Hire tables in Gweru for weddings, banquets, buffets and conferences. Round ten-seater tables, trestle tables, cocktail tables and cake tables with delivery and setup.',
    keywords:
      'table hire Gweru, tables for hire Gweru, round tables for hire Gweru, trestle tables Gweru, cocktail tables Gweru, banquet tables Gweru, wedding tables Gweru',
    sitemapPriority: 0.92,
    hero: {
      src: '/real/chairs-tables/31-white-folding-event-table.webp',
      alt: 'White folding event table prepared for a reception in Gweru'
    },
    gallery: [
      {
        src: '/real/chairs-tables/35-rectangular-event-table.webp',
        alt: 'Rectangular trestle table set up for an event'
      },
      {
        src: '/real/chairs-tables/77-green-table-seating.webp',
        alt: 'Round event table with seating arranged around it'
      },
      {
        src: '/real/chairs-tables/39-wooden-event-furniture.webp',
        alt: 'Wooden event table and furniture ready for a function'
      }
    ],
    intro: [
      'Bafethu Events & Logistics hires tables for weddings, banquets, buffets, registration desks and corporate lunches in Gweru. We supply round tables, rectangular trestle tables, cocktail tables and cake tables, and we deliver and position them so your caterer and decorator can work to a clear floor plan.',
      'Table choice affects how a room flows. Round tables encourage conversation and suit seated wedding receptions, while trestle tables work well for buffets, gift tables and registration. Cocktail tables keep guests standing and mingling at receptions and launches. Tell us the room and the menu style and we will recommend the right combination.'
    ],
    options: [
      {
        name: 'Round tables (ten-seater)',
        detail:
          'The standard choice for seated wedding receptions and banquets, seating up to ten guests per table with room for centrepieces.'
      },
      {
        name: 'Rectangular trestle tables',
        detail:
          'Long tables for buffets, registration, gift tables, bar service and family-style dining.'
      },
      {
        name: 'Cocktail tables',
        detail:
          'Standing-height tables for welcome drinks, networking sessions and cocktail receptions where guests move around.'
      },
      {
        name: 'Cake and display tables',
        detail:
          'Smaller tables for wedding cakes, desserts, awards and product displays, positioned where guests can see them.'
      },
      {
        name: 'Buffet and serving tables',
        detail:
          'Sturdy tables that give caterers a safe, level surface for chafing dishes, plated service and drinks stations.'
      }
    ],
    planning: [
      'As a working guide, a round ten-seater table needs roughly a three-metre clearance to allow chairs to pull out and guests to walk behind them. Keep buffet tables away from the main entrance and leave a clear route for serving staff. If you send us a rough room sketch or the venue name, we can suggest a table count that avoids a cramped room.',
      'Linens, runners and centrepieces are hired separately as part of our decoration service, so you can book tables and styling together. Confirm whether your venue supplies its own tables, because mixing hired and venue tables can create height differences that affect the room.',
      DELIVERY_NOTE
    ],
    faqs: [
      {
        question: 'How many tables do I need for 100 guests in Gweru?',
        answer:
          'For a seated reception using ten-seater round tables, plan for about ten guest tables plus any buffet, cake, gift and registration tables. Send us your final guest count and we will confirm the exact number with a layout.'
      },
      {
        question: 'Do hired tables include tablecloths?',
        answer:
          'Tablecloths, runners and overlays are part of our decoration hire rather than the table hire itself. You can book them together so the tables, linens and centrepieces arrive as one coordinated setup.'
      },
      {
        question: 'Can you set up tables for an outdoor venue?',
        answer:
          'Yes, provided the ground is level and firm. For grass or uneven ground we discuss positioning with you beforehand and, where needed, recommend a tent so the setup stays stable and dry.'
      },
      {
        question: 'Do you hire cocktail tables for corporate events?',
        answer:
          'Yes. Cocktail tables are popular for corporate launches, networking events and welcome drinks in Gweru, and they can be paired with our PA, lighting and VIP furniture hire.'
      },
      {
        question: 'How much does table hire cost in Gweru?',
        answer:
          'Pricing depends on the table type, quantity, delivery location and setup time. WhatsApp your date, guest count and venue for an itemised quotation.'
      }
    ],
    related: ['chair-hire-gweru', 'tent-hire-gweru', 'event-decoration-hire-gweru'],
    whatsappMessage:
      'Hello Bafethu Events & Logistics, I would like a quotation for table hire in Gweru. Event date: ___. Guest count: ___. Venue: ___.'
  },
  {
    slug: 'tent-hire-gweru',
    path: '/tent-hire-gweru',
    navLabel: 'Tent & Marquee Hire',
    serviceTitle: 'Tent Hire',
    h1: 'Tent & Marquee Hire in Gweru',
    title: 'Tent & Marquee Hire Gweru | Wedding Tents for Hire',
    description:
      'Hire tents and marquees in Gweru for weddings, church gatherings and corporate events. Peg and pole tents, frame tents, stretch tents and gazebos with delivery and setup.',
    keywords:
      'tents for hire Gweru, tent hire Gweru, marquee hire Gweru, wedding tents Gweru, stretch tent hire Gweru, peg and pole tents Gweru, frame tents Gweru, gazebo hire Gweru',
    sitemapPriority: 0.95,
    hero: {
      src: '/real/tents-marquees/44-stretch-tent-and-reception-setup.webp',
      alt: 'Stretch tent and wedding reception setup in Gweru'
    },
    gallery: [
      {
        src: '/real/tents-marquees/51-stretch-tent-seating-setup.webp',
        alt: 'Stretch tent with tables and chairs arranged underneath'
      },
      {
        src: '/real/tents-marquees/49-draped-tent-interior.webp',
        alt: 'Draped interior of a wedding marquee tent'
      },
      {
        src: '/real/tents-marquees/46-garden-tent-and-table-setup.webp',
        alt: 'Garden tent with table setup for an outdoor function'
      }
    ],
    intro: [
      'Bafethu Events & Logistics hires tents and marquees for weddings, church gatherings, graduations, corporate functions and memorials in Gweru. A tent protects your guests from sun and rain and gives your decorator a defined space for draping, lighting and staging.',
      'We hire heavy-duty waterproof peg and pole tents, framed tents, stretch tents and gazebos. Each option suits a different ground surface and look, so we assess your venue before recommending a structure. Setup and teardown are handled by our crew, and we can combine the tent with chairs, tables, lighting and a stage for a complete outdoor setup.'
    ],
    options: [
      {
        name: 'Peg and pole tents',
        detail:
          'Heavy-duty waterproof tents for larger gatherings on grass or soft ground, secured with pegs and poles.'
      },
      {
        name: 'Frame tents',
        detail:
          'Self-supporting tents that can be erected on paving, concrete or compacted ground where pegs cannot be used.'
      },
      {
        name: 'Stretch tents',
        detail:
          'A modern curved canopy that suits garden weddings and contemporary receptions, with open sides for airflow.'
      },
      {
        name: 'Gazebos',
        detail:
          'Compact shelter for registration desks, catering points, photo booths and small family gatherings.'
      },
      {
        name: 'Marquee interiors',
        detail:
          'Draping, lighting and flooring-style styling added inside the tent to match your wedding or corporate theme.'
      }
    ],
    planning: [
      'The right tent size depends on the layout inside it, not only the guest count. Seated round tables, theatre rows and standing cocktail setups all need different space, and the stage, buffet and dance floor also take up room. Share your guest count and planned layout and we will advise on the structure that fits comfortably.',
      'Outdoor events in Gweru need a site check for access, slope and ground conditions. Tell us whether a truck can reach the setup point, whether there are walls, trees or power lines nearby, and what time the venue allows setup. Wind and rain can affect stretch and frame tents, so we confirm the setup plan with you before the event.',
      DELIVERY_NOTE
    ],
    faqs: [
      {
        question: 'Are your tents waterproof?',
        answer:
          'Our peg and pole tents are heavy-duty and waterproof, and frame and stretch tents are supplied with weather protection suited to their design. We still recommend a sensible wet-weather plan for outdoor events in Gweru.'
      },
      {
        question: 'Can a tent be set up on concrete or paving?',
        answer:
          'Yes, using a frame tent or a suitable weighted structure. Peg and pole tents need soft ground, so tell us the surface when you enquire and we will recommend the correct option.'
      },
      {
        question: 'Do you provide flooring inside the tent?',
        answer:
          'Flooring is not part of the standard tent hire. If your venue is uneven or muddy, mention it in your enquiry and we will discuss suitable options or positioning.'
      },
      {
        question: 'How much does tent hire cost in Gweru?',
        answer:
          'Tent pricing depends on the structure, size, ground conditions, delivery distance and setup time. Send your date, venue and guest count on WhatsApp for a quotation.'
      },
      {
        question: 'Can you supply chairs and tables with the tent?',
        answer:
          'Yes. Most clients book the tent together with chairs, tables, decoration and lighting so one crew handles delivery, setup and collection.'
      }
    ],
    related: ['chair-hire-gweru', 'table-hire-gweru', 'stage-hire-gweru'],
    whatsappMessage:
      'Hello Bafethu Events & Logistics, I would like a quotation for tent or marquee hire in Gweru. Event date: ___. Guest count: ___. Venue and ground surface: ___.'
  },
  {
    slug: 'pa-system-hire-gweru',
    path: '/pa-system-hire-gweru',
    navLabel: 'PA & Sound Hire',
    serviceTitle: 'PA Systems',
    h1: 'PA & Sound System Hire in Gweru',
    title: 'PA & Sound System Hire Gweru | Speakers & Mics',
    description:
      'Hire a PA system in Gweru for weddings, conferences and church services. Powered speakers, wireless microphones, audio mixers and on-site technical support.',
    keywords:
      'PA system hire Gweru, sound system hire Gweru, PA hire Gweru, speakers for hire Gweru, wireless microphone hire Gweru, sound equipment hire Gweru, public address system Gweru',
    sitemapPriority: 0.92,
    hero: {
      src: '/real/sound-pa/13-speakers-with-audio-mixer.webp',
      alt: 'PA speakers and audio mixer set up for an event in Gweru'
    },
    gallery: [
      {
        src: '/real/sound-pa/23-outdoor-pa-stack.webp',
        alt: 'Outdoor PA speaker stack for a large event'
      },
      {
        src: '/real/sound-pa/25-digital-sound-mixing-desk.webp',
        alt: 'Digital sound mixing desk used for live event audio'
      },
      {
        src: '/real/microphones/01-wireless-microphone-kit.webp',
        alt: 'Wireless microphone kit ready for a wedding or conference'
      }
    ],
    intro: [
      'Bafethu Events & Logistics hires PA and sound systems for weddings, conferences, church services, graduations and community events in Gweru. Clear speech and balanced music are essential to a programme, so we match the speakers and microphones to the venue rather than sending the same kit to every event.',
      'Our sound hire includes powered speakers, wireless microphones, audio mixers and setup by a technician who runs a sound check before guests arrive. If you have a DJ, MC, worship team or guest speaker, we coordinate inputs and levels so transitions during the programme are smooth.'
    ],
    options: [
      {
        name: 'Powered PA speakers',
        detail:
          'Active speakers for indoor halls, outdoor grounds and marquees, positioned to cover the audience evenly.'
      },
      {
        name: 'Wireless microphones',
        detail:
          'Handheld cordless microphones for officiants, MCs, speakers and performers, with spare batteries on site.'
      },
      {
        name: 'Audio mixers',
        detail:
          'Mixing desks that balance microphones, backing tracks and DJ inputs during the event.'
      },
      {
        name: 'Line-array and larger PA setups',
        detail:
          'Expanded sound for bigger venues and audiences where a simple speaker pair would not cover the space.'
      },
      {
        name: 'On-site technical support',
        detail:
          'A technician to set up, sound check and monitor the system through your programme.'
      }
    ],
    planning: [
      'Tell us the venue type, approximate audience size and whether the event is indoors or outdoors. An open field loses sound quickly, while a hall with hard walls can sound harsh if the speakers are placed badly. Sharing a few photos of the venue helps us plan speaker positions before the day.',
      'Confirm the power supply at the venue and where the sound desk can stand. For weddings, we usually need a microphone for the officiant and one for readings or speeches, plus a music source for the procession and reception. For conferences, allow time for a proper sound check with the speakers who will actually use the microphones.',
      DELIVERY_NOTE
    ],
    faqs: [
      {
        question: 'Is a technician included with PA system hire?',
        answer:
          'Yes. Our sound hire includes setup, a sound check and technical support during the event so microphones and levels can be adjusted as the programme moves along.'
      },
      {
        question: 'Can I play my own playlist through the PA system?',
        answer:
          'Yes. You can connect a laptop, phone or DJ controller through the mixer. Tell us the connection type in advance so the correct cables are packed.'
      },
      {
        question: 'How many microphones will I need for a wedding?',
        answer:
          'Most weddings use two handheld microphones: one for the officiant and one for readings, vows or speeches. Larger receptions sometimes add a third for the MC or entertainment.'
      },
      {
        question: 'Do you hire sound systems for outdoor events in Gweru?',
        answer:
          'Yes. Outdoor events need more speaker coverage and careful placement, and we plan for wind, neighbours and power access when quoting.'
      },
      {
        question: 'How much does PA system hire cost in Gweru?',
        answer:
          'The quotation depends on audience size, venue, equipment and whether a technician is required for the full programme. Send your event details on WhatsApp for pricing.'
      }
    ],
    related: ['stage-hire-gweru', 'event-lighting-hire-gweru', 'chair-hire-gweru'],
    whatsappMessage:
      'Hello Bafethu Events & Logistics, I would like a quotation for PA or sound system hire in Gweru. Event date: ___. Venue and audience size: ___. Indoor or outdoor: ___.'
  },
  {
    slug: 'stage-hire-gweru',
    path: '/stage-hire-gweru',
    navLabel: 'Stage Hire',
    serviceTitle: 'Stage Hire',
    h1: 'Stage Hire in Gweru',
    title: 'Stage Hire Gweru | Modular Event Staging & Backdrops',
    description:
      'Hire a stage in Gweru for graduations, conferences, weddings and performances. Modular staging, steps, safety railings and custom backdrops with delivery and setup.',
    keywords:
      'stage hire Gweru, staging hire Gweru, event stage Gweru, graduation stage hire Gweru, conference stage Gweru, modular stage hire Zimbabwe',
    sitemapPriority: 0.9,
    hero: {
      src: '/real/lighting-stage/06-stage-truss-and-lighting-rig.webp',
      alt: 'Modular event stage with truss and lighting rig in Gweru'
    },
    gallery: [
      {
        src: '/real/lighting-stage/08-indoor-stage-and-sound-setup.webp',
        alt: 'Indoor stage with sound system set up for a corporate event'
      },
      {
        src: '/real/lighting-stage/09-stage-and-speaker-setup.webp',
        alt: 'Stage and speaker setup for a graduation ceremony'
      },
      {
        src: '/real/event-decor/65-green-and-gold-stage-decor.webp',
        alt: 'Stage decorated in green and gold for a formal ceremony'
      }
    ],
    intro: [
      'Bafethu Events & Logistics hires stages for graduations, conferences, weddings, award ceremonies and performances in Gweru. A raised stage gives speakers and performers visibility, separates the formal programme from the audience, and creates a focal point for photography.',
      'We supply modular stage platforms that can be configured to the size of your programme, with steps, safety railings and backdrop options. Stages are installed and checked by our crew, and we can combine them with PA, lighting and decoration so the front of the room is planned as one setup.'
    ],
    options: [
      {
        name: 'Modular stage platforms',
        detail:
          'Sectional staging configured to suit small panel discussions or larger graduation and performance programmes.'
      },
      {
        name: 'Steps and red carpet',
        detail:
          'Safe access steps with carpet finish for graduands, VIPs and award recipients.'
      },
      {
        name: 'Safety railings',
        detail:
          'Railings for the rear and sides of the stage where the programme or venue requires them.'
      },
      {
        name: 'Custom backdrops',
        detail:
          'Backdrops that frame the stage and support your theme, branding or ceremony colours.'
      },
      {
        name: 'Stage lighting and sound',
        detail:
          'Spotlights, ambient lighting, microphones and speakers added to the stage setup.'
      }
    ],
    planning: [
      'Stage height and size should follow the programme. A graduation needs room for a line of graduands and a handover table, while a conference panel needs a wide, shallow stage with clear sight lines. Tell us how many people will be on the stage at once and whether there will be a procession.',
      'Check the venue for ceiling height, access for stage sections, and a level floor. Stages can be installed indoors or in a well-serviced marquee, but outdoor setups need a stable base and weather protection. We confirm the layout and installation time with the venue before the event.',
      DELIVERY_NOTE
    ],
    faqs: [
      {
        question: 'What stage sizes do you hire in Gweru?',
        answer:
          'Stages are built from modular sections, so the size is configured around your programme rather than limited to one standard size. Share the number of people on stage and the venue dimensions for a recommendation.'
      },
      {
        question: 'How long does it take to install a stage?',
        answer:
          'Installation time depends on the stage size and venue access. We schedule setup with the venue so the stage is ready before rehearsals or decoration begin.'
      },
      {
        question: 'Can the stage be used outdoors?',
        answer:
          'Yes, in a suitable marquee or sheltered position with a stable base. We assess wind, ground conditions and weather protection before confirming an outdoor stage.'
      },
      {
        question: 'Do you provide steps and railings with the stage?',
        answer:
          'Yes. Steps, carpet finish and safety railings are quoted with the stage where the programme or venue requires them.'
      },
      {
        question: 'Can you add our branding to the stage backdrop?',
        answer:
          'We can supply a backdrop that supports your colours or event theme. Share your branding requirements early so the backdrop can be prepared before delivery.'
      }
    ],
    related: ['pa-system-hire-gweru', 'event-lighting-hire-gweru', 'tent-hire-gweru'],
    whatsappMessage:
      'Hello Bafethu Events & Logistics, I would like a quotation for stage hire in Gweru. Event date: ___. Event type: ___. Venue: ___.'
  },
  {
    slug: 'event-lighting-hire-gweru',
    path: '/event-lighting-hire-gweru',
    navLabel: 'Event Lighting',
    serviceTitle: 'Lighting',
    h1: 'Event Lighting Hire in Gweru',
    title: 'Event Lighting Hire Gweru | LED Uplighting & Festoons',
    description:
      'Hire event lighting in Gweru for weddings, conferences and parties. LED uplighters, fairy and festoon lights, spotlights and ambient lighting with setup.',
    keywords:
      'event lighting hire Gweru, lighting hire Gweru, LED uplighting Gweru, fairy lights hire Gweru, festoon lights Gweru, wedding lighting Gweru, stage lighting Gweru',
    sitemapPriority: 0.88,
    hero: {
      src: '/real/lighting-stage/05-led-lighting-collection.webp',
      alt: 'Collection of LED event lighting fixtures available for hire in Gweru'
    },
    gallery: [
      {
        src: '/real/lighting-stage/04-event-lighting-fixtures.webp',
        alt: 'Event lighting fixtures set up for a function'
      },
      {
        src: '/real/lighting-stage/07-colourful-led-light-display.webp',
        alt: 'Colourful LED light display at an event'
      },
      {
        src: '/real/sound-pa/16-led-par-stage-light.webp',
        alt: 'LED PAR stage light illuminating an event stage'
      }
    ],
    intro: [
      'Bafethu Events & Logistics hires event lighting for weddings, conferences, parties and church gatherings in Gweru. Lighting changes the mood of a room, highlights the stage and top table, and keeps photographs and video looking clean after sunset.',
      'We supply LED uplighters, fairy and festoon lights, spotlights and ambient decorative lighting. Colours can be matched to your theme or brand, and we plan the lighting together with the tent, stage and décor so cables and fixtures do not spoil the finished look.'
    ],
    options: [
      {
        name: 'LED uplighters',
        detail:
          'Floor-level lights that wash walls and draping in colour, popular for weddings and corporate dinners.'
      },
      {
        name: 'Fairy and festoon lights',
        detail:
          'Warm decorative strings for trees, marquees, backdrops and outdoor reception areas.'
      },
      {
        name: 'Spotlights',
        detail:
          'Focused lighting for speeches, performances, cakes and award presentations.'
      },
      {
        name: 'LED PAR stage lights',
        detail:
          'Colour-changing stage wash lights for performances, DJ sets and dance floors.'
      },
      {
        name: 'Ambient décor lighting',
        detail:
          'Soft background lighting that keeps the room usable without overpowering the décor.'
      }
    ],
    planning: [
      'Start with the mood you want: warm and romantic for a wedding, clean and bright for a conference, or colourful and energetic for a party. Share your theme colours and we will suggest fixture placement and intensity that work with the venue and photography.',
      'Power and access matter. Tell us where power points are available, whether the venue has a generator, and whether lights will be outdoors. For tents and marquees, we fix lights safely to the structure and keep cabling away from walkways. A site visit or a few photos helps avoid last-minute changes.',
      DELIVERY_NOTE
    ],
    faqs: [
      {
        question: 'What is LED uplighting?',
        answer:
          'LED uplighters sit on the floor and project colour up walls, draping and tent linings. They are a popular way to tie a venue to a wedding or brand colour scheme.'
      },
      {
        question: 'Can the lights match our wedding colours?',
        answer:
          'Yes. Share your colour palette and we will match the uplighting and accents as closely as the fixtures allow.'
      },
      {
        question: 'Do you install the lighting at the venue?',
        answer:
          'Yes. Our crew positions, rigs and tests the lighting before the event, and collects it afterwards.'
      },
      {
        question: 'Can you light an outdoor event in Gweru?',
        answer:
          'Yes, provided there is safe power and the fixtures can be positioned away from walkways and weather. We plan outdoor lighting with the tent and stage setup.'
      },
      {
        question: 'How much does event lighting hire cost in Gweru?',
        answer:
          'Pricing depends on the number of fixtures, the venue, setup time and whether lighting is combined with a stage or tent. WhatsApp your event details for a quotation.'
      }
    ],
    related: ['stage-hire-gweru', 'tent-hire-gweru', 'event-decoration-hire-gweru'],
    whatsappMessage:
      'Hello Bafethu Events & Logistics, I would like a quotation for event lighting hire in Gweru. Event date: ___. Venue: ___. Theme colours: ___.'
  },
  {
    slug: 'event-decoration-hire-gweru',
    path: '/event-decoration-hire-gweru',
    navLabel: 'Event Decoration',
    serviceTitle: 'Decorations',
    h1: 'Event Decoration Hire in Gweru',
    title: 'Event Decoration Hire Gweru | Draping & Centerpieces',
    description:
      'Hire event decorations in Gweru for weddings and corporate functions. Tablecloths, runners, floral centerpieces, draping, backdrops and chair covers with setup.',
    keywords:
      'event decoration hire Gweru, event decorations Gweru, wedding decorations Gweru, draping hire Gweru, centerpieces Gweru, chair covers Gweru, backdrop hire Gweru',
    sitemapPriority: 0.88,
    hero: {
      src: '/real/event-decor/66-floral-ceremony-stage.webp',
      alt: 'Floral ceremony stage decoration in Gweru'
    },
    gallery: [
      {
        src: '/real/event-decor/62-round-floral-backdrop.webp',
        alt: 'Round floral backdrop for a wedding ceremony'
      },
      {
        src: '/real/event-decor/75-floral-ceremony-arch.webp',
        alt: 'Floral ceremony arch decorated for a wedding'
      },
      {
        src: '/real/event-decor/72-layered-event-backdrop.webp',
        alt: 'Layered event backdrop with draping and floral details'
      }
    ],
    intro: [
      'Bafethu Events & Logistics hires event decorations for weddings, corporate functions, graduations and church ceremonies in Gweru. We focus on the details guests notice first: table linens, centrepieces, chair covers, draped backdrops and the entrance or stage feature.',
      'Decoration works best when it is planned with the venue, tables and lighting. Share your colour palette, the number of tables and any inspiration photos, and we will suggest a scheme that can be installed within your venue access times and budget.'
    ],
    options: [
      {
        name: 'Tablecloths and runners',
        detail:
          'Linens, overlays and runners sized to the tables you are hiring, in colours that match your theme.'
      },
      {
        name: 'Floral centrepieces',
        detail:
          'Table arrangements and display pieces that bring colour and height to guest tables and photo areas.'
      },
      {
        name: 'Draping and backdrops',
        detail:
          'Fabric draping for walls, ceilings, stages and ceremony arches, including feature backdrops.'
      },
      {
        name: 'Chair covers and tie-backs',
        detail:
          'Covers and coloured sashes that unify the seating with the rest of the décor.'
      },
      {
        name: 'Entrance and stage styling',
        detail:
          'Coordinated entrance, aisle and stage decoration that frames the ceremony and photographs.'
      }
    ],
    planning: [
      'Decide on the areas that matter most: the entrance, the ceremony backdrop, the top table and the guest tables. Decorating every surface usually costs more without improving the guest experience. A focused scheme with consistent colours often looks more polished in photographs.',
      'Book decoration together with the tent, tables and chairs so the crew installs everything in one pass. Confirm when the venue allows access, whether the ceremony and reception are in the same room, and whether anything needs to be moved between the two. Send us your inspiration photos and table count to start planning.',
      DELIVERY_NOTE
    ],
    faqs: [
      {
        question: 'Do you decorate the venue as well as hire the items?',
        answer:
          'Yes. Decoration hire includes installation and collection of the items you book, so the linens, draping and centrepieces are set up and removed by our crew.'
      },
      {
        question: 'Can you work with our own decorations?',
        answer:
          'Tell us what you already have when you enquire. We can plan around your items where they fit the scheme, and avoid duplicating pieces you do not need.'
      },
      {
        question: 'How early can you set up decorations?',
        answer:
          'Setup time depends on the venue and the size of the scheme. We agree access times with the venue in advance so decoration is complete before guests arrive.'
      },
      {
        question: 'Can you match a specific wedding colour theme?',
        answer:
          'Yes. Share your colour palette and any reference photos, and we will recommend linens, chair sashes and floral colours that work together.'
      },
      {
        question: 'How much does event decoration hire cost in Gweru?',
        answer:
          'Decoration is quoted per event based on the areas being styled, the number of tables and the items selected. Send your date, venue and table count on WhatsApp for a quotation.'
      }
    ],
    related: ['chair-hire-gweru', 'table-hire-gweru', 'event-lighting-hire-gweru'],
    whatsappMessage:
      'Hello Bafethu Events & Logistics, I would like a quotation for event decoration hire in Gweru. Event date: ___. Venue: ___. Tables and colour theme: ___.'
  },
  {
    slug: 'vip-furniture-hire-gweru',
    path: '/vip-furniture-hire-gweru',
    navLabel: 'VIP Furniture',
    serviceTitle: 'VIP Furniture',
    h1: 'VIP Furniture Hire in Gweru',
    title: 'VIP Furniture Hire Gweru | Lounge Suites & Ottomans',
    description:
      'Hire VIP furniture in Gweru for weddings, corporate events and launches. Chesterfield sofas, ottoman benches, glass coffee tables and premium rugs with setup.',
    keywords:
      'VIP furniture hire Gweru, lounge furniture hire Gweru, chesterfield sofa hire Gweru, event furniture hire Gweru, VIP lounge Gweru, corporate furniture hire Gweru',
    sitemapPriority: 0.86,
    hero: {
      src: '/real/event-decor/58-lounge-style-ceremony-decor.webp',
      alt: 'VIP lounge-style seating area set up for a ceremony'
    },
    gallery: [
      {
        src: '/real/chairs-tables/32-event-seating-arrangement.webp',
        alt: 'Premium event seating arranged for VIP guests'
      },
      {
        src: '/real/event-decor/73-purple-ceremony-decor.webp',
        alt: 'Purple-themed ceremony lounge and decor setup'
      },
      {
        src: '/real/event-decor/61-draped-ceremony-setting.webp',
        alt: 'Draped ceremony setting with lounge furniture'
      }
    ],
    intro: [
      'Bafethu Events & Logistics hires VIP furniture for weddings, corporate functions, product launches and private celebrations in Gweru. A lounge corner gives VIP guests a comfortable place to sit, creates a natural photo backdrop and lifts the overall look of the venue.',
      'Our VIP range includes Chesterfield-style sofas, ottoman benches, glass coffee tables and premium area rugs. We arrange the pieces as a coordinated lounge set, and we can position it near the stage, the entrance or a garden photo area depending on your floor plan.'
    ],
    options: [
      {
        name: 'Chesterfield sofas',
        detail:
          'Classic buttoned sofas that anchor a VIP lounge or couple’s seating area.'
      },
      {
        name: 'VIP ottoman benches',
        detail:
          'Low, upholstered benches for guest seating, photo setups and informal lounge arrangements.'
      },
      {
        name: 'Glass coffee tables',
        detail:
          'Display tables for drinks, programmes, gifts or floral arrangements within the lounge.'
      },
      {
        name: 'Premium area rugs',
        detail:
          'Rugs that define the lounge zone and finish the floor under the seating.'
      },
      {
        name: 'Coordinated lounge setups',
        detail:
          'Furniture arranged as a complete set, with optional décor and lighting to match your theme.'
      }
    ],
    planning: [
      'Choose a location with enough space for guests to sit and for others to pass. A VIP lounge placed in a walkway or in front of a fire exit creates problems, so check the venue’s layout and any safety requirements. Share the room plan or photos and we will suggest a position that looks good and works practically.',
      'VIP furniture is usually booked with décor, lighting and a stage or backdrop, because the lounge becomes part of the photo setting. Confirm whether the event is indoors or outdoors; outdoor lounges need level ground and protection from weather. Tell us your theme colours so rugs and upholstery fit the overall scheme.',
      DELIVERY_NOTE
    ],
    faqs: [
      {
        question: 'What is included in VIP furniture hire?',
        answer:
          'We supply and arrange the selected sofas, benches, tables and rugs as a lounge set, then collect them after the event. Décor and lighting can be added to complete the area.'
      },
      {
        question: 'Can VIP furniture be used outdoors?',
        answer:
          'It can be positioned outdoors on level ground in suitable weather, ideally under a tent or marquee. We confirm the surface and weather protection before the event.'
      },
      {
        question: 'Do you deliver and arrange the furniture?',
        answer:
          'Yes. Our crew delivers, positions and styles the furniture, and collects it at the end of the event.'
      },
      {
        question: 'Can the lounge match our wedding colours?',
        answer:
          'Share your palette and we will coordinate rugs, cushions and nearby décor as closely as the available stock allows.'
      },
      {
        question: 'How much does VIP furniture hire cost in Gweru?',
        answer:
          'The cost depends on the pieces selected, the size of the lounge and delivery. Send your event date, venue and requirements on WhatsApp for a quotation.'
      }
    ],
    related: ['event-decoration-hire-gweru', 'event-lighting-hire-gweru', 'stage-hire-gweru'],
    whatsappMessage:
      'Hello Bafethu Events & Logistics, I would like a quotation for VIP furniture hire in Gweru. Event date: ___. Venue: ___. Lounge requirements: ___.'
  }
];

export const servicePageBySlug = Object.fromEntries(
  servicePages.map((page) => [page.slug, page])
);

export const servicePagePaths = servicePages.map((page) => page.path);

export function getServicePageByPath(pathname) {
  return servicePages.find((page) => page.path === pathname) || null;
}
