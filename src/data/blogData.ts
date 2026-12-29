export type BlogCategory =
  | "BUYER GUIDES"
  | "AUCTION & GRADES"
  | "JDM LEGENDS"
  | "SUV & 4X4"
  | "HYBRID & KEI"
  | "SHIPPING & PORTS";

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  category: BlogCategory;
  brand: string;
  brandSlug: string;
  model: string;
  stockId?: string;
  date: string;
  readTime: string;
  author: string;
  image: string;
  excerpt: string;
  highlights: string[];
  content: string[];
}

export const BLOG_CATEGORIES: ("ALL" | BlogCategory)[] = [
  "ALL",
  "BUYER GUIDES",
  "AUCTION & GRADES",
  "JDM LEGENDS",
  "SUV & 4X4",
  "HYBRID & KEI",
  "SHIPPING & PORTS"
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    slug: "toyota-land-cruiser-prado-import-guide",
    title: "Toyota Land Cruiser Prado from Japan: TX-L vs TZ-G Buyer Guide",
    category: "SUV & 4X4",
    brand: "Toyota",
    brandSlug: "toyota",
    model: "LAND CRUISER PRADO",
    date: "DEC 2026",
    readTime: "6 MIN READ",
    author: "Kenji Takahashi • Yokohama Desk",
    image: "https://img.sbtjapan.com/img/carphoto/AZ3895/normal/f.jpg?v=20261227&imwidth=640",
    excerpt:
      "Comparing the 2.7L 2TR-FE petrol and 2.8L 1GD-FTV diesel Prado trims, KDSS suspension, and why Grade 4.5+ Japan units hold unmatched resale value.",
    highlights: [
      "2TR-FE 2.7L petrol offers ultra-low maintenance across South Asia & Africa",
      "1GD-FTV 2.8L turbo-diesel delivers 500 Nm torque with 6-speed Super ECT",
      "Always verify Modellista aero clearance and underbody rust photos before booking"
    ],
    content: [
      "Among full-frame Japanese SUVs shipped out of Yokohama and Nagoya, the Toyota Land Cruiser Prado remains our highest-demand export chassis. Buyers looking at Japanese stock quickly face a decision between the naturally aspirated 2.7-liter TX-L and the torque-rich 2.8-liter TZ-G diesel.",
      "TX-L variants pairing the 2TR-FE inline-four with tan semi-aniline leather, heated and ventilated front seats, and sunroof remain favorites in Pakistan and East Africa due to forgiving fuel tolerance and straightforward servicing.",
      "Step up to the 2.8L TZ-G and you gain Toyota's Kinetic Dynamic Suspension System (KDSS), adaptive variable damping, rear height air suspension, and multi-terrain select cameras—ideal for buyers crossing highway and rugged terrain.",
      "At Nexora Motors, every Prado undergoes paint-depth micrometer checks along the tailgate and frame rails plus JEVIC odometer certification before loading onto Ro-Ro vessels at Daikoku Pier."
    ]
  },
  {
    id: 2,
    slug: "toyota-alphard-executive-lounge-spec-guide",
    title: "Inside the Toyota Alphard Executive Lounge: Sourcing Clean JDM Vans",
    category: "BUYER GUIDES",
    brand: "Toyota",
    brandSlug: "toyota",
    model: "ALPHARD",
    stockId: "toyota-az7767",
    date: "DEC 2026",
    readTime: "5 MIN READ",
    author: "Faisal Qureshi • Karachi Desk",
    image: "https://img.sbtjapan.com/img/carphoto/AZ7767/normal/f.jpg?v=20261226&imwidth=640",
    excerpt:
      "What separates S C-Package from Executive Lounge Alphard stock units—ottoman captain chairs, JBL audio, and auction sheet interior grades explained.",
    highlights: [
      "Captain ottomans with fold-out writing tables and heated/cooled memory cushions",
      "Available in 2.5L 2AR-FE (low duty) and 3.5L V6 / 2.5L E-Four Hybrid",
      "Check auction sheet notes for twin moonroof motor operation and JBL amplifier health"
    ],
    content: [
      "The Japanese domestic Toyota Alphard has redefined luxury chauffeur transport across Karachi, Dubai, Nairobi, and Colombo. With more than 4,100 Alphard units cycling through Japanese auctions and dealer yards, knowing trim codes saves thousands of dollars.",
      "The SC Package delivers 90% of the flagship presence—power ottomans, dual sliding doors, LED cornering headlamps, and 18-inch machined alloys—without the steeper customs assessment bracket of the Executive Lounge.",
      "When reviewing a Grade 4.5 or Grade 5 Alphard sheet with our Yokohama inspectors, pay close attention to Interior Grade A vs B: leather bolster creasing on the second-row right captain chair reveals whether the unit served private family use or corporate chauffeur fleets.",
      "All ready-stock Alphard units featured in Nexora's Toyota bay include multi-angle cabin photography and verified export certificates ready for immediate Proforma invoicing."
    ]
  },
  {
    id: 3,
    slug: "toyota-prius-zvw50-zvw60-hybrid-battery-check",
    title: "Importing a Toyota Prius from Japan: How We Verify Hybrid Battery Health",
    category: "HYBRID & KEI",
    brand: "Toyota",
    brandSlug: "toyota",
    model: "PRIUS",
    date: "DEC 2026",
    readTime: "5 MIN READ",
    author: "Haruto Sato • Inspection Lead",
    image: "https://img.sbtjapan.com/img/carphoto/AY6612/normal/f.jpg?v=20261227&imwidth=640",
    excerpt:
      "From ZVW50 lithium-ion packs to the sharp ZVW60 2.0L PHEV—how Yokohama diagnostic checks protect buyers against degraded HV cells.",
    highlights: [
      "OBD-II cell block voltage balance test performed prior to vessel dispatch",
      "Hybrid inverter cooling pump and ABS actuator acoustic inspection included",
      "ZVW50 & ZVW51 facelift models deliver over 24 km/l real-world urban economy"
    ],
    content: [
      "Toyota's Prius invented mainstream hybrid durability, yet smart importers never buy a hybrid from Japan solely on exterior paint gloss. The high-voltage traction battery, inverter pump, and brake booster accumulator deserve dedicated technical verification.",
      "Fourth-generation ZVW50 and ZVW51 Prius models transitioned key trims from nickel-metal hydride (NiMH) to lighter lithium-ion packs, reducing weight while improving regenerative capture in stop-and-go city traffic.",
      "Before shipping any Prius from Kobe or Yokohama, Nexora engineers pull cell-block delta readings under load, check the HV battery cooling fan filter beneath the rear bench for pet hair or dust buildup, and verify zero pending P0A80 codes.",
      "With strict JEVIC mileage validation on every unit, buyers avoid tampered cluster risks and receive turnkey fuel efficiency straight off the port."
    ]
  },
  {
    id: 4,
    slug: "toyota-aqua-vs-honda-fit-hybrid-comparison",
    title: "Toyota Aqua vs Honda Fit Hybrid: Best 1500cc JDM Hatch for City Duty",
    category: "HYBRID & KEI",
    brand: "Toyota",
    brandSlug: "toyota",
    model: "AQUA",
    stockId: "toyota-az7801",
    date: "DEC 2026",
    readTime: "6 MIN READ",
    author: "Faisal Qureshi • Karachi Desk",
    image: "https://img.sbtjapan.com/img/carphoto/AZ7801/normal/f.jpg?v=20261226&imwidth=640",
    excerpt:
      "Side-by-side comparison of NHP10/MXPK11 Toyota Aqua e-CVT smoothness against Honda Fit e:HEV cabin space, parts availability, and landed CIF costs.",
    highlights: [
      "Aqua 1NZ-FXE / M15A powertrain pairs planetary e-CVT with minimal wear parts",
      "Fit e:HEV offers Magic Seat flat-folding practicality and brisk electric torque",
      "Both qualify under favorable 1.5L import duty brackets across major ports"
    ],
    content: [
      "For daily urban commuters and ride-fleet operators, the 1.5-liter Japanese hybrid hatchback category comes down to two powerhouse rivals: the Toyota Aqua and Honda Fit Hybrid.",
      "Toyota's Aqua uses the battle-tested planetary power-split e-CVT, eliminating conventional clutches or shift forks. Meanwhile, newer MXPK11 Aqua generations add bipolar NiMH battery tech for punchier low-speed EV response.",
      "Honda counters with tall packaging, wider rear knee room, and the refined dual-motor e:HEV i-MMD setup in GR3/GR4 Fit models, feeling unusually planted at highway speeds.",
      "Whichever you prefer, Nexora's ready stock in Japan carries thousands of Aqua and Fit trims across Grades 4, 4.5, and 5A with direct Karachi, Colombo, and Dar es Salaam Ro-Ro schedules."
    ]
  },
  {
    id: 5,
    slug: "toyota-crown-rs-advance-crossover-evolution",
    title: "Toyota Crown RS Advance & Crossover: Executive Sedan to Flagship GT",
    category: "BUYER GUIDES",
    brand: "Toyota",
    brandSlug: "toyota",
    model: "CROWN",
    stockId: "toyota-az7645",
    date: "DEC 2026",
    readTime: "5 MIN READ",
    author: "Kenji Takahashi • Yokohama Desk",
    image: "https://img.sbtjapan.com/img/carphoto/AZ7645/normal/f.jpg?v=20261226&imwidth=640",
    excerpt:
      "Why the S220 Crown RS Advance 2.5L Hybrid remains Japan's sharpest executive saloon while the 16th-gen Crown Crossover redefines flagship comfort.",
    highlights: [
      "ARS220 (2.0L Turbo) vs AZSH20 (2.5L Dynamic Force Hybrid) tax & fuel comparison",
      "Sequential turn LED headlamps, triple-eye optics, and 18-inch RS noise-reducing wheels",
      "Sought-after Pearl White (062/090) and Precious Black finishes stocked weekly"
    ],
    content: [
      "Few nameplates carry the domestic prestige of the Toyota Crown. Built primarily for Japanese executives until its 16th generation, the S220 Crown RS Advance represents the pinnacle of rear-wheel-drive JDM sedan engineering.",
      "Its rigid TNGA-L platform shares architectural DNA with the Lexus LS, giving the AZSH20 2.5L Hybrid uncannily quiet cabin isolation combined with 18+ km/l highway efficiency.",
      "Buyers wanting crisp eight-speed shifts sometimes hunt the rare ARS220 2.0-liter turbo-petrol, though the hybrid dominates import corridors where fuel economy and displacement duties matter most.",
      "Nexora's Tokyo Bay team inspects every Crown's adaptive radar cruise calibration, seat memory modules, and triple-beam headlight seals prior to shipping."
    ]
  },
  {
    id: 6,
    slug: "toyota-hilux-revo-rocco-commercial-export",
    title: "Toyota Hilux Revo & GR Sport: Why Thailand & Japan Stock Leads 4x4 Exports",
    category: "SUV & 4X4",
    brand: "Toyota",
    brandSlug: "toyota",
    model: "HILUX REVO",
    date: "NOV 2026",
    readTime: "5 MIN READ",
    author: "Tariq Mahmood • Logistics & 4x4",
    image: "https://img.sbtjapan.com/img/carphoto/AZ1100/normal/f.jpg?v=20261227&imwidth=640",
    excerpt:
      "Double Cab 2.4L vs 2.8L Revo Rocco specs, frame rust inspections, and how global buyers source ready-to-sail Hilux units through Nexora.",
    highlights: [
      "2GD-FTV 2.4L and 1GD-FTV 2.8L diesel blocks rated for 400,000+ km service life",
      "GUN125 Japanese-spec Revo Z GR Sport includes paddle shifters and stiffened frame mounts",
      "Bed liner removal & chassis rail salt inspection performed on every export pickup"
    ],
    content: [
      "Whether outfitted as an overland touring rig or heavy mining support truck, the Toyota Hilux Revo sits at the top of global double-cab demand. Buyers regularly cross-shop Japanese-domestic GUN125 pickups alongside clean export units.",
      "Japanese domestic GUN125 Hilux Revo Z and GR Sport editions benefit from strict shaken (roadworthiness) maintenance laws, mild paved commutes, and immaculate cabins rarely seen on commercial workhorses.",
      "Key inspection points include rear leaf-spring shackles, front differential breathers, and bed corners beneath plastic liners where moisture can hide on northern Hokkaido vehicles.",
      "Our yards prioritize low-salt Kanto and Kansai pickups, guaranteeing spotless ladder frames backed by detailed underbody photography."
    ]
  },
  {
    id: 7,
    slug: "toyota-hiace-kdh200-gdh206-fleet-buying-guide",
    title: "Toyota Hiace Van Buying Guide: KDH200 1KD vs GDH206 1GD Engines",
    category: "BUYER GUIDES",
    brand: "Toyota",
    brandSlug: "toyota",
    model: "HIACE VAN",
    date: "NOV 2026",
    readTime: "6 MIN READ",
    author: "Tariq Mahmood • Logistics & 4x4",
    image: "https://img.sbtjapan.com/img/carphoto/AZ5881/normal/f.jpg?v=20261227&imwidth=640",
    excerpt:
      "How commercial fleet owners compare the rugged 3.0L 1KD-FTV Super GL against newer 2.8L AdBlue-equipped GDH201/GDH206 vans.",
    highlights: [
      "KDH200 / KDH206 3.0L turbo-diesels prized for mechanical simplicity in remote regions",
      "Newer GDH 2.8L vans add Toyota Safety Sense, 6-speed auto, and quieter cruising",
      "High-roof Grand Cabin and DX 5-door cargo layouts ship worldwide via Ro-Ro"
    ],
    content: [
      "From tourism shuttles in Kenya and Pakistan to intercity parcel fleets in the Caribbean, the Toyota Hiace Van is the undisputed backbone of commercial mobility.",
      "Importers operating in regions without ultra-low-sulfur diesel often specifically target late-model KDH201 and KDH206 Hiaces powered by the 3.0L 1KD-FTV engine without AdBlue/DPF complications.",
      "Conversely, operators entering emissions-regulated city centers prefer the refined GDH201 and GDH206 with the 2.8L 1GD-FTV and six-speed automatic gearbox, lowering highway RPMs and cabin drone.",
      "Nexora verifies injector compensation feedback values, sliding door rollers, and rear AC condenser output across every Hiace staged in Yokohama and Osaka."
    ]
  },
  {
    id: 8,
    slug: "toyota-harrier-xu60-xu80-luxury-crossover",
    title: "Toyota Harrier (XU60 & XU80): JDM Comfort Rivaling European Crossovers",
    category: "SUV & 4X4",
    brand: "Toyota",
    brandSlug: "toyota",
    model: "HARRIER",
    date: "NOV 2026",
    readTime: "5 MIN READ",
    author: "Kenji Takahashi • Yokohama Desk",
    image: "https://img.sbtjapan.com/img/carphoto/AY2399/normal/f.jpg?v=20261227&imwidth=640",
    excerpt:
      "Electrochromic panoramic glass, JBL sound, and 2.5L E-Four Hybrid dynamics make the Toyota Harrier Z Leather Package an understated luxury standout.",
    highlights: [
      "MXUA80 2.0L Dynamic Force petrol vs AXUH80 2.5L Hybrid trims compared",
      "Dimming panoramic glass roof switches between frosted privacy and clear sky in seconds",
      "Shared platform reliability with RAV4 combined with Lexus-grade cabin trim"
    ],
    content: [
      "Often described as Japan's best-kept luxury crossover secret, the Toyota Harrier blends sleek fastback proportions with bulletproof Toyota hybrid and petrol mechanicals.",
      "In XU80 Z Leather Package guise, buyers get a digital rearview mirror with integrated front/rear dashcam, 12.3-inch widescreen navigation, ventilated nappa-style seats, and an optional electrochromic panoramic roof.",
      "Unlike European crossovers with complex air struts and dual-clutch wet packs, the Harrier pairs MacPherson struts and multi-link rear arms with Toyota's proven e-CVT or Direct Shift-CVT.",
      "Browse over 3,000 Harrier and Harrier Hybrid listings via our Toyota catalog with transparent FOB pricing."
    ]
  },
  {
    id: 9,
    slug: "honda-civic-fl1-fe-rs-turbo-import-review",
    title: "Honda Civic FL1 & FK7 Hatchback: 1.5L VTEC Turbo Export Buyer Review",
    category: "JDM LEGENDS",
    brand: "Honda",
    brandSlug: "honda",
    model: "CIVIC",
    stockId: "honda-av5172",
    date: "DEC 2026",
    readTime: "5 MIN READ",
    author: "Amina Malik • Editorial",
    image: "https://img.sbtjapan.com/img/carphoto/AV5172/normal/f.jpg?v=20261226&imwidth=640",
    excerpt:
      "Why 11th-gen FL1 EX and LX Honda Civic hatchbacks imported directly from Japan outperform locally assembled sedans in build quality and chassis stiffness.",
    highlights: [
      "1.5L L15C VTEC Turbo produces 182 PS with Honda Sensing active safety standard",
      "Rare 6-speed manual JDM trims attract enthusiasts alongside smooth paddle-shift CVTs",
      "Bose 12-speaker audio, wireless Apple CarPlay, and suede-accented sport seats on EX"
    ],
    content: [
      "When comparing domestic Japanese-built Honda Civics against regional CKD assemblies, the difference in panel tolerances, acoustic glass thickness, and standard Honda Sensing calibration is immediately noticeable.",
      "The 11th-generation FL1 Civic Hatchback—built in Yorii, Japan—delivers clean fastback styling, a responsive L15C 1.5L turbo engine, and remarkably sharp steering feedback.",
      "Buyers hunting engaging commuter machines also find genuine 6-speed manual FL1 and earlier FK7 units at Japanese auctions at compelling FOB discounts relative to Type R prices.",
      "Our Honda catalog indexes over 1,250 Civic units complete with chassis code verification (`FL1`, `FK7`, `FC1`, `FD2`) and multi-photo inspection galleries."
    ]
  },
  {
    id: 10,
    slug: "honda-vezel-ehev-rs-hrv-import-guide",
    title: "Honda Vezel e:HEV (RV5/RU3): Checking Dual-Clutch & Hybrid Specs",
    category: "HYBRID & KEI",
    brand: "Honda",
    brandSlug: "honda",
    model: "VEZEL",
    stockId: "honda-az7909",
    date: "DEC 2026",
    readTime: "5 MIN READ",
    author: "Haruto Sato • Inspection Lead",
    image: "https://img.sbtjapan.com/img/carphoto/AZ7909/normal/f.jpg?v=20261226&imwidth=640",
    excerpt:
      "RU3 i-DCD 7-speed DCT maintenance vs newer RV5 e:HEV direct-drive smoothness—what every Vezel buyer must know before bidding.",
    highlights: [
      "RU3 (2014–2020) uses 7-speed dry/wet i-DCD clutch needing clean actuator fluid",
      "RV5 (2021+) switches to Honda's clutchless two-motor e:HEV for seamless refinement",
      "Z and PLaY trims feature two-tone roofs, hands-free power tailgates, and heated steering"
    ],
    content: [
      "No compact crossover rivals the Honda Vezel's popularity in urban export markets. However, generational mechanical differences between RU3 and RV5 models matter enormously for long-term ownership.",
      "On RU3 RU4 Vezels, Nexora technicians always inspect the i-DCD dual-clutch actuator fluid reservoir and test slow-speed creep behavior in Kobe or Yokohama yards to catch early clutch judder.",
      "With the RV5 generation launched in 2021, Honda eliminated the multi-gear DCT in favor of its twin-motor e:HEV powertrain—delivering near-silent electric acceleration up to highway speeds.",
      "Both generations qualify under 1500cc hybrid brackets, making Vezel one of Nexora's top three fast-moving Honda lines."
    ]
  },
  {
    id: 11,
    slug: "honda-n-box-custom-kei-car-export-phenomenon",
    title: "Why the Honda N-Box Custom Is Japan's Best-Selling 660cc Family Car",
    category: "HYBRID & KEI",
    brand: "Honda",
    brandSlug: "honda",
    model: "N-BOX",
    stockId: "honda-ay8143",
    date: "NOV 2026",
    readTime: "4 MIN READ",
    author: "Amina Malik • Editorial",
    image: "https://img.sbtjapan.com/img/carphoto/AY8143/normal/f.jpg?v=20261226&imwidth=640",
    excerpt:
      "Dual power sliding doors, full Honda Sensing radar cruise, and flat-floor packaging that beats sedans twice its size on interior legroom.",
    highlights: [
      "660cc S07B Earth Dreams Turbo & NA engines built for effortless 22+ km/l economy",
      "Tall roofline allows upright child seating and easy elderly entry through sliding doors",
      "JF3 / JF4 and new JF5 Custom L Turbo trims loaded with LED sequential headlights"
    ],
    content: [
      "Every year, Japanese buyers purchase more Honda N-Box units than almost any other nameplate in the country. Once you step inside a JF3 or JF5 N-Box Custom, the reason becomes obvious within seconds.",
      "By pushing the 660cc powertrain forward and mounting the fuel tank centrally under the front seats, Honda created rear legroom rivalling a mid-size executive saloon, paired with dual electric sliding doors.",
      "Custom L Turbo EX editions include paddle shifters, adaptive cruise control, lane-keep assist, and sharp smoked-chrome grilles that give a commanding road stance despite featherweight Kei dimensions.",
      "With hundreds of ready-stock N-Box units indexed in Nexora's Honda database, budget-conscious families get modern safety for under $6,500 FOB."
    ]
  },
  {
    id: 12,
    slug: "honda-s2000-ap1-ap2-collector-export-checklist",
    title: "Collecting a JDM Honda S2000 (AP1/AP2): What Auction Sheets Reveal",
    category: "JDM LEGENDS",
    brand: "Honda",
    brandSlug: "honda",
    model: "S2000",
    stockId: "honda-dcj6932",
    date: "NOV 2026",
    readTime: "6 MIN READ",
    author: "Kenji Takahashi • Yokohama Desk",
    image: "https://img.sbtjapan.com/dealercarphoto/DCJ6932/f.jpg?v=20261226&imwidth=640",
    excerpt:
      "Checking matching VIN tags across all 10 panels, 9,000 RPM F20C compression vs AP2 F22C torque, and soft-top frame condition in Japan.",
    highlights: [
      "AP1 F20C 2.0L revs to 9,000 RPM while AP2 F22C adds mid-range drivability",
      "Factory Type V (VGS variable steering) and Type S aero packs hold collector premiums",
      "All-10 VIN panel sticker checks and soft-top drain inspection handled by Nexora"
    ],
    content: [
      "Naturally aspirated 9,000-RPM sports cars are gone forever—turning clean Japanese-domestic Honda S2000 roadsters into blue-chip collector investments worldwide.",
      "Whether hunting a high-revving early AP1 or the revised AP2 with carbon synchros and reinforced rear subframes, originality is everything. Modified roll hoops, rolled fenders, or mismatched soft-top vinyl tears dramatically impact collector value.",
      "Our Tokyo Atelier inspection team checks all original factory VIN stickers across fenders, bumpers, and trunk lid, alongside cylinder leakdown and rear differential bush play.",
      "Qualified 25-year-old AP1 models from 1999–2001 also enjoy classic import eligibility across the United States and Commonwealth markets."
    ]
  },
  {
    id: 13,
    slug: "nissan-gtr-r35-nismo-black-edition-guide",
    title: "Nissan GT-R R35 Sourcing Guide: CBA vs DBA vs MY17+ Facelift Models",
    category: "JDM LEGENDS",
    brand: "Nissan",
    brandSlug: "nissan",
    model: "GT-R",
    stockId: "nissan-dce9875",
    date: "DEC 2026",
    readTime: "7 MIN READ",
    author: "Kenji Takahashi • Yokohama Desk",
    image: "https://img.sbtjapan.com/dealercarphoto/DCE9875/f.jpg?v=20261227&imwidth=640",
    excerpt:
      "Understanding GR6 dual-clutch transmission updates, bellhousing rattle checks, and why unadulterated JDM Track & Black Editions appreciate.",
    highlights: [
      "2012+ DBA models solved early LC1 transmission stress and boosted VR38DETT output",
      "Original Nismo, Track Edition, and Black Edition Recaro trims lead global values",
      "TCM launch counter readout & carbon-ceramic rotor wear checks prior to booking"
    ],
    content: [
      "Few supercars command the cult respect of the Nissan R35 GT-R. Yet buying a hand-built twin-turbo VR38DETT flagship from Japan requires sharp mechanical homework before wiring deposit funds.",
      "While early 2007–2010 CBA models offer enticing entry pricing, seasoned buyers target 2012+ DBA or 2017+ facelift cars featuring revised GR6 gearbox software, stiffer chassis bonding, and titanium exhaust hardware.",
      "Crucially, Nexora engineers pull TCM transmission logs to confirm launch-control count, verify carbon-ceramic brake rotor weight/surface condition on Nismo trims, and inspect undercarriage tunnels for track gravel scars.",
      "Clean, dealer-stamped R35 GT-R stock ships out of Yokohama inside enclosed containers or secured Ro-Ro priority bays."
    ]
  },
  {
    id: 14,
    slug: "nissan-skyline-400r-350gt-hybrid-sedan",
    title: "Nissan Skyline (V36 & V37 400R): Japan's Underrated Twin-Turbo Sports Sedan",
    category: "JDM LEGENDS",
    brand: "Nissan",
    brandSlug: "nissan",
    model: "SKYLINE",
    stockId: "nissan-dbq8958",
    date: "NOV 2026",
    readTime: "5 MIN READ",
    author: "Amina Malik • Editorial",
    image: "https://img.sbtjapan.com/dealercarphoto/DBQ8958/f.jpg?v=20261227&imwidth=640",
    excerpt:
      "From VQ35HR/VQ37VHR naturally aspirated classics to the 405 PS VR30DDTT twin-turbo 400R—exploring Skyline value across Japan stock.",
    highlights: [
      "400R pairs VR30DDTT 3.0L twin-turbo V6 with Akebono 4-piston brakes & adaptive dampers",
      "HV37 350GT Hybrid delivers 364 combined horsepower with effortless VQ35+EV torque",
      "Over 30,000 Nissan listings searchable instantly inside Nexora's Nissan catalog"
    ],
    content: [
      "While GT-R headlines capture posters, the domestic V36 and V37 Nissan Skyline sedans quietly offer some of the finest horsepower-per-dollar bargains leaving Japan today.",
      "At the top sits the Skyline 400R, sharing its VR30DDTT 3.0-liter twin-turbocharged V6 directly with the newest Fairlady Z while delivering four-door executive usability and classic round Skyline tail lamps.",
      "For markets prioritizing displacement and fuel efficiency, the HV37 350GT Hybrid pairs Nissan's direct-response single-motor two-clutch hybrid system with sporty rear-wheel-drive chassis balance.",
      "Inspect dozens of live V37, V36, and classic R34/R33 Skyline stock units right inside Nexora's Nissan showroom."
    ]
  },
  {
    id: 15,
    slug: "nissan-xtrail-t32-t33-epower-4force",
    title: "Nissan X-Trail T32 Hybrid vs New T33 e-POWER e-4ORCE AWD Review",
    category: "SUV & 4X4",
    brand: "Nissan",
    brandSlug: "nissan",
    model: "X-TRAIL",
    stockId: "nissan-az5566",
    date: "NOV 2026",
    readTime: "5 MIN READ",
    author: "Tariq Mahmood • Logistics & 4x4",
    image: "https://img.sbtjapan.com/img/carphoto/AZ5566/normal/f.jpg?v=20261226&imwidth=640",
    excerpt:
      "Comparing 7-seater T32 practicality against the new variable-compression turbo e-POWER generator setup inside T33 X-Trail X e-4ORCE trims.",
    highlights: [
      "T32 20X / Mode Premier available in both 5-seat and rare 7-seat 4WD configurations",
      "T33 uses dual electric motors for instant EV torque with petrol generator range",
      "ProPILOT highway assist and Bose audio featured on high-grade Japanese specs"
    ],
    content: [
      "Nissan's X-Trail remains a staple family SUV thanks to wide cargo doors, wipe-clean waterproof seat upholstery on X-tremer trims, and all-weather 4WD confidence.",
      "Budget importers gravitate toward late T32 2.0L petrol and NT32 4WD Hybrid models, balancing rugged ground clearance with proven parts availability.",
      "Buyers upgrading to 2022+ T33 models experience Nissan's remarkable e-4ORCE twin-motor AWD setup, where electric motors drive every wheel while the 1.5L VC-Turbo acts purely as a silent generator.",
      "Explore over 1,400 X-Trail stock entries in our verified Nissan database."
    ]
  },
  {
    id: 16,
    slug: "nissan-note-epower-aura-nismo-guide",
    title: "How Nissan Note e-POWER & Aura Nismo Deliver EV Torque Without Charging",
    category: "HYBRID & KEI",
    brand: "Nissan",
    brandSlug: "nissan",
    model: "NOTE",
    stockId: "nissan-az7572",
    date: "OCT 2026",
    readTime: "5 MIN READ",
    author: "Haruto Sato • Inspection Lead",
    image: "https://img.sbtjapan.com/img/carphoto/AZ7572/normal/f.jpg?v=20261226&imwidth=640",
    excerpt:
      "Why the 1.2L HR12DE range-extender e-POWER system solves weak EV grid infrastructure while providing instant one-pedal acceleration.",
    highlights: [
      "Wheels are driven 100% by the electric motor—no gearbox, belt, or clutch wear",
      "1.2L petrol engine charges the compact battery smoothly at optimal RPM",
      "Note Aura & Aura Nismo add wider stance, Recaro seat option, and Bose headrest speakers"
    ],
    content: [
      "In countries where public EV fast-charging remains sparse, Nissan's e-POWER architecture bridges the gap brilliantly: 100% electric wheel propulsion powered only by regular petrol refuels.",
      "Unlike traditional parallel hybrids, the Note e-POWER's 1.2L three-cylinder engine never mechanically turns the axles. That means instant off-the-line torque, regenerative e-Pedal one-foot driving, and over 23 km/l urban efficiency.",
      "For buyers seeking an upscale cabin, the HE13 Note Aura Nismo upgrades trim quality with Alcantara steering wheels, Bose Personal Plus headrest speakers, and stiffer Nismo suspension.",
      "Nexora stocks hundreds of HE12 and E13 Note e-POWER hatchbacks with full battery state-of-health reports."
    ]
  },
  {
    id: 17,
    slug: "suzuki-jimny-jb64-jb74-sierra-import-guide",
    title: "Suzuki Jimny JB64 (660cc) vs JB74 Sierra (1.5L): Which Spec Ships Better?",
    category: "SUV & 4X4",
    brand: "Suzuki",
    brandSlug: "suzuki",
    model: "JIMNY",
    date: "DEC 2026",
    readTime: "5 MIN READ",
    author: "Tariq Mahmood • Logistics & 4x4",
    image: "https://img.sbtjapan.com/img/carphoto/AZ7680/normal/f.jpg?v=20261227&imwidth=640",
    excerpt:
      "Ladder frame, solid axles, and low-range 4WD transfer cases compared between the Kei-tax JB64 Turbo and wide-arch 1.5L K15B Sierra.",
    highlights: [
      "JB64 uses a 658cc R06A turbo for ultra-low 660cc customs brackets in markets like Pakistan",
      "JB74 Sierra runs a naturally aspirated 1.5L K15B four-cylinder with flared overfenders",
      "XC trim brings LED washer headlamps, cruise control, and dual-sensor brake support"
    ],
    content: [
      "Few modern off-roaders spark instant smiles like the fourth-generation Suzuki Jimny. Sharing a rugged ladder chassis and three-link rigid axles with classic overland trucks, it refuses to compromise trail geometry.",
      "Choosing between JB64 and JB74 hinges largely on destination import duties: in countries taxing engines heavily above 1,000cc, the 660cc turbo JB64 unlocks steep customs savings while keeping identical 4L low-range gearing.",
      "Where displacement taxes are modest, the JB74 Jimny Sierra's wide track and effortless 1.5L K15B motor handle highway overtakes and larger all-terrain tires with ease.",
      "Inspect both Grade 5A and 4.5A XC automatic and 5-speed manual Jimnys across Nexora's Suzuki inventory."
    ]
  },
  {
    id: 18,
    slug: "mercedes-g-class-w463-japan-rhd-lhd-sourcing",
    title: "Sourcing a Mercedes-Benz G-Class (G350d / G63 AMG) from Japanese Yards",
    category: "SUV & 4X4",
    brand: "Mercedes",
    brandSlug: "mercedes",
    model: "G CLASS",
    stockId: "mercedes-dat4476",
    date: "DEC 2026",
    readTime: "6 MIN READ",
    author: "Kenji Takahashi • Yokohama Desk",
    image: "https://img.sbtjapan.com/dealercarphoto/DAT4476/f.jpg?v=20261226&imwidth=640",
    excerpt:
      "Why Tokyo collector dealers maintain the cleanest LHD and RHD W463 / W463A G-Wagens on earth—and what to check on transfer cases.",
    highlights: [
      "Japanese Shaken rules ensure spotless dealer maintenance on G350d BlueTEC and G63 units",
      "Both RHD (UK/PK/MY/AU compliant) and clean low-mileage LHD stock available in Japan",
      "Three locking differential actuators and window regulator tracks verified prior to export"
    ],
    content: [
      "Japanese luxury buyers treat European flagship SUVs like tailored watches—garaged indoors, serviced strictly at Yanase or Mercedes-Benz Tokyo dealers, and rarely driven in off-road mud.",
      "That makes Japan one of the world's finest hunting grounds for W463 and W463A G-Class SUVs, spanning economical OM642/OM656 diesel G350d/G400d models to thunderous biturbo V8 G63 AMGs.",
      "Before approving any G-Class reservation, Nexora inspects the front/center/rear differential lock engagement sequence, check-straps, and frame welds.",
      "Over 400 verified G-Class and Mercedes SUV listings sit ready in our live Mercedes catalog."
    ]
  },
  {
    id: 19,
    slug: "bmw-320d-g20-f30-rhd-japan-spec-guide",
    title: "Japanese-Spec BMW 320d M Sport (G20 / F30): Hidden Value for RHD Importers",
    category: "BUYER GUIDES",
    brand: "BMW",
    brandSlug: "bmw",
    model: "320d M SPORT RHD-JP",
    date: "NOV 2026",
    readTime: "5 MIN READ",
    author: "Amina Malik • Editorial",
    image: "https://img.sbtjapan.com/img/carphoto/AZ5137/normal/f.jpg?v=20261227&imwidth=640",
    excerpt:
      "B47 diesel torque, M Sport Alcantara/Vernasca cockpits, and strict Japanese maintenance histories make RHD Japan BMWs unbeatable value.",
    highlights: [
      "B47 2.0L TwinPower diesel eliminates early N47 timing-chain weaknesses while exceeding 20 km/l",
      "G20 brings iDrive 7.0 live cockpit, M aerodynamic bumpers, and ZF 8-speed shifts",
      "Low-mileage 20,000–45,000 km examples trade at substantial savings vs UK/AU used stock"
    ],
    content: [
      "Right-hand-drive buyers often overlook Japanese domestic BMWs—yet Japan receives top-spec RHD M Sport builds laden with options that buyers elsewhere pay hefty factory premiums to unlock.",
      "The G20 320d M Sport pairs BMW's refined B47 twin-scroll diesel with the legendary ZF 8HP automatic transmission, achieving nearly 21 km/l on highways while cruising effortlessly at 400 Nm of torque.",
      "Because Japanese highway speeds and inspections prevent harsh wear, five-year-old Tokyo BMWs regularly surface at Auction Grade 4.5 with spotless interior leather and original dealer service records.",
      "Explore 24 BMW model families inside Nexora's European RHD showroom."
    ]
  },
  {
    id: 20,
    slug: "land-rover-defender-110-range-rover-export",
    title: "Land Rover Defender 110 & Range Rover Autobiography Direct from Japan",
    category: "SUV & 4X4",
    brand: "Land Rover",
    brandSlug: "land-rover",
    model: "DEFENDER 110 X-DYNAMIC",
    date: "DEC 2026",
    readTime: "5 MIN READ",
    author: "Kenji Takahashi • Yokohama Desk",
    image: "https://img.sbtjapan.com/dealercarphoto/DCD3238/f.jpg?v=20261227&imwidth=640",
    excerpt:
      "Checking Ingenium D300 vs P300 specs, electronic air suspension calibration, and Meridian sound on Japanese RHD Land Rover exports.",
    highlights: [
      "L663 Defender 110 X-Dynamic SE / HSE models stocked in P300, D250, and D300 specs",
      "ClearSight ground-view cameras and air suspension height cycles tested at port",
      "Zero road-salt winter rust compared against equivalent UK-market SUVs"
    ],
    content: [
      "British flagship SUVs sold new in Tokyo and Osaka frequently spend their first three to five years strictly on immaculate city avenues—avoiding the heavy winter road salt that plagues UK-sourced Land Rovers.",
      "For collectors and executive families alike, our Land Rover showcase covers the L663 Defender 90 and 110 X-Dynamic alongside Range Rover Vogue, Sport SVR, Velar, and Discovery Sport.",
      "Prior to Ro-Ro booking, our port specialists cycle every Terrain Response air-suspension height preset, check Meridian amplifier output, and inspect underbody aluminum shields.",
      "Custom containerization with desiccant protection is available on request for Defender and Autobiography bookings."
    ]
  },
  {
    id: 21,
    slug: "porsche-911-carrera-cayenne-japan-auction-guide",
    title: "Buying a Porsche 911 Carrera or Cayenne in Japan: DME Over-Rev & PDK Checks",
    category: "JDM LEGENDS",
    brand: "Porsche",
    brandSlug: "porsche",
    model: "911 CARRERA",
    date: "DEC 2026",
    readTime: "6 MIN READ",
    author: "Kenji Takahashi • Yokohama Desk",
    image: "https://img.sbtjapan.com/dealercarphoto/DBV6863/f.jpg?v=20261227&imwidth=640",
    excerpt:
      "Why Japanese Porsche enthusiasts obsess over Sport Chrono maintenance—and how Nexora audits PDK mechatronics and bore-scoring risks.",
    highlights: [
      "DME over-rev range report requested on manual GT3 / Carrera models pre-purchase",
      "Chrono Package, PASM damping, and Porsche Ceramic Composite Brake (PCCB) checks",
      "12 Porsche model families—911, 718 Boxster/Cayman, Macan, Cayenne, Taycan—indexed"
    ],
    content: [
      "Japan boasts one of the highest concentrations of meticulously preserved Porsche sports cars outside Stuttgart—ranging from air-cooled icons to 992 Carrera S, GT3, Macan, and Taycan EVs.",
      "What makes Tokyo-delivered Porsches special is transparent Porsche Center maintenance: oil changes, PDK clutch calibrations, and brake flushes are documented with factory stamps.",
      "For serious buyers, Nexora's Atelier team coordinates pre-export diagnostic sweeps covering DME over-rev ranges (1–6), PDK temperature history, and cooling pipe checks on Cayenne V8s.",
      "Browse all 12 Porsche model lines directly inside Nexora's Performance Bay."
    ]
  },
  {
    id: 22,
    slug: "hyundai-palisade-porter-korean-export-growth",
    title: "Hyundai Palisade & Grand Starex from Incheon: Korea Direct Export Guide",
    category: "SUV & 4X4",
    brand: "Hyundai",
    brandSlug: "hyundai",
    model: "PALISADE",
    stockId: "hyundai-dad5479",
    date: "DEC 2026",
    readTime: "5 MIN READ",
    author: "Min-ho Park • Incheon Partner Desk",
    image: "https://img.sbtjapan.com/dealercarphoto/DAD5479/f.jpg?v=20261226&imwidth=640",
    excerpt:
      "How Nexora's 30,798-unit Korea catalog sources Incheon-staged Palisade Calligraphy 2.2D, Sonata, Avante, and Porter II trucks cleanly.",
    highlights: [
      "Palisade Calligraphy 2.2L CRDi delivers 3-row luxury at half the cost of full-size rivals",
      "Direct sailings out of Incheon and Busan alongside Japan Yokohama shipments",
      "Hyundai Encar / auction history reports checked for flood or structural claims"
    ],
    content: [
      "While Japanese yards anchor Nexora Motors, South Korea has surged into a global export powerhouse for three-row SUVs, executive sedans, and rugged light-duty pickups.",
      "Our integrated Hyundai catalog indexes 30,798 ready units across Incheon and Busan—led by the ultra-popular Palisade Calligraphy 2.2L diesel, Santa Fe, Tucson, Grandeur, Avante, and over 3,500 Porter II commercial trucks.",
      "Every Korean unit carries full diagnostic verification against insurance claim registries so importers receive clean original frames and verified odometer kilometers.",
      "Combine Korean and Japanese dealer stock requests inside one unified Nexora Buyer Account."
    ]
  },
  {
    id: 23,
    slug: "isuzu-dmax-elf-diesel-commercial-reliability",
    title: "Isuzu D-Max & Elf Trucks: Built for Million-Kilometer Commercial Fleets",
    category: "BUYER GUIDES",
    brand: "Isuzu",
    brandSlug: "isuzu",
    model: "D-MAX",
    date: "NOV 2026",
    readTime: "5 MIN READ",
    author: "Tariq Mahmood • Logistics & 4x4",
    image: "https://img.sbtjapan.com/dealercarphoto/DCS7965/f.jpg?v=1793976232&imwidth=640",
    excerpt:
      "Why 4JJ1/4JJ3 3.0L and RZ4E 1.9L D-Max pickups plus 4HK1 Elf cab-overs rule cargo and agricultural logistics globally.",
    highlights: [
      "Timing gear-driven 4JJ1/4JJ3 3.0L diesel eliminates rubber belt failure risk",
      "1,756 verified Isuzu listings covering D-Max, MU-X, Elf, Forward, and Giga",
      "PTO dump beds, freezer boxes, and crane-bed configurations inspected at dock"
    ],
    content: [
      "When downtime costs money, fleet managers default to Isuzu's commercial engineering. Both the D-Max pickup and NPR/NMR Elf cab-over truck utilize rugged gear-and-chain timing systems designed for heavy payloads.",
      "Our 1,756-unit Isuzu inventory spans everything from fresh 2022+ Hi-Lander D-Max pickups to specialized 3-ton refrigerated Elf trucks, tipper dumps, and long-haul Giga tractor heads.",
      "Before departure, mechanics test PTO hydraulic rams, freezer compressor pull-down temperatures, and chassis crossmembers—giving commercial buyers complete operational confidence on arrival.",
      "Request bulk fleet freight quotes directly from our Isuzu showroom."
    ]
  },
  {
    id: 24,
    slug: "jaguar-ftype-fpase-xjl-rhd-collector-value",
    title: "Jaguar F-Type & F-Pace from Japan: Undervalued British Grand Tourers",
    category: "JDM LEGENDS",
    brand: "Jaguar",
    brandSlug: "jaguar",
    model: "F TYPE",
    date: "NOV 2026",
    readTime: "5 MIN READ",
    author: "Amina Malik • Editorial",
    image: "https://img.sbtjapan.com/dealercarphoto/DCW4665/f.jpg?v=1794603784&imwidth=640",
    excerpt:
      "Exploring 585 verified Japanese Jaguar units—supercharged V6/V8 F-Types, Ingenium F-Pace SUVs, and sleek XJs preserved in Tokyo.",
    highlights: [
      "Grade 5A 2021 F-Type P300 & P380 coupes carry sub-15,000 km odometers",
      "Aluminum monocoque bodies resist corrosion when maintained in dry Kanto storage",
      "All 585 Jaguar units feature multi-angle dealer photography in Nexora Stock Bay"
    ],
    content: [
      "Few performance cars turn heads like a white Jaguar F-Type—and in Japanese dealer inventories, low-mileage Grade 4.5 and 5A examples frequently price thousands below domestic European equivalents.",
      "Nexora's 585-unit Jaguar database lets collectors browse verified RHD F-Type coupes, practical F-Pace and E-Pace crossovers, flagship XJ saloons, and classic XJS coupes.",
      "Special attention goes into verifying coolant crossover pipes on supercharged AJ126 V6 and AJ133 V8 blocks plus active exhaust valve motors during pre-export checks.",
      "Click straight into any Jaguar listing to view multi-angle photography and instant CIF pricing to Karachi or Jebel Ali."
    ]
  },
  {
    id: 25,
    slug: "daihatsu-taft-vs-suzuki-hustler-kei-crossover",
    title: "Daihatsu Taft vs Move Canvas: Top 660cc Kei Crossovers Under $8,500",
    category: "HYBRID & KEI",
    brand: "Daihatsu",
    brandSlug: "daihatsu",
    model: "TAFT",
    stockId: "daihatsu-au0701",
    date: "DEC 2026",
    readTime: "4 MIN READ",
    author: "Haruto Sato • Inspection Lead",
    image: "https://img.sbtjapan.com/img/carphoto/AU0701/normal/f.jpg?v=20261226&imwidth=640",
    excerpt:
      "Why the Sky Feel Top glass-roof Daihatsu Taft G Turbo and D-CVT Move Canvas dominate new 660cc import demand.",
    highlights: [
      "Standard fixed panoramic 'Sky Feel Top' glass roof across every LA900S Taft",
      "190mm ground clearance and electric parking brake with Auto Hold in city traffic",
      "7,100 real Daihatsu units live across Taft, Move, Tanto, Rocky, and Hijet"
    ],
    content: [
      "Daihatsu may build compact Kei machines, yet the LA900S Taft feels dramatically more rugged than ordinary micro-hatchbacks. Every grade ships standard with a dramatic Sky Feel Top glass roof and high-set crossover stance.",
      "Pair the G Turbo KF-VET engine with Daihatsu's split-gear D-CVT gearbox and you gain snappy city acceleration, radar adaptive cruise, and LED headlights inside a whisper-small 660cc duty bracket.",
      "With 7,100 verified Daihatsu cars live on Nexora—from commercial Hijet Cargo/Jumbo trucks to stylish Move Canvas two-tone editions—dealers can fill entire containers cleanly.",
      "Explore every trim with instant mileage and FOB comparisons."
    ]
  },
  {
    id: 26,
    slug: "how-to-read-japanese-auction-sheet-grades",
    title: "How to Read a Japanese Car Auction Sheet: Grades 5A, 4.5, 4 & Damage Codes",
    category: "AUCTION & GRADES",
    brand: "Toyota",
    brandSlug: "toyota",
    model: "86",
    stockId: "toyota-ax9987",
    date: "DEC 2026",
    readTime: "7 MIN READ",
    author: "Haruto Sato • Inspection Lead",
    image: "https://img.sbtjapan.com/img/carphoto/AX9987/normal/f.jpg?v=20261226&imwidth=640",
    excerpt:
      "Decode USS, TAA, and HAA auction sheets line by line—A1 scratches, U1 dents, XX panel replacements, R-grade vs RA, and inspector notes.",
    highlights: [
      "Grades 5/4.5/4 rate overall condition while A–E grades rate interior and exterior cleanly",
      "Codes: A1 = minor scratch, U1 = tiny dent, W2 = noticeable wave/repaint, XX = replaced panel",
      "Grade R indicates repaired/modified vehicle—Nexora translates every Japanese inspector note"
    ],
    content: [
      "The Japanese car auction sheet is the single most transparent vehicle condition report in global automotive trade. Still, misreading one Japanese kanji note—such as corrosion (`錆`), core support repair, or hail marks—can turn a bargain into a headache.",
      "Grade 5 and Grade S represent near-new or ultra-low-mileage showroom gems. Grade 4.5 covers clean late-model units with minimal A1 micro-scratches, while Grade 4 denotes healthy everyday driver condition.",
      "Crucially, never confuse Grade R with an instant write-off—some minor bolt-on fender replacements trigger RA—while others hide apron straightening. Every Nexora client receives a full English translation of the inspector's handwritten column before confirming a bid.",
      "Combine translated sheets with JEVIC odometer certificates for zero-surprise buying."
    ]
  },
  {
    id: 27,
    slug: "jevic-odometer-radiation-inspection-explained",
    title: "JEVIC Odometer & Radiation Clearance: Why Authentic Certificates Matter",
    category: "AUCTION & GRADES",
    brand: "Toyota",
    brandSlug: "toyota",
    model: "CAMRY",
    stockId: "toyota-ax9240",
    date: "NOV 2026",
    readTime: "5 MIN READ",
    author: "Haruto Sato • Inspection Lead",
    image: "https://img.sbtjapan.com/img/carphoto/AX9240/normal/f.jpg?v=20261226&imwidth=640",
    excerpt:
      "How Japan Shaken records cross-verify against cluster mileage to stop rollback fraud—plus compulsory pre-export biosecurity and radiation sweeps.",
    highlights: [
      "JEVIC cross-checks Japan Ministry of Land (MLIT) Shaken history against odometer readouts",
      "Compulsory radiation screening protects destination port clearance delays",
      "Anti-rollback guarantee backed by traceable QR-coded certificates for every unit"
    ],
    content: [
      "Before a Japanese vehicle enters international shipping lanes to Pakistan, East Africa, New Zealand, or the Caribbean, reputable exporters pass independent pre-shipment verification through bodies such as JEVIC.",
      "Instead of trusting a dashboard LCD at face value, inspectors verify historic Shaken bi-annual test readings recorded directly on the official Japanese Export Certificate (Yushutsu Massho).",
      "In addition, radiation contamination sweeps and biosecurity vacuuming ensure port customs officers clear the vehicle swiftly upon arrival without quarantine fines.",
      "Every Nexora buyer tracks their vehicle's live JEVIC certificate status directly inside their Nexora Member Portal."
    ]
  },
  {
    id: 28,
    slug: "mitsubishi-pajero-delica-d5-4wd-adventure",
    title: "Mitsubishi Pajero & Delica D:5: Japan's Go-Anywhere 4WD Diesel Heroes",
    category: "SUV & 4X4",
    brand: "Mitsubishi",
    brandSlug: "mitsubishi",
    model: "PAJERO",
    stockId: "mitsubishi-az3920",
    date: "NOV 2026",
    readTime: "5 MIN READ",
    author: "Tariq Mahmood • Logistics & 4x4",
    image: "https://img.sbtjapan.com/img/carphoto/AZ3920/normal/f.jpg?v=20261226&imwidth=640",
    excerpt:
      "Super Select 4WD-II hardware, V98W 3.2L DI-D Pajero Exceed longevity, and why the CV1W Delica D:5 stays unrivaled as an overland MPV.",
    highlights: [
      "Super Select 4WD-II allows full-time 4H tarmac driving plus locked center & low range",
      "Delica D:5 Urban Gear / Jasper blends 8-passenger van space with SUV ground clearance",
      "7,640 real Mitsubishi units stocked across Pajero, Delica, Outlander, and Triton"
    ],
    content: [
      "Built on decades of Dakar Rally engineering, Mitsubishi's V98W Pajero 3.2L DI-D Exceed and CV1W Delica D:5 occupy a legendary niche in 4x4 export trade.",
      "Unlike part-time 4WD crossovers, Mitsubishi's Super Select 4WD-II lets drivers switch smoothly between 2H economy, all-wheel 4H highway grip, 4HLc gravel lock, and 4LLc crawl reduction.",
      "Meanwhile, families wanting MPV comfort without sacrificing snow-or-trail ground clearance flock to the CV1W Delica D:5 2.2L clean diesel, now packing an 8-speed automatic and bold dynamic-shield styling.",
      "Inspect 7,640 Mitsubishi listings with real yard photos inside Nexora's Mitsubishi bay."
    ]
  },
  {
    id: 29,
    slug: "yokohama-daikoku-roro-vs-container-shipping",
    title: "Ro-Ro vs 40ft Container Shipping from Yokohama: Freight, Transit & Customs Guide",
    category: "SHIPPING & PORTS",
    brand: "Citroen",
    brandSlug: "citroen",
    model: "BERLINGO",
    stockId: "citroen-dag2443",
    date: "DEC 2026",
    readTime: "6 MIN READ",
    author: "Tariq Mahmood • Logistics & 4x4",
    image: "https://img.sbtjapan.com/dealercarphoto/DAG2443/f.jpg?v=20261215&imwidth=640",
    excerpt:
      "When to book drive-on Ro-Ro car carriers vs 3-car shared 40ft containers—port lead times, marine insurance, and Bill of Lading tips.",
    highlights: [
      "Ro-Ro freight minimizes handling cost and clears destination terminals in 18–26 days",
      "40ft HC containers shield collector exotics and carry non-running or spare-parts loads",
      "Original Export Certificate & Bill of Lading couriered via DHL Express after sailing"
    ],
    content: [
      "Once your stock unit clears inspection in Yokohama, Kobe, or Osaka, choosing the right marine freight method directly impacts landed cost and delivery speed.",
      "For single passenger sedans, crossovers, and pickups heading to Port Qasim, Jebel Ali, Mombasa, or Southampton, Roll-on/Roll-off (Ro-Ro) vessels remain the fastest, most cost-effective route—vehicles drive straight onto weather-sealed lower decks.",
      "Dealers shipping 3–4 compact cars together—or collectors exporting low-slung exotic supercars—often opt for 40-foot high-cube containers engineered with custom wooden ramps and ratchet strapping.",
      "Nexora's logistics desk handles Japanese customs clearance, marine insurance certificates, and DHL courier tracking end-to-end."
    ]
  },
  {
    id: 30,
    slug: "exotic-rhd-ferrari-collector-sourcing-japan",
    title: "Exotic & Collector Cars in Japan: Sourcing Ferrari Roma & Atelier Icons Safely",
    category: "JDM LEGENDS",
    brand: "Ferrari",
    brandSlug: "ferrari",
    model: "ROMA",
    date: "DEC 2026",
    readTime: "6 MIN READ",
    author: "Kenji Takahashi • Yokohama Desk",
    image: "https://img.sbtjapan.com/dealercarphoto/DBT4872/f.jpg?v=20261227&imwidth=640",
    excerpt:
      "Inside Japan's booming luxury collector market—verification protocols for Ferrari, Lamborghini, Bentley, and Maserati exports with enclosed loading.",
    highlights: [
      "Tokyo Cornes & official dealer histories documented in original leather service portfolios",
      "180-point micrometer paint verification and Ferrari factory battery tender checks",
      "Dedicated Atelier concierge sourcing across 36 global and JDM marques"
    ],
    content: [
      "Japan has quietly grown into Asia's premier secondary market for collector supercars. Ultra-low annual mileage—often just 1,500 to 3,000 kilometers per year—plus fanatical indoor storage mean five-year-old exotics look factory fresh.",
      "Through Nexora Atelier Editions, qualified buyers gain vetted access to Japanese-delivered Ferrari Roma, 488 GTB, and F8 Tributo coupes alongside Lamborghini Urus, Bentley Continental GT, and Maserati MC20 stock.",
      "Every exotic booking includes live Yokohama walkaround video, multi-panel paint micron sheets, and dedicated enclosed container lashing straight to your arrival port.",
      "Visit Nexora Atelier Editions or book a private sourcing consultation with our Tokyo desk today."
    ]
  }
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
