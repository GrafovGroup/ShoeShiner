export type Machine = {
  slug: string;
  name: string;
  colours: string;
  format: string;
  intro: string;
  image: string;
  ideal: string[];
  installation?: {width: number; height: number; alt: string; caption: string};
  specs: {
    dimensions: string;
    dimensionNote?: string;
    motorWatts: number;
    motorNote?: string;
    brushes: string;
    sourceUrl: string;
  };
};

export const operatingManual = "https://www.heute-shoeshine.de/fileadmin/user_upload/SPM_Bedienungsanleitung_DE_EN_FR_ES_IT_PL_8.5.2026_screen.pdf";
const modelSource = "https://www.heute-shoeshine.de/en/shoe-shine-machine/";

export const machines: Machine[] = [
  {
    slug: "ellipse-plus",
    name: "Ellipse Plus",
    colours: "2 listed finishes",
    format: "Premium freestanding",
    intro: "A tall architectural machine with a compact curved footprint for visible lobby placement.",
    image: "/legacy-assets/ellipse-plus-675da6e91f.png",
    installation: {
      width: 1440, height: 810,
      alt: "Brushed-steel Ellipse Plus beside a mirror in a tiled alcove",
      caption: "Ellipse Plus installed at Bayview Village.",
    },
    ideal: ["Office and hotel lobbies", "Design-led reception areas", "High-visibility amenity zones"],
    specs: {
      dimensions: "Ø 44 × 127 cm",
      motorWatts: 60,
      brushes: "1 pre-cleaning + 1 polishing (both Ø 22 cm), with polish dispenser",
      sourceUrl: modelSource + "ellipse",
    },
  },
  {
    slug: "quadro-plus",
    name: "Quadro Plus",
    colours: "1 listed finish",
    format: "Premium freestanding",
    intro: "A clean rectangular form suited to contemporary commercial interiors and daily guest use.",
    image: "/legacy-assets/quadro-plus-7708627d8f.png",
    ideal: ["Corporate towers", "Executive floors", "Member facilities"],
    specs: {
      dimensions: "38 × 34 × 127 cm",
      motorWatts: 150,
      motorNote: "The manual gives 60 W for the Quadro family.",
      brushes: "1 pre-cleaning + 1 polishing (both Ø 22 cm), with polish dispenser",
      sourceUrl: "https://www.heute.pl/maszyny-do-czyszczenia-obuwia/design/quadro/",
    },
  },
  {
    slug: "elegance-couleur-plus",
    name: "Elégance Couleur Plus",
    colours: "5 listed finishes",
    format: "Enclosed freestanding",
    intro: "A premium enclosed design that makes the machine an intentional part of the interior.",
    image: "/legacy-assets/elegance-couleur-plu-4e237c89a2.png",
    installation: {
      width: 1440, height: 1920,
      alt: "Graphite Elégance Couleur Plus with a horizontal handle and brushes below its front panel",
      caption: "Elégance Couleur Plus at the Granite Club.",
    },
    ideal: ["Hotels", "Clubs", "Signature office buildings"],
    specs: {
      dimensions: "50 × 30 × 86 cm",
      motorWatts: 140,
      brushes: "1 pre-cleaning + 2 polishing (all Ø 13 cm)",
      sourceUrl: modelSource + "elegance-couleur",
    },
  },
  {
    slug: "elegance-nature-plus",
    name: "Elégance Nature Plus",
    colours: "5 listed finishes",
    format: "Enclosed freestanding",
    intro: "A refined enclosed machine for facilities that want a warmer material expression.",
    image: "/legacy-assets/elegance-nature-plus-17cc9f65ef.png",
    ideal: ["Private clubs", "Hospitality", "Executive environments"],
    specs: {
      dimensions: "50 × 30 × 86 cm",
      motorWatts: 140,
      brushes: "1 pre-cleaning + 2 polishing (all Ø 13 cm)",
      sourceUrl: modelSource + "elegance-nature",
    },
  },
  {
    slug: "polifix-3",
    name: "Polifix 3",
    colours: "7 listed finishes",
    format: "Freestanding",
    intro: "A shallow freestanding cabinet with three brushes and a lockable compartment for storing shoe polish.",
    image: "/legacy-assets/polifix-3-51a199806a.png",
    ideal: ["Busy office lobbies", "Public facilities", "Conference venues"],
    specs: {
      dimensions: "56 × 31 × 85 cm",
      motorWatts: 60,
      brushes: "1 pre-cleaning + 2 polishing (all Ø 22 cm)",
      sourceUrl: modelSource + "polifix-3",
    },
  },
  {
    slug: "polifix-4",
    name: "Polifix 4",
    colours: "6 listed finishes",
    format: "Freestanding",
    intro: "A substantial upright model for prominent placement and repeat commercial use.",
    image: "/legacy-assets/polifix-4-50ec272276.png",
    ideal: ["Large properties", "Hotels", "High-traffic reception areas"],
    specs: {
      dimensions: "77 × 39 × 93 cm",
      motorWatts: 180,
      brushes: "1 pre-cleaning (Ø 19 cm) + 3 polishing (Ø 22 cm)",
      sourceUrl: "https://www.heute-shoeshine.de/schuhputzmaschine/polifix-4",
    },
  },
  {
    slug: "polifix-2",
    name: "Polifix 2",
    colours: "5 listed finishes",
    format: "Compact freestanding",
    intro: "A practical stainless-steel format with a tall handle and compact floor footprint.",
    image: "/legacy-assets/polifix-2-255bee4930.png",
    installation: {
      width: 1440, height: 1080,
      alt: "Chrome Polifix 2 with three brushes and an upright handle against a white marble wall",
      caption: "Polifix 2 in a lobby at 333 Bay Street.",
    },
    ideal: ["Office buildings", "Concierge areas", "Space-conscious lobbies"],
    specs: {
      dimensions: "56 × 31 × 94 cm",
      motorWatts: 60,
      brushes: "1 pre-cleaning + 2 polishing (all Ø 22 cm)",
      sourceUrl: modelSource + "polifix-2",
    },
  },
  {
    slug: "polifix-2-plus",
    name: "Polifix 2 Plus",
    colours: "4 listed finishes",
    format: "Compact freestanding",
    intro: "A refined Polifix configuration for commercial interiors requiring a clean, durable footprint.",
    image: "/legacy-assets/polifix-2-plus-2bcef897d9.png",
    ideal: ["Tenant amenity areas", "Hotels", "Professional services offices"],
    specs: {
      dimensions: "56 × 32 × 102 cm",
      motorWatts: 60,
      dimensionNote: "The manual gives a width of 59 cm.",
      brushes: "1 pre-cleaning + 2 polishing (all Ø 22 cm)",
      sourceUrl: modelSource + "polifix-2",
    },
  },
  {
    slug: "cosmo-plus",
    name: "Cosmo Plus",
    colours: "7 listed finishes",
    format: "Freestanding with handle",
    intro: "A compact shoe polisher with a 95 cm-high support handle and a push-button starter in the grip.",
    image: "/legacy-assets/cosmo-plus-70f296737f.png",
    ideal: ["Smaller lobbies", "Executive suites", "Back-of-house staff areas"],
    specs: {
      dimensions: "60 × 38 × 95 cm",
      motorWatts: 140,
      dimensionNote: "The manual gives a depth of 42 cm.",
      brushes: "1 pre-cleaning + 2 polishing (all Ø 13 cm)",
      sourceUrl: modelSource + "cosmo",
    },
  },
  {
    slug: "elegance-couleur",
    name: "Elégance Couleur",
    colours: "5 listed finishes",
    format: "Compact floor unit",
    intro: "A low freestanding shoe polisher with a curved metal cover and three brushes, available in painted or brushed-steel finishes.",
    image: "/legacy-assets/elegance-couleur-379a322297.png",
    installation: {
      width: 1440, height: 1080,
      alt: "Three exposed brushes and a polish dispenser on a low-profile Elégance Couleur",
      caption: "Elégance Couleur at the Granite Club.",
    },
    ideal: ["Premium hospitality", "Private clubs", "Reception areas"],
    specs: {
      dimensions: "50 × 30 × 36 cm",
      motorWatts: 140,
      brushes: "1 pre-cleaning + 2 polishing (all Ø 13 cm)",
      sourceUrl: modelSource + "elegance-couleur",
    },
  },
  {
    slug: "elegance-nature",
    name: "Elégance Nature",
    colours: "6 listed finishes",
    format: "Compact floor unit",
    intro: "A compact freestanding shoe polisher with a curved wooden cover over three brushes, sized for clubhouses and hotel interiors.",
    image: "/legacy-assets/elegance-nature-db165ff515.png",
    ideal: ["Clubhouses", "Hotels", "Boutique commercial properties"],
    specs: {
      dimensions: "50 × 30 × 36 cm",
      motorWatts: 140,
      brushes: "1 pre-cleaning + 2 polishing (all Ø 13 cm)",
      sourceUrl: modelSource + "elegance-nature",
    },
  },
  {
    slug: "ellipse",
    name: "Ellipse",
    colours: "2 listed finishes",
    format: "Premium freestanding",
    intro: "A streamlined vertical machine with a minimal oval profile for modern lobby environments.",
    image: "/legacy-assets/ellipse-5af52f2cfb.png",
    ideal: ["Modern office towers", "Hotels", "Design-conscious public spaces"],
    specs: {
      dimensions: "Ø 44 × 127 cm",
      motorWatts: 60,
      brushes: "1 pre-cleaning + 2 polishing (all Ø 22 cm)",
      sourceUrl: modelSource + "ellipse",
    },
  },
];
export const machineBySlug=new Map(machines.map(x=>[x.slug,x]));

export type Facility={slug:string;name:string;eyebrow:string;intro:string;context:string;placement:string[];image:string};
export const facilities:Facility[]=[
  {slug:"office-buildings",name:"Office buildings",eyebrow:"TENANT AMENITY",intro:"Add a useful, self-serve detail to lobbies, concourses and executive floors.",context:"For office properties, shoe care works best where commuters naturally pause: near reception, elevators, coat storage or end-of-trip amenities. Selection should reflect daily traffic, visibility and the interior finish.",placement:["Main lobby near concierge","Elevator or parking concourse","Executive and conference floors"],image:"/legacy-assets/shoeshiner-automat-2ae84856ef.jpg"},
  {slug:"hotels",name:"Hotels",eyebrow:"GUEST SERVICE",intro:"Offer convenient shoe care without adding another staffed service point.",context:"Hotels can position an automatic machine near guest elevators, meeting floors or business-centre circulation. The amenity should be easy to find, simple to understand and supported with polish refills.",placement:["Guest elevator lobby","Conference level","Business centre or club floor"],image:"/legacy-assets/shoeshiner-order-a-054ded9435.jpg"},
  {slug:"clubs",name:"Clubs",eyebrow:"MEMBER AMENITY",intro:"Support a polished arrival for dining, meetings and special events.",context:"Private, golf and social clubs can place machines close to locker rooms, coat check or the transition between parking and member spaces. Premium enclosed models can complement traditional interiors.",placement:["Locker-room entrance","Coat-check area","Member lounge circulation"],image:"/legacy-assets/shoeshiner-about-o-c82c1eabc2.jpg"},
  {slug:"airports-and-transport",name:"Airports & transport",eyebrow:"TRAVELLER CONVENIENCE",intro:"Provide quick shoe care for travellers moving between meetings and destinations.",context:"Transport environments call for intuitive placement, durable daily operation and clear signage. Locate the machine where passengers have enough dwell time without interrupting circulation.",placement:["Lounge entrance","Business-travel zone","Premium waiting area"],image:"/legacy-assets/shoeshiner-clients-55759f0501.jpg"},
  {slug:"conference-venues",name:"Conference venues",eyebrow:"EVENT READY",intro:"Give exhibitors, speakers and guests a practical last-minute presentation amenity.",context:"Conference facilities benefit from machines placed near registration, coat storage or washroom approaches. Signage matters because event guests may not know the amenity is available.",placement:["Registration concourse","Speaker-ready area","Coat check and meeting floors"],image:"/legacy-assets/shoeshiner-signs-0b7b1d9830.jpg"},
  {slug:"retail-and-entertainment",name:"Retail & entertainment",eyebrow:"VISITOR EXPERIENCE",intro:"Turn an unexpected practical service into a memorable facility detail.",context:"Shopping centres, arenas and entertainment properties can use shoe care to support guest services and premium hospitality spaces. Choose a location with power, visibility and room to step safely around the machine.",placement:["Guest-services desk","Premium lounge","Office and staff areas"],image:"/legacy-assets/shoeshiner-automat-6ee1b57c82.jpg"},
];
export const facilityBySlug=new Map(facilities.map(x=>[x.slug,x]));

export type City={slug:string;name:string;province:string;region:string;context:string;sectors:string[];nearby:string[];image:string};
export const cities:City[]=[
  {slug:"toronto",name:"Toronto",province:"Ontario",region:"the Greater Toronto Area",context:"Toronto office towers, hotels, clubs and mixed-use properties often serve commuters and business visitors throughout the year. A visible lobby machine can support wet-weather arrivals, winter salt cleanup and professional presentation without adding a staffed service desk.",sectors:["Commercial real estate","Hotels and clubs","Financial and legal offices"],nearby:["Mississauga","Markham","Vaughan"],image:"/legacy-assets/shoeshiner-automat-2eedbacdfa.jpg"},
  {slug:"vancouver",name:"Vancouver",province:"British Columbia",region:"Metro Vancouver",context:"Frequent rain and a strong hospitality market make convenient shoe care a practical fit for Vancouver offices, hotels and member facilities. Placement near covered arrivals or elevator circulation helps users notice the amenity when it is most useful.",sectors:["Hotels","Office properties","Tourism and hospitality"],nearby:["Burnaby","Richmond","Surrey"],image:"/legacy-assets/shoeshiner-automat-6ee1b57c82.jpg"},
  {slug:"montreal",name:"Montréal",province:"Quebec",region:"Greater Montréal",context:"Montréal properties balance winter conditions, design-conscious interiors and active business hospitality. Machine finish, bilingual wayfinding and a reliable refill plan should be considered together.",sectors:["Hospitality","Commercial offices","Convention venues"],nearby:["Laval","Longueuil","West Island"],image:"/legacy-assets/shoeshiner-automat-73a84999b1.jpg"},
  {slug:"calgary",name:"Calgary",province:"Alberta",region:"the Calgary Metropolitan Region",context:"Calgary’s downtown towers, hotels and clubs serve professionals moving between outdoor conditions and formal indoor settings. A compact commercial machine can become a useful transition amenity near reception or parking access.",sectors:["Energy offices","Hotels","Private clubs"],nearby:["Airdrie","Cochrane","Okotoks"],image:"/legacy-assets/shoeshiner-automat-2eedbacdfa.jpg"},
  {slug:"edmonton",name:"Edmonton",province:"Alberta",region:"the Edmonton Metropolitan Region",context:"Long winters and busy public-sector, office and event environments make durable self-serve shoe care especially relevant in Edmonton. Select for traffic, available floor area and proximity to an ordinary electrical outlet.",sectors:["Government facilities","Office towers","Event properties"],nearby:["St. Albert","Sherwood Park","Leduc"],image:"/legacy-assets/shoeshiner-automat-73a84999b1.jpg"},
  {slug:"ottawa",name:"Ottawa",province:"Ontario",region:"the National Capital Region",context:"Ottawa’s government, diplomatic, hotel and professional-service properties receive employees and visitors year-round. Shoe shine machines work well in controlled lobby or coat-check areas where presentation and convenience matter.",sectors:["Government offices","Hotels","Professional services"],nearby:["Gatineau","Kanata","Nepean"],image:"/legacy-assets/shoeshiner-automat-2ae84856ef.jpg"},
  {slug:"mississauga",name:"Mississauga",province:"Ontario",region:"Peel Region",context:"Mississauga’s corporate campuses, airport hotels and convention properties often support high daily visitor volumes. Machine selection should account for luggage traffic, lobby circulation and straightforward maintenance access.",sectors:["Corporate campuses","Airport hotels","Convention facilities"],nearby:["Toronto Pearson","Brampton","Oakville"],image:"/legacy-assets/shoeshiner-clients-963961c825.jpg"},
  {slug:"hamilton",name:"Hamilton",province:"Ontario",region:"the Hamilton metropolitan area",context:"Hamilton’s hospitals, offices, hotels and institutions can use shoe care as a practical staff and visitor amenity. Compact models are well suited to reception zones and employee entrances where floor area is limited.",sectors:["Healthcare campuses","Commercial offices","Hospitality"],nearby:["Burlington","Stoney Creek","Ancaster"],image:"/legacy-assets/shoeshiner-clients-963961c825.jpg"},
  {slug:"winnipeg",name:"Winnipeg",province:"Manitoba",region:"the Winnipeg Capital Region",context:"Winnipeg’s winter climate makes salt, snow and wet footwear a recurring concern for office and hospitality properties. A clear usage sign and regular brush and polish checks help keep the amenity ready through peak season.",sectors:["Office buildings","Hotels","Government facilities"],nearby:["Headingley","St. Andrews","East St. Paul"],image:"/legacy-assets/shoeshiner-order-a-0f537098c3.jpg"},
  {slug:"halifax",name:"Halifax",province:"Nova Scotia",region:"the Halifax Regional Municipality",context:"Halifax combines waterfront weather, business travel and a strong hotel market. A lobby shoe shine machine gives guests and staff a convenient way to refresh footwear after wet conditions.",sectors:["Hotels","Downtown offices","Conference venues"],nearby:["Dartmouth","Bedford","Burnside"],image:"/legacy-assets/shoeshiner-order-a-0f537098c3.jpg"},
  {slug:"quebec-city",name:"Québec City",province:"Quebec",region:"the Capitale-Nationale region",context:"Québec City’s government buildings, hotels and event venues operate through snow, slush and heavy visitor seasons. Enclosed or architectural models can complement prominent public and hospitality interiors.",sectors:["Government","Hotels","Tourism venues"],nearby:["Lévis","Sainte-Foy","Beauport"],image:"/legacy-assets/shoeshiner-polish-834426425d.jpg"},
  {slug:"victoria",name:"Victoria",province:"British Columbia",region:"Greater Victoria",context:"Victoria’s hotels, government properties and clubs can offer shoe care as a quiet premium touch. A compact model near elevators or coat storage suits properties where lobby space is carefully planned.",sectors:["Government offices","Hotels","Private clubs"],nearby:["Saanich","Oak Bay","Langford"],image:"/legacy-assets/shoeshiner-polish-861693aa7a.jpg"},
  {slug:"saskatoon",name:"Saskatoon",province:"Saskatchewan",region:"the Saskatoon metropolitan area",context:"Saskatoon commercial, education and hospitality facilities face significant seasonal weather. A durable machine placed near a controlled entrance can serve staff, visitors and event guests throughout the year.",sectors:["Education","Office properties","Hotels"],nearby:["Martensville","Warman","Corman Park"],image:"/legacy-assets/shoeshiner-polish-861693aa7a.jpg"},
  {slug:"regina",name:"Regina",province:"Saskatchewan",region:"the Regina metropolitan area",context:"Regina government, insurance and hospitality properties can use automatic shoe care to support professional presentation through winter and shoulder seasons. Plan power, floor clearance and refill storage together.",sectors:["Government","Insurance offices","Hospitality"],nearby:["White City","Emerald Park","Pilot Butte"],image:"/legacy-assets/shoeshiner-replace-1ba34c90cb.jpg"},
  {slug:"kitchener-waterloo",name:"Kitchener–Waterloo",province:"Ontario",region:"Waterloo Region",context:"Technology campuses, professional offices and conference hotels in Waterloo Region can use shoe care as an approachable employee and guest amenity. Compact machines fit well near reception, lockers and end-of-trip spaces.",sectors:["Technology campuses","Universities","Conference hotels"],nearby:["Cambridge","Guelph","Stratford"],image:"/legacy-assets/shoeshiner-replace-1ba34c90cb.jpg"},
  {slug:"london",name:"London",province:"Ontario",region:"Southwestern Ontario",context:"London offices, hospitals, hotels and educational facilities can offer automatic shoe care in reception and staff amenity areas. The best model depends on expected traffic, available space and finish preferences.",sectors:["Healthcare","Education","Professional offices"],nearby:["St. Thomas","Woodstock","Strathroy"],image:"/legacy-assets/shoeshiner-replace-c933a2e04f.jpg"},
  {slug:"markham",name:"Markham",province:"Ontario",region:"York Region",context:"Markham’s corporate campuses, hotels and technology offices often welcome employees and international visitors. A well-specified lobby machine supports a polished arrival while fitting a contemporary interior.",sectors:["Technology offices","Corporate campuses","Hotels"],nearby:["Richmond Hill","Vaughan","Scarborough"],image:"/legacy-assets/shoeshiner-shoe-po-3784d34dbd.jpg"},
  {slug:"vaughan",name:"Vaughan",province:"Ontario",region:"York Region",context:"Vaughan’s commercial campuses, event venues, hotels and retail destinations can use self-serve shoe care in premium guest and staff areas. Visibility and safe circulation should guide the final placement.",sectors:["Event venues","Hotels","Commercial properties"],nearby:["Toronto","Richmond Hill","King"],image:"/legacy-assets/shoeshiner-shoe-po-3784d34dbd.jpg"},
];
export const cityBySlug=new Map(cities.map(x=>[x.slug,x]));

export const guides={
  "how-to-choose-a-shoe-shine-machine":{title:"How to choose an automatic shoe shine machine",intro:"Compare traffic, footprint, appearance, brush configuration and ongoing supplies before selecting a commercial model.",image:"/legacy-assets/shoeshiner-about-o-c82c1eabc2.jpg",sections:[["Start with the location","Measure the usable footprint, confirm a standard power source and observe how people move through the space. The machine should be easy to notice without narrowing a path of travel."],["Estimate daily use","A main office lobby, hotel floor and private club do not have the same traffic pattern. Expected frequency helps narrow the appropriate form factor and refill plan."],["Match the interior","Compare stainless, dark and enclosed formats against the surrounding materials. A machine should feel intentional in a premium reception area."],["Plan ownership support","Include polish refills, brush inspection, cleaning and access to replacement parts in the operating plan. ShoeShiner states a three-year machine warranty and twenty-year parts availability."]]},
  "where-to-place-a-shoe-shine-machine":{title:"Where should a facility place a shoe shine machine?",intro:"Good placement balances visibility, power, dwell time, accessibility and safe circulation.",image:"/legacy-assets/shoeshiner-about-o-f144a4e7be.jpg",sections:[["Follow natural pauses","Lobby seating, concierge desks, elevator banks and coat storage create moments where users can stop without blocking circulation."],["Keep it visible","A clear sightline and a concise sign help people recognize the amenity. Avoid hiding the machine behind furniture or doors."],["Confirm practical requirements","Provide level flooring, nearby power and enough space to stand comfortably. Keep polish refills and cleaning materials accessible to facility staff."],["Review the experience","After installation, observe usage and adjust signage or placement if people overlook the machine or queue into a walking route."]]},
  "shoe-shine-machine-maintenance":{title:"Commercial shoe shine machine maintenance checklist",intro:"A simple inspection and refill routine helps keep brushes, polish and the surrounding area ready for daily users.",image:"/legacy-assets/shoeshiner-warrant-aa0b128f40.jpg",sections:[["Check the presentation","Wipe the enclosure and base, remove debris from the mat and confirm the machine is stable and unobstructed."],["Inspect brushes","Look for visible wear, embedded debris or imbalance. Replacement timing depends on use and operating conditions."],["Monitor polish","Check the reservoir or dispensing system before it runs dry. Use compatible cream and follow model-specific instructions."],["Record service needs","Track refill dates and any change in sound or performance. Early attention can simplify parts and maintenance support."]]},
};
export const guideBySlug=new Map(Object.entries(guides));
