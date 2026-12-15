export type CollectionCategory =
  | '7-Seater Collection'
  | '4-Seater Collection'
  | 'Automatic Collection'
  | 'SUV Collection';

export interface VehicleColor {
  id: string;
  name: string;
  hex: string;
  metallicAccent: string;
  image: string;
}

export interface VehicleSpec {
  label: string;
  value: string;
}

export interface Vehicle {
  id: string;
  slug: string;
  name: string;
  manufacturer: string;
  category: CollectionCategory;
  bodyStyle: string;
  seatingCapacity: string;
  transmission: string;
  fuelType: string;
  engineSummary: string;
  tagline: string;
  description: string;
  colors: VehicleColor[];
  interiorImage: string;
  keySpecs: VehicleSpec[];
  comfortFeatures: string[];
  safetyFeatures: string[];
}

export const COLLECTION_CATEGORIES: {
  id: CollectionCategory;
  shortTitle: string;
  subtitle: string;
  description: string;
}[] = [
  {
    id: '7-Seater Collection',
    shortTitle: '7-Seater',
    subtitle: 'Executive & Family Touring',
    description:
      'Spacious multi-utility vehicles and flagship touring cabins engineered for effortless group travel and highway composure.',
  },
  {
    id: '4-Seater Collection',
    shortTitle: '4-Seater',
    subtitle: 'Urban & Everyday Precision',
    description:
      'Refined sedans, agile hatchbacks, and compact crossovers crafted for smooth city commutes and weekend escapes.',
  },
  {
    id: 'Automatic Collection',
    shortTitle: 'Automatic',
    subtitle: 'Effortless Two-Pedal Drive',
    description:
      'Modern automatic SUVs delivering seamless gear transitions and relaxed confidence in dense urban traffic or open highways.',
  },
  {
    id: 'SUV Collection',
    shortTitle: 'SUV',
    subtitle: 'Commanding Presence & Capability',
    description:
      'Purpose-built SUVs combining sculpted road presence, elevated driving ergonomics, and rugged all-terrain engineering.',
  },
];

export const VEHICLES: Vehicle[] = [
  // =========================================================================
  // 7-SEATER COLLECTION
  // =========================================================================
  {
    id: 'ertiga',
    slug: 'maruti-suzuki-ertiga',
    name: 'Maruti Suzuki Ertiga',
    manufacturer: 'Maruti Suzuki',
    category: '7-Seater Collection',
    bodyStyle: 'Multi-Purpose Vehicle (MPV)',
    seatingCapacity: '7 Seats',
    transmission: '5-Speed Manual / 6-Speed Automatic',
    fuelType: 'Petrol / Smart Hybrid',
    engineSummary: '1.5L K15C Smart Hybrid Petrol (1,462 cc) · 101.6 bhp · 139 Nm',
    tagline: 'Versatile three-row comfort crafted for family and executive journeys.',
    description:
      'The Maruti Suzuki Ertiga pairs a refined 1.5-litre K15C Smart Hybrid petrol powertrain with generous three-row ergonomics. Designed for unhurried highway cruising and effortless city manoeuvrability, its flexible 7-seat cabin offers dedicated rear air conditioning, generous legroom across all rows, and poised ride quality—making it an ideal companion for airport transfers, outstation family tours, and group travel.',
    colors: [
      {
        id: 'magma-grey',
        name: 'Magma Grey',
        hex: '#4A4E54',
        metallicAccent: '#7C828D',
        image: '/vehicles/ertiga-magma-grey.jpg',
      },
      {
        id: 'white',
        name: 'White',
        hex: '#F2F4F7',
        metallicAccent: '#FFFFFF',
        image: '/vehicles/ertiga-white.jpg',
      },
      {
        id: 'blue',
        name: 'Blue',
        hex: '#1D4273',
        metallicAccent: '#3D6FB3',
        image: '/vehicles/ertiga-blue.jpg',
      },
    ],
    interiorImage: '/vehicles/interior-mpv.jpg',
    keySpecs: [
      { label: 'Engine', value: '1,462 cc K15C Smart Hybrid' },
      { label: 'Max Power', value: '101.64 bhp @ 6,000 rpm' },
      { label: 'Max Torque', value: '139 Nm @ 4,300 rpm' },
      { label: 'Seating', value: '7 Passengers (3-Row)' },
      { label: 'Transmission', value: '5-Speed MT / 6-Speed AT' },
      { label: 'Dimensions', value: '4,395 × 1,735 × 1,690 mm' },
    ],
    comfortFeatures: [
      'Roof-mounted rear AC vents with dedicated blower control',
      '60:40 split second-row & 50:50 split reclining third-row seats',
      'Touchscreen infotainment with smartphone connectivity',
      'Tilt-adjustable steering wheel & front centre armrest',
    ],
    safetyFeatures: [
      'Dual front airbags & Electronic Stability Program (ESP)',
      'ABS with Electronic Brake-force Distribution (EBD)',
      'Hill-Hold Assist (Automatic variants)',
      'ISOFIX child seat anchorages & rear parking sensors',
    ],
  },
  {
    id: 'innova-crysta',
    slug: 'toyota-innova-crysta',
    name: 'Toyota Innova Crysta',
    manufacturer: 'Toyota',
    category: '7-Seater Collection',
    bodyStyle: 'Full-Size MPV',
    seatingCapacity: '7 Seats',
    transmission: '5-Speed Manual (RWD)',
    fuelType: 'Diesel',
    engineSummary: '2.4L GD Turbo-Diesel (2,393 cc) · 150 PS · 343 Nm',
    tagline: 'Enduring long-distance authority with commanding diesel torque.',
    description:
      'Renowned across India for highway poise and unwavering dependability, the Toyota Innova Crysta combines a muscular 2.4-litre turbo-diesel engine with a ladder-frame chassis built for long-distance composure. Inside, sculpted seating, quiet cabin insulation, and rear climate control deliver a relaxed, executive travel experience whether navigating intercity expressways or mountain ascents.',
    colors: [
      {
        id: 'grey',
        name: 'Grey',
        hex: '#5D6166',
        metallicAccent: '#8C929A',
        image: '/vehicles/innova-crysta-grey.jpg',
      },
    ],
    interiorImage: '/vehicles/interior-mpv.jpg',
    keySpecs: [
      { label: 'Engine', value: '2.4L 4-Cylinder GD Turbo-Diesel' },
      { label: 'Max Power', value: '150 PS @ 3,400 rpm' },
      { label: 'Max Torque', value: '343 Nm @ 1,400–2,800 rpm' },
      { label: 'Seating', value: '7 Passengers' },
      { label: 'Transmission', value: '5-Speed Manual (RWD)' },
      { label: 'Wheelbase', value: '2,750 mm' },
    ],
    comfortFeatures: [
      'Automatic climate control with rear AC vents',
      'Eco & Power drive modes for tailored throttle response',
      'Generous luggage capacity with foldable third-row seats',
      'Ergonomic high-seating command driving position',
    ],
    safetyFeatures: [
      'ABS with EBD & Brake Assist (BA)',
      'Vehicle Stability Control (VSC) & Hill-Start Assist Control (HAC)',
      'Multiple airbags (3 to 7 airbags depending on grade)',
      'Front & rear parking sensors with impact-absorbing body structure',
    ],
  },
  {
    id: 'creta',
    slug: 'hyundai-creta',
    name: 'Hyundai Creta',
    manufacturer: 'Hyundai',
    category: '7-Seater Collection',
    bodyStyle: 'Mid-Size SUV',
    seatingCapacity: '5 Seats',
    transmission: '6-Speed Manual / IVT / 6-Speed AT / 7-Speed DCT',
    fuelType: 'Petrol / Diesel',
    engineSummary: '1.5L MPi Petrol / CRDi Diesel · Up to 160 PS',
    tagline: 'Sculpted urban sophistication with refined cabin technology.',
    description:
      'The Hyundai Creta blends bold parametric exterior styling with a quiet, thoughtfully appointed cabin. Engineered for smooth suspension damping and effortless highway stability, it features intuitive dual-screen instrumentation, rear AC comfort, and six standard airbags. Whether for business travel or weekend getaways, the Creta delivers composed, confident motoring.',
    colors: [
      {
        id: 'burgundy',
        name: 'Burgundy',
        hex: '#5E1B28',
        metallicAccent: '#8E2D40',
        image: '/vehicles/creta-burgundy.jpg',
      },
    ],
    interiorImage: '/vehicles/interior-suv.jpg',
    keySpecs: [
      { label: 'Engine Options', value: '1.5L MPi Petrol / 1.5L CRDi Diesel' },
      { label: 'Power Output', value: '115–116 PS (160 PS Turbo)' },
      { label: 'Seating', value: '5 Passengers' },
      { label: 'Transmission', value: 'MT / IVT / AT / DCT' },
      { label: 'Dimensions', value: '4,330 × 1,790 × 1,635 mm' },
      { label: 'Wheelbase', value: '2,610 mm' },
    ],
    comfortFeatures: [
      'Dual-zone automatic climate control & rear AC vents',
      'Integrated infotainment & digital driver display',
      'Rear seat centre armrest & ample boot space',
      'Refined NVH insulation for quiet cabin cruising',
    ],
    safetyFeatures: [
      '6 Airbags standard across all variants',
      'Electronic Stability Control (ESC) & Vehicle Stability Management',
      'All-wheel disc brakes & Hill-Start Assist Control (HAC)',
      'Tyre Pressure Monitoring System (TPMS) & rear camera',
    ],
  },

  // =========================================================================
  // 4-SEATER COLLECTION
  // =========================================================================
  {
    id: 'aura',
    slug: 'hyundai-aura',
    name: 'Hyundai Aura',
    manufacturer: 'Hyundai',
    category: '4-Seater Collection',
    bodyStyle: 'Compact Sedan',
    seatingCapacity: '5 Seats',
    transmission: '5-Speed Manual / 5-Speed Smart Auto AMT',
    fuelType: 'Petrol / Bi-Fuel CNG',
    engineSummary: '1.2L Kappa Petrol (1,197 cc) · 83 PS · 113.8 Nm',
    tagline: 'Tailored compact sedan poise for effortless daily mobility.',
    description:
      'The Hyundai Aura offers the classic proportions of a three-box sedan in a nimble city-friendly footprint. Powered by Hyundai’s smooth 1.2-litre Kappa four-cylinder engine, it delivers quiet refinement, a generous 402-litre boot for luggage, and six standard airbags—making it a smart choice for corporate commutes, airport runs, and relaxed urban driving.',
    colors: [
      {
        id: 'white',
        name: 'White',
        hex: '#F2F4F7',
        metallicAccent: '#FFFFFF',
        image: '/vehicles/aura-white.jpg',
      },
      {
        id: 'blue',
        name: 'Blue',
        hex: '#19355E',
        metallicAccent: '#36619E',
        image: '/vehicles/aura-blue.jpg',
      },
    ],
    interiorImage: '/vehicles/interior-sedan.jpg',
    keySpecs: [
      { label: 'Engine', value: '1.2L Kappa Petrol' },
      { label: 'Max Power', value: '83 PS (69 PS CNG)' },
      { label: 'Max Torque', value: '113.8 Nm' },
      { label: 'Seating', value: '5 Passengers' },
      { label: 'Transmission', value: '5-Speed MT / Smart Auto AMT' },
      { label: 'Dimensions', value: '3,995 × 1,680 × 1,520 mm' },
    ],
    comfortFeatures: [
      'Rear AC vents & dedicated USB charging ports',
      'Spacious 402-litre sedan boot for travel luggage',
      '8-inch touchscreen audio with smartphone integration',
      'Height-adjustable driver seat & rear centre armrest',
    ],
    safetyFeatures: [
      '6 Airbags as standard equipment',
      'ABS with EBD & central locking',
      'Rear parking sensors & rearview camera',
      'Seatbelt reminders & high-speed alert',
    ],
  },
  {
    id: 'baleno',
    slug: 'maruti-suzuki-baleno',
    name: 'Maruti Suzuki Baleno',
    manufacturer: 'Maruti Suzuki',
    category: '4-Seater Collection',
    bodyStyle: 'Premium Hatchback',
    seatingCapacity: '5 Seats',
    transmission: '5-Speed Manual / 5-Speed AGS (AMT)',
    fuelType: 'Petrol / S-CNG',
    engineSummary: '1.2L Petrol (1,197 cc) · 82–88 bhp · 112.4 Nm',
    tagline: 'Fluid NEXA proportions with composed, spacious cabin comfort.',
    description:
      'Crafted with sculpted lines and a wide stance, the Maruti Suzuki Baleno elevates everyday hatchback travel. Its spacious cabin offers generous rear knee room, supple urban suspension tuning, and crisp infotainment ergonomics. Light steering and responsive low-end torque ensure effortless navigation through city avenues and open weekend highways alike.',
    colors: [
      {
        id: 'blue',
        name: 'Blue',
        hex: '#16386B',
        metallicAccent: '#2F62AD',
        image: '/vehicles/baleno-blue.jpg',
      },
      {
        id: 'red',
        name: 'Red',
        hex: '#9E1B24',
        metallicAccent: '#CC2F3A',
        image: '/vehicles/baleno-red.jpg',
      },
    ],
    interiorImage: '/vehicles/interior-hatchback.jpg',
    keySpecs: [
      { label: 'Engine', value: '1,197 cc Petrol' },
      { label: 'Max Power', value: '82 bhp @ 5,700 rpm' },
      { label: 'Max Torque', value: '112.4 Nm @ 4,500 rpm' },
      { label: 'Seating', value: '5 Passengers' },
      { label: 'Transmission', value: '5-Speed MT / 5-Speed AGS' },
      { label: 'Dimensions', value: '3,990 × 1,745 × 1,530 mm' },
    ],
    comfortFeatures: [
      'Automatic climate control with rear AC vents',
      'Wide cabin with generous rear legroom',
      'SmartPlay touchscreen infotainment system',
      '60:40 split-folding rear seats for flexible cargo',
    ],
    safetyFeatures: [
      'Up to 6 airbags & Electronic Stability Program (ESP)',
      'ABS with EBD & Hill-Hold Assist',
      'ISOFIX child seat anchorages',
      'Rear parking sensors & camera',
    ],
  },
  {
    id: 'fronx',
    slug: 'maruti-suzuki-fronx',
    name: 'Maruti Suzuki Fronx',
    manufacturer: 'Maruti Suzuki',
    category: '4-Seater Collection',
    bodyStyle: 'Compact Coupe Crossover',
    seatingCapacity: '5 Seats',
    transmission: '5-Speed MT / 5-Speed AMT / 6-Speed AT',
    fuelType: 'Petrol / Turbo Petrol / S-CNG',
    engineSummary: '1.2L DualJet (88.5 bhp) / 1.0L Turbo Boosterjet (98.7 bhp)',
    tagline: 'Aerodynamic coupe silhouette with 190 mm ground clearance.',
    description:
      'The Maruti Suzuki Fronx merges a sweeping coupe-inspired roofline with the elevated 190 mm ground clearance of a modern crossover. Its dual-tone cabin, poised suspension, and choice of smooth naturally aspirated or spirited Boosterjet turbo powertrains deliver agile handling across uneven city roads and crisp highway stretches.',
    colors: [
      {
        id: 'silver',
        name: 'Silver',
        hex: '#AEB6C2',
        metallicAccent: '#DCE1E8',
        image: '/vehicles/fronx-silver.jpg',
      },
    ],
    interiorImage: '/vehicles/interior-suv.jpg',
    keySpecs: [
      { label: 'Engine Options', value: '1.2L DualJet / 1.0L Turbo' },
      { label: 'Max Power', value: '88.5 bhp / 98.7 bhp' },
      { label: 'Max Torque', value: '113 Nm / 147.6 Nm' },
      { label: 'Seating', value: '5 Passengers' },
      { label: 'Ground Clearance', value: '190 mm' },
      { label: 'Dimensions', value: '3,995 × 1,765 × 1,550 mm' },
    ],
    comfortFeatures: [
      'Elevated crossover seating with clear forward visibility',
      'Automatic climate control & rear AC vents',
      'Wireless smartphone connectivity (select trims)',
      '308-litre boot space with 60:40 split rear seatback',
    ],
    safetyFeatures: [
      'Electronic Stability Program (ESP) & Hill-Hold Assist',
      'ABS with EBD & Brake Assist',
      'Up to 6 airbags & ISOFIX child seat mounts',
      'Rear parking sensors & reverse camera',
    ],
  },
  {
    id: 'dzire',
    slug: 'maruti-suzuki-dzire',
    name: 'Maruti Suzuki Dzire',
    manufacturer: 'Maruti Suzuki',
    category: '4-Seater Collection',
    bodyStyle: 'Compact Sedan',
    seatingCapacity: '5 Seats',
    transmission: '5-Speed Manual / 5-Speed AMT (AGS)',
    fuelType: 'Petrol / S-CNG',
    engineSummary: '1.2L Z12E Petrol (1,197 cc) · 82.9 bhp · 112.4 Nm',
    tagline: '5-star Bharat NCAP safety paired with timeless sedan poise.',
    description:
      'The latest-generation Maruti Suzuki Dzire sets a benchmark in the compact sedan class with a 5-star Bharat NCAP safety rating and six standard airbags. Powered by the efficient 1.2-litre Z-Series petrol engine, it offers refined ride comfort, quiet cabin acoustics, and a well-proportioned boot—ideal for executive transfers and effortless intercity drives.',
    colors: [
      {
        id: 'silver',
        name: 'Silver',
        hex: '#B3BAC4',
        metallicAccent: '#E1E5EC',
        image: '/vehicles/dzire-silver.jpg',
      },
      {
        id: 'grey',
        name: 'Grey',
        hex: '#4E535B',
        metallicAccent: '#7C828C',
        image: '/vehicles/dzire-grey.jpg',
      },
    ],
    interiorImage: '/vehicles/interior-sedan.jpg',
    keySpecs: [
      { label: 'Engine', value: '1.2L Z-Series (Z12E) Petrol' },
      { label: 'Max Power', value: '82.9 bhp @ 5,700 rpm' },
      { label: 'Max Torque', value: '112.4 Nm @ 4,500 rpm' },
      { label: 'Seating', value: '5 Passengers' },
      { label: 'Safety Rating', value: '5-Star Bharat NCAP' },
      { label: 'Dimensions', value: '3,995 × 1,735 × 1,525 mm' },
    ],
    comfortFeatures: [
      'Rear AC vents & ergonomic rear bench support',
      'SmartPlay touchscreen with wireless Apple CarPlay & Android Auto',
      'Generous sedan luggage compartment',
      'Refined Z-Series powertrain tuned for smooth city cruising',
    ],
    safetyFeatures: [
      '5-Star Bharat NCAP crash safety rating',
      '6 Airbags standard across all variants',
      'Electronic Stability Program (ESP) & Hill-Hold Assist',
      'ABS with EBD, ISOFIX mounts & rear parking sensors',
    ],
  },
  {
    id: 'exter',
    slug: 'hyundai-exter',
    name: 'Hyundai Exter',
    manufacturer: 'Hyundai',
    category: '4-Seater Collection',
    bodyStyle: 'Micro SUV',
    seatingCapacity: '5 Seats',
    transmission: '5-Speed Manual / 5-Speed Smart Auto AMT',
    fuelType: 'Petrol / Bi-Fuel CNG',
    engineSummary: '1.2L Kappa Petrol (1,197 cc) · 82 PS · 113.8 Nm',
    tagline: 'Upright urban SUV stance with six standard airbags.',
    description:
      'The Hyundai Exter brings an upright, confident SUV stance to tight urban streets. Its tall roofline creates an airy cabin with easy ingress, while the proven 1.2-litre Kappa engine delivers smooth, predictable response. Backed by six standard airbags and balanced suspension tuning, the Exter is equally comfortable on daily commutes and weekend excursions.',
    colors: [
      {
        id: 'white',
        name: 'White',
        hex: '#F2F4F7',
        metallicAccent: '#FFFFFF',
        image: '/vehicles/exter-white.jpg',
      },
    ],
    interiorImage: '/vehicles/interior-hatchback.jpg',
    keySpecs: [
      { label: 'Engine', value: '1.2L Kappa Petrol' },
      { label: 'Max Power', value: '82 PS' },
      { label: 'Max Torque', value: '113.8 Nm' },
      { label: 'Seating', value: '5 Passengers' },
      { label: 'Transmission', value: '5-Speed MT / Smart Auto AMT' },
      { label: 'Dimensions', value: '3,830 × 1,723 × 1,643 mm' },
    ],
    comfortFeatures: [
      'Tall-boy cabin geometry for effortless ingress & egress',
      'Digital instrument cluster & 8-inch touchscreen',
      'Rear AC vents & generous headroom',
      '391-litre boot space for weekend luggage',
    ],
    safetyFeatures: [
      '6 Airbags standard across all variants',
      'ABS with EBD & rear parking sensors',
      'Electronic Stability Control (ESC) & Hill-Start Assist (select trims)',
      '3-point seatbelts with reminders for all seats',
    ],
  },
  {
    id: 'wagonr',
    slug: 'maruti-suzuki-wagonr',
    name: 'Maruti Suzuki WagonR',
    manufacturer: 'Maruti Suzuki',
    category: '4-Seater Collection',
    bodyStyle: 'Tall-Boy Hatchback',
    seatingCapacity: '5 Seats',
    transmission: '5-Speed Manual / 5-Speed AGS (AMT)',
    fuelType: 'Petrol / S-CNG',
    engineSummary: '1.0L K10C / 1.2L K12N DualJet Petrol',
    tagline: 'Iconic tall-boy practicality with unmatched urban visibility.',
    description:
      'Built around an intelligent tall-boy architecture, the Maruti Suzuki WagonR maximizes interior headroom, outward visibility, and luggage versatility within a compact footprint. Easy to park and effortless to drive in dense city traffic, it delivers dependable efficiency and comfortable seating for five—making it a practical favourite for everyday urban mobility.',
    colors: [
      {
        id: 'white',
        name: 'White',
        hex: '#F2F4F7',
        metallicAccent: '#FFFFFF',
        image: '/vehicles/wagonr-white.jpg',
      },
      {
        id: 'maroon',
        name: 'Maroon',
        hex: '#6E1E2A',
        metallicAccent: '#9A2E3E',
        image: '/vehicles/wagonr-maroon.jpg',
      },
    ],
    interiorImage: '/vehicles/interior-hatchback.jpg',
    keySpecs: [
      { label: 'Engine Options', value: '1.0L K10C / 1.2L K12N Petrol' },
      { label: 'Seating', value: '5 Passengers' },
      { label: 'Transmission', value: '5-Speed MT / 5-Speed AGS' },
      { label: 'Wheelbase', value: '2,435 mm' },
      { label: 'Dimensions', value: '3,655 × 1,620 × 1,675 mm' },
      { label: 'Boot Space', value: '341 Litres' },
    ],
    comfortFeatures: [
      'High-roof cabin with effortless step-in seating',
      'Expansive glasshouse for commanding city visibility',
      '341-litre deep boot with 60:40 split rear seats',
      'Responsive air conditioning & ergonomic controls',
    ],
    safetyFeatures: [
      'Dual front airbags & ABS with EBD',
      'Hill-Hold Assist (on AGS automatic variants)',
      'Rear parking sensors & central locking',
      'Seatbelt reminders & speed alert system',
    ],
  },

  // =========================================================================
  // AUTOMATIC COLLECTION
  // =========================================================================
  {
    id: 'nexon',
    slug: 'tata-nexon',
    name: 'Tata Nexon',
    manufacturer: 'Tata Motors',
    category: 'Automatic Collection',
    bodyStyle: 'Compact SUV',
    seatingCapacity: '5 Seats',
    transmission: '6-Speed AMT / 7-Speed DCA Automatic',
    fuelType: 'Turbo Petrol / Turbo Diesel',
    engineSummary: '1.2L Turbo Petrol (118 bhp) / 1.5L Diesel (113 bhp)',
    tagline: '5-star rated automatic confidence with sculpted SUV presence.',
    description:
      'The Tata Nexon pairs futuristic LED signature styling with a 5-star Global NCAP & Bharat NCAP safety pedigree. Available in smooth automatic configurations, its punchy turbocharged powertrains and 208 mm ground clearance absorb broken tarmac effortlessly. Inside, a contemporary digital cockpit and supportive seating make every city commute or highway run serene.',
    colors: [
      {
        id: 'red',
        name: 'Red',
        hex: '#A81C24',
        metallicAccent: '#D92B35',
        image: '/vehicles/nexon-red.jpg',
      },
    ],
    interiorImage: '/vehicles/interior-suv.jpg',
    keySpecs: [
      { label: 'Engine Options', value: '1.2L Turbo Petrol / 1.5L Diesel' },
      { label: 'Max Power', value: '118 bhp (Petrol) / 113 bhp (Diesel)' },
      { label: 'Max Torque', value: '170 Nm (Petrol) / 260 Nm (Diesel)' },
      { label: 'Seating', value: '5 Passengers' },
      { label: 'Transmission', value: '6-Speed AMT / 7-Speed DCA' },
      { label: 'Safety Rating', value: '5-Star GNCAP & Bharat NCAP' },
    ],
    comfortFeatures: [
      'Multi-drive modes (Eco, City, Sport) for tailored response',
      'Touchscreen infotainment with digital driver display',
      'Rear AC vents & generous 382-litre boot',
      '208 mm ground clearance for confident road clearance',
    ],
    safetyFeatures: [
      '5-Star Global NCAP & Bharat NCAP crash rating',
      '6 Airbags & Electronic Stability Program (ESP) standard',
      'ABS with EBD, Hill-Hold Control & ISOFIX mounts',
      'Rear parking sensors & camera',
    ],
  },
  {
    id: 'venue',
    slug: 'hyundai-venue',
    name: 'Hyundai Venue',
    manufacturer: 'Hyundai',
    category: 'Automatic Collection',
    bodyStyle: 'Sub-Compact SUV',
    seatingCapacity: '5 Seats',
    transmission: '7-Speed DCT Automatic',
    fuelType: '1.0L Turbo GDi Petrol',
    engineSummary: '1.0L Turbo GDi Petrol · 120 PS · 172 Nm',
    tagline: 'Crisp dual-clutch automatic shifts in a connected urban SUV.',
    description:
      'The Hyundai Venue combines compact SUV agility with a responsive 1.0-litre Turbo GDi engine and quick-shifting 7-speed dual-clutch transmission (DCT). Engineered for stress-free urban driving and brisk highway overtakes, its refined cabin features intuitive connectivity, rear AC vents, and six standard airbags—delivering poise in every traffic condition.',
    colors: [
      {
        id: 'blue',
        name: 'Blue',
        hex: '#22446B',
        metallicAccent: '#3D6EA6',
        image: '/vehicles/venue-blue.jpg',
      },
    ],
    interiorImage: '/vehicles/interior-suv.jpg',
    keySpecs: [
      { label: 'Engine', value: '1.0L Turbo GDi Petrol' },
      { label: 'Max Power', value: '120 PS' },
      { label: 'Max Torque', value: '172 Nm' },
      { label: 'Seating', value: '5 Passengers' },
      { label: 'Transmission', value: '7-Speed DCT Automatic' },
      { label: 'Dimensions', value: '3,995 × 1,800 × 1,665 mm' },
    ],
    comfortFeatures: [
      'Effortless 7-speed Dual Clutch Transmission (DCT)',
      'Digital instrument cluster & 8-inch touchscreen',
      'Rear AC vents & wireless phone charging (select trims)',
      'Compact 3,995 mm footprint for easy urban parking',
    ],
    safetyFeatures: [
      '6 Airbags standard across variants',
      'Electronic Stability Control (ESC) & Hill-Start Assist Control',
      'Tyre Pressure Monitoring System (TPMS)',
      'Rear parking camera with dynamic guidelines',
    ],
  },

  // =========================================================================
  // SUV COLLECTION
  // =========================================================================
  {
    id: 'thar',
    slug: 'mahindra-thar',
    name: 'Mahindra Thar',
    manufacturer: 'Mahindra',
    category: 'SUV Collection',
    bodyStyle: '3-Door Lifestyle Off-Road SUV',
    seatingCapacity: '4 Seats',
    transmission: '6-Speed Manual / 6-Speed Torque Converter AT',
    fuelType: 'Diesel / Turbo Petrol',
    engineSummary: '2.2L mHawk Diesel (150 bhp) / 2.0L mStallion Petrol (150 bhp)',
    tagline: 'Iconic 3-door silhouette engineered for adventure and road presence.',
    description:
      'An unmistakable icon of Indian motoring, the 3-door Mahindra Thar pairs classic boxy proportions with modern highway refinement and genuine off-road hardware. With high ground clearance, commanding seating visibility, and rugged body-on-frame construction, it transforms coastal drives, hill-station escapes, and weekend trails into memorable journeys.',
    colors: [
      {
        id: 'white',
        name: 'White',
        hex: '#F2F4F7',
        metallicAccent: '#FFFFFF',
        image: '/vehicles/thar-white.jpg',
      },
    ],
    interiorImage: '/vehicles/interior-thar.jpg',
    keySpecs: [
      { label: 'Engine Options', value: '2.2L / 1.5L mHawk Diesel · 2.0L Petrol' },
      { label: 'Max Power', value: '150 bhp (2.2L / 2.0L) · 117 bhp (1.5L)' },
      { label: 'Max Torque', value: '300–330 Nm' },
      { label: 'Seating', value: '4 Passengers' },
      { label: 'Transmission', value: '6-Speed MT / 6-Speed AT' },
      { label: 'Ground Clearance', value: '226 mm' },
    ],
    comfortFeatures: [
      'Weather-resistant cabin with washable floor & drain plugs',
      'Touchscreen infotainment with adventure statistics display',
      'Cruise control & height-adjustable driver seat',
      'Commanding high-perch driving position',
    ],
    safetyFeatures: [
      'Dual front airbags & built-in roll cage',
      'ESP with rollover mitigation & ABS with EBD',
      'ISOFIX child seat anchorages',
      'Brake Locking Differential & rear parking sensors',
    ],
  },
  {
    id: 'thar-roxx',
    slug: 'mahindra-thar-roxx',
    name: 'Mahindra Thar Roxx',
    manufacturer: 'Mahindra',
    category: 'SUV Collection',
    bodyStyle: '5-Door Off-Road SUV',
    seatingCapacity: '5 Seats',
    transmission: '6-Speed Manual / 6-Speed Torque Converter AT',
    fuelType: '2.2L mHawk Diesel / 2.0L mStallion Petrol',
    engineSummary: 'Up to 175–177 bhp · Up to 380 Nm Torque',
    tagline: '5-door versatility meets 5-star rated off-road authority.',
    description:
      'The Mahindra Thar Roxx expands the Thar legend into a spacious five-door SUV with 5-star Bharat NCAP safety and refined M_GLYDE chassis dynamics. Offering generous second-row legroom, a large luggage bay, six standard airbags, and potent mHawk or mStallion powertrains, it effortlessly bridges rugged trail capability with long-distance family comfort.',
    colors: [
      {
        id: 'red',
        name: 'Red',
        hex: '#9B1922',
        metallicAccent: '#D12632',
        image: '/vehicles/thar-roxx-red.jpg',
      },
    ],
    interiorImage: '/vehicles/interior-thar.jpg',
    keySpecs: [
      { label: 'Engine Options', value: '2.2L mHawk Diesel / 2.0L Turbo Petrol' },
      { label: 'Max Power', value: '150–177 bhp' },
      { label: 'Max Torque', value: '330–380 Nm' },
      { label: 'Seating', value: '5 Passengers (5-Door)' },
      { label: 'Transmission', value: '6-Speed MT / 6-Speed AT' },
      { label: 'Safety Rating', value: '5-Star Bharat NCAP' },
    ],
    comfortFeatures: [
      'Spacious 5-door cabin with dedicated rear AC vents',
      'Dual 10.25-inch HD infotainment & digital cluster (select trims)',
      '644-litre luggage space (up to roof) for expedition gear',
      'Refined frequency-dependent damping suspension',
    ],
    safetyFeatures: [
      '5-Star Bharat NCAP safety rating',
      '6 Airbags standard & all-wheel disc brakes',
      'ESP with roll-over mitigation & Tyre Pressure Monitoring',
      'Electronic parking brake with auto-hold (select trims)',
    ],
  },
  {
    id: 'harrier',
    slug: 'tata-harrier',
    name: 'Tata Harrier',
    manufacturer: 'Tata Motors',
    category: 'SUV Collection',
    bodyStyle: 'Midsize Flagship SUV',
    seatingCapacity: '5 Seats',
    transmission: '6-Speed Manual / 6-Speed Torque Converter AT',
    fuelType: '2.0L Kryotec Turbo Diesel',
    engineSummary: '2.0L Kryotec Diesel (1,956 cc) · 168 bhp · 350 Nm',
    tagline: 'OMEGARC architecture with commanding 2.0L Kryotec diesel poise.',
    description:
      'Built on the Land Rover-derived OMEGARC platform, the Tata Harrier exudes flagship presence with its connected LED light bars, muscular haunches, and 168 bhp Kryotec diesel engine. Inside, a broad, richly appointed five-seat cabin and 5-star Global NCAP & Bharat NCAP protection make it a premier choice for long-distance highway touring.',
    colors: [
      {
        id: 'black',
        name: 'Black',
        hex: '#12151B',
        metallicAccent: '#39404D',
        image: '/vehicles/harrier-black.jpg',
      },
    ],
    interiorImage: '/vehicles/interior-suv.jpg',
    keySpecs: [
      { label: 'Engine', value: '2.0L Kryotec Turbo Diesel' },
      { label: 'Max Power', value: '168 bhp @ 3,750 rpm' },
      { label: 'Max Torque', value: '350 Nm @ 1,750–2,500 rpm' },
      { label: 'Seating', value: '5 Passengers' },
      { label: 'Transmission', value: '6-Speed MT / 6-Speed AT' },
      { label: 'Safety Rating', value: '5-Star GNCAP & Bharat NCAP' },
    ],
    comfortFeatures: [
      'Expansive five-seat cabin with dual-zone climate control',
      'Multi-terrain response modes (Normal, Rough, Wet)',
      'Large digital infotainment & driver instrumentation',
      '445-litre boot with wide loading aperture',
    ],
    safetyFeatures: [
      '5-Star Global NCAP & Bharat NCAP crash rating',
      '6 Airbags standard (up to 7 airbags on top trims)',
      'Electronic Stability Program (ESP) with Hill Hold & Traction Control',
      'All-wheel disc brakes & ISOFIX child seat anchors',
    ],
  },
  {
    id: 'scorpio-n',
    slug: 'mahindra-scorpio-n',
    name: 'Mahindra Scorpio N',
    manufacturer: 'Mahindra',
    category: 'SUV Collection',
    bodyStyle: 'Full-Size Body-on-Frame SUV',
    seatingCapacity: '6 / 7 Seats',
    transmission: '6-Speed Manual / 6-Speed Torque Converter AT',
    fuelType: '2.2L mHawk Diesel / 2.0L mStallion Petrol',
    engineSummary: 'Up to 200 bhp (Petrol) / 175 bhp (Diesel) · Up to 400 Nm',
    tagline: 'Dominant full-size SUV authority with 5-star GNCAP protection.',
    description:
      'Engineered to command every road it meets, the Mahindra Scorpio N pairs a tall, imposing silhouette with a third-generation body-on-frame chassis and potent mHawk diesel or mStallion petrol power. Offering commanding visibility, composed penta-link rear suspension, and a 5-star Global NCAP adult safety rating, it excels on grand highway expeditions and rugged routes alike.',
    colors: [
      {
        id: 'black',
        name: 'Black',
        hex: '#101319',
        metallicAccent: '#323845',
        image: '/vehicles/scorpio-n-black.jpg',
      },
    ],
    interiorImage: '/vehicles/interior-suv.jpg',
    keySpecs: [
      { label: 'Engine Options', value: '2.2L mHawk Diesel / 2.0L Petrol' },
      { label: 'Max Power', value: 'Up to 175 bhp (D) / 200 bhp (P)' },
      { label: 'Max Torque', value: 'Up to 400 Nm' },
      { label: 'Seating', value: '6 / 7 Passengers' },
      { label: 'Transmission', value: '6-Speed MT / 6-Speed AT' },
      { label: 'Safety Rating', value: '5-Star Global NCAP' },
    ],
    comfortFeatures: [
      'Commanding tall-stance seating with panoramic road view',
      'Frequency-selective damping & Watt’s linkage rear suspension',
      'Dual-zone climate control & rear AC vents',
      'AdrenoX infotainment with Apple CarPlay & Android Auto',
    ],
    safetyFeatures: [
      '5-Star Global NCAP Adult Occupant safety rating',
      'Up to 6 Airbags & Electronic Stability Control (ESC)',
      'Hill Hold Control, Hill Descent Control & Traction Control',
      'Driver Drowsiness Detection & ISOFIX anchorages',
    ],
  },
];

export function getVehicleBySlug(slug: string): Vehicle | undefined {
  return VEHICLES.find((v) => v.slug === slug);
}

export function getVehiclesByCategory(category: CollectionCategory): Vehicle[] {
  return VEHICLES.filter((v) => v.category === category);
}
