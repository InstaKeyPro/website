import { PRICING, SITE } from "@/lib/constants";

/**
 * Optional, city-specific copy for /service-areas/<slug>. Cities without an
 * entry render the generic template unchanged.
 *
 * Rules for this file:
 * - Facts only. Prices, hours and the phone number come from constants.ts.
 * - Places are named as examples of where lockouts happen. Never promise
 *   access to a specific site and never describe jobs that did not happen.
 * - Owner-only fields (arrival time, job write-ups, licence details) stay
 *   unset until the owner supplies real content. The page renders nothing for
 *   an unset field.
 */

export interface CityFaq {
  question: string;
  answer: string;
}

export interface CityJobWriteUp {
  title: string;
  /** Plain-text description of a real job. */
  body: string;
  photos: { src: string; alt: string }[];
}

export interface CityLocalContent {
  /** County the city sits in, used for schema.org containedInPlace. */
  county: string;
  /** Opening paragraphs about the city. */
  intro: string[];
  /** Neighborhoods and areas covered. */
  neighborhoods: string[];
  /** General paragraphs on where lockouts commonly happen in the city. */
  lockoutSituations: string[];
  /** City-specific FAQs, rendered on the page and as FAQPage JSON-LD. */
  faqs: CityFaq[];
  /** Short note on what to tell dispatch when calling from this city. */
  callTips?: string;
  /** TODO(owner): typical arrival time from base, e.g. "20–35 minutes". Leave unset until confirmed. */
  arrivalFromBase?: string;
  /** TODO(owner): one or two real local job write-ups with photos. Leave empty until supplied. */
  jobWriteUps?: CityJobWriteUp[];
  /** TODO(owner): Florida licence / insurance details as they should appear. Leave unset until supplied. */
  licenseAndInsurance?: string;
}

const CAR = `$${PRICING.carLockout.from}`;
const HOME = `$${PRICING.homeLockout.from}`;

/** Shared price answer, worded per city. */
function priceFaq(city: string): CityFaq {
  return {
    question: `How much does a locksmith cost in ${city}?`,
    answer: `In ${city}, a car lockout starts at ${CAR} and a house or apartment lockout starts at ${HOME}. That is a flat starting rate quoted before we dispatch, with no call-out fee.`,
  };
}

function nightFaq(city: string): CityFaq {
  return {
    question: `Is there a locksmith open 24 hours in ${city}?`,
    answer: `Yes. InstaKey Pro Locksmith takes calls from ${city} 24 hours a day, 7 days a week, including after midnight, weekends and holidays. There is no night, weekend or holiday surcharge: car lockouts start at ${CAR} and house lockouts at ${HOME} at every hour. Call ${SITE.phone} for current availability.`,
  };
}

export const CITY_CONTENT: Record<string, CityLocalContent> = {
  "tampa-fl": {
    county: "Hillsborough County",
    intro: [
      `InstaKey Pro is a mobile locksmith, so there is no shop to drive to. We come to wherever you are in Tampa: your driveway, an apartment hallway, an office lobby or a parking garage. Tell dispatch where you are and what you are locked out of, and you get a flat starting price before anyone is sent.`,
      `Tampa is spread out, from the downtown towers and the Riverwalk to the subdivisions of New Tampa and Westchase, and traffic on I-275, I-4 and the Selmon Expressway changes how long a trip takes. That is why we give you a current arrival estimate when you call instead of a one-size-fits-all promise.`,
    ],
    neighborhoods: [
      "Downtown Tampa",
      "Channelside",
      "Ybor City",
      "Hyde Park",
      "South Tampa",
      "Davis Islands",
      "Seminole Heights",
      "Westchase",
      "Carrollwood",
      "Town 'n' Country",
      "Temple Terrace border",
      "USF / University area",
      "New Tampa",
    ],
    lockoutSituations: [
      `Many Tampa lockouts happen at home in apartment and condo complexes, where a key left inside or a door that latched behind you leaves you in a hallway or parking lot. If your building has a front desk, gate code or management office, mention it when you call so the technician knows how to reach your door.`,
      `Car lockouts often happen where people park and walk away in a hurry: the parking garages and economy lots around Tampa International Airport, downtown and Channelside lots on event nights, and the large lots around Raymond James Stadium. We are a mobile service, so we meet you where your car is, as long as the location lets a technician reach it. Some garages and lots have their own rules on vehicle access, and it helps to tell us the garage name, level and space number.`,
      `Weekend beach trips are another common one. Keys get locked in the car at the end of a day out, or a key fob gets wet and stops working. If you are parked at a beach or park lot, give us the lot name or nearest cross street and stay somewhere shaded and safe while you wait.`,
      `At home and at work, we also handle lock rekeys after a move, deadbolt upgrades, broken key extraction and smart lock installation across Tampa. For any of these, call to describe the door and lock first so you know the price before the visit.`,
    ],
    callTips: `When you call from Tampa, give us the street address or the nearest intersection, the neighborhood, and for a car the year, make and model. For apartments and garages, add the building name, gate or access instructions, and the floor or space number.`,
    faqs: [
      priceFaq("Tampa"),
      nightFaq("Tampa"),
      {
        question: "Do you come to me anywhere in Tampa?",
        answer: `Yes. InstaKey Pro Locksmith is a mobile service with no storefront. We come to homes, apartments, offices and parked cars across Tampa, including Downtown, South Tampa, Westchase, Carrollwood and New Tampa. Call ${SITE.phone} with your location for a current arrival estimate.`,
      },
      {
        question: "Can you open my car if I'm locked out in a Tampa parking lot or garage?",
        answer: `In most cases, yes. We come to the car wherever it is parked, as long as the location allows a technician to reach it. A car lockout starts at ${CAR}, quoted before we dispatch. Non-destructive entry methods are used where the lock and door condition allow.`,
      },
      {
        question: "Do you charge more for apartment lockouts in Tampa?",
        answer: `No. A house or apartment lockout starts at ${HOME} in Tampa, quoted before we dispatch, with no call-out fee and no extra charge at night, on weekends or on holidays.`,
      },
    ],
    // TODO(owner): set arrivalFromBase once you have a real typical arrival time from base to Tampa.
    // TODO(owner): add one or two real Tampa job write-ups with photos to jobWriteUps.
    // TODO(owner): set licenseAndInsurance with your actual Florida licence and insurance details.
  },

  "st-petersburg-fl": {
    county: "Pinellas County",
    intro: [
      `InstaKey Pro is a mobile locksmith serving St. Petersburg. We come to your home, apartment, business or parked car anywhere in the city, and you get a flat starting price before we dispatch.`,
      `St. Pete runs from the downtown waterfront out to the neighborhoods along the Gulf side, so how long the trip takes depends on where you are and on traffic over the bridges and along I-275. Call for a current arrival estimate.`,
    ],
    neighborhoods: [
      "Downtown St. Petersburg",
      "Old Northeast",
      "Historic Kenwood",
      "Crescent Lake",
      "Snell Isle",
      "Old Southeast",
      "Grand Central District",
      "Shore Acres",
      "Disston Heights",
      "Pinellas Point",
    ],
    lockoutSituations: [
      `Downtown St. Pete has a lot of apartment and condo towers, and a lockout there usually means getting past a lobby, garage gate or elevator fob as well as your own door. Tell us the building name and any access instructions when you call.`,
      `Car lockouts are common around the downtown waterfront, Central Avenue and the parking garages used for restaurants, museums and events, and on beach days at the nearby Gulf beaches. Give us the garage or lot name and your level or space so the technician can find you quickly.`,
      `In the older neighborhoods such as Old Northeast and Kenwood, many homes still have original or older door hardware. If you are locked out or want locks rekeyed or upgraded, describe the door and lock when you call so we can discuss the work and the price first.`,
    ],
    callTips: `Give us your street address or nearest cross street, the neighborhood, and for a car the year, make and model.`,
    faqs: [
      priceFaq("St. Petersburg"),
      nightFaq("St. Petersburg"),
      {
        question: "Do you come out to downtown St. Pete apartments and garages?",
        answer: `Yes. We are a mobile service and come to apartments, condos and parked cars across St. Petersburg, as long as the location allows a technician to reach you. Tell us the building or garage name and any access instructions when you call ${SITE.phone}.`,
      },
    ],
  },

  "clearwater-fl": {
    county: "Pinellas County",
    intro: [
      `InstaKey Pro is a mobile locksmith serving Clearwater, from the beach to Countryside. We come to your home, hotel or condo, business or parked car, and quote a flat starting price before we dispatch.`,
      `Traffic over the Memorial Causeway and along US 19 changes how long a trip takes, so call for a current arrival estimate.`,
    ],
    neighborhoods: [
      "Downtown Clearwater",
      "Clearwater Beach",
      "Island Estates",
      "Sand Key",
      "Countryside",
      "Harbor Oaks",
      "Skycrest",
      "Morningside",
    ],
    lockoutSituations: [
      `Clearwater Beach sees a lot of car lockouts at the end of a beach day: keys left in the car, or a key fob that stops working after getting wet or sandy. Give us the parking lot or garage name, or the nearest cross street, and wait somewhere shaded and safe.`,
      `Visitors staying in beach condos and vacation rentals also get locked out of their units. If the property has a front desk or manager, let them know too, and tell us any gate or building access instructions when you call.`,
      `Across mainland Clearwater and Countryside, we handle house and apartment lockouts, lock rekeys after a move, deadbolt upgrades and smart lock installation. Describe the door and lock when you call so you know the price before the visit.`,
    ],
    callTips: `Give us your address or lot name, whether you are on the beach side or the mainland, and for a car the year, make and model.`,
    faqs: [
      priceFaq("Clearwater"),
      nightFaq("Clearwater"),
      {
        question: "Can you help if I'm locked out of my car at Clearwater Beach?",
        answer: `In most cases, yes. We come to the car where it is parked, as long as the location allows a technician to reach it. A car lockout starts at ${CAR}, quoted before we dispatch, with no extra charge at night, on weekends or on holidays.`,
      },
    ],
  },

  "brandon-fl": {
    county: "Hillsborough County",
    intro: [
      `InstaKey Pro is a mobile locksmith serving Brandon and the neighboring communities east of Tampa. We come to your home, apartment, business or parked car, and quote a flat starting price before we dispatch.`,
      `Brandon sits along I-75, the Selmon Expressway and SR 60, so arrival times depend on where you are and on traffic. Call for a current estimate.`,
    ],
    neighborhoods: [
      "Central Brandon (Brandon Blvd / SR 60)",
      "Bloomingdale",
      "Providence Lakes",
      "Lake Brandon",
      "Heather Lakes",
      "Valrico border",
      "Seffner border",
      "Riverview border",
    ],
    lockoutSituations: [
      `Many Brandon lockouts happen in shopping center and big-box store parking lots along SR 60 and Brandon Boulevard, where keys get left in the car during a quick stop. Give us the store or plaza name and roughly where you are parked.`,
      `At home, Brandon has a mix of apartment complexes and family subdivisions. For an apartment, tell us the complex name, building and any gate code. For a house, describe the door and lock so we can discuss entry options before work begins.`,
      `Families who have just moved into a Brandon home often ask for the locks to be rekeyed so old keys no longer work. Tell us how many doors and locks need attention so we can quote the visit.`,
    ],
    callTips: `For a car lockout in Brandon, provide the vehicle year, make and model and a safe meeting location. For a home lockout or rekey, describe the door and lock so we can discuss the work before dispatch.`,
    faqs: [
      priceFaq("Brandon"),
      nightFaq("Brandon"),
      {
        question: "Do you rekey locks for new homeowners in Brandon?",
        answer: `Yes. We come to your Brandon home to rekey or replace locks. Call ${SITE.phone}, tell us how many doors and locks need attention, and we will discuss the work and the price before the visit.`,
      },
    ],
  },

  "wesley-chapel-fl": {
    county: "Pasco County",
    intro: [
      `InstaKey Pro is a mobile locksmith serving Wesley Chapel in Pasco County. We come to your home, apartment, business or parked car and quote a flat starting price before we dispatch.`,
      `Wesley Chapel has grown fast along I-75 and SR 56, and many communities are large master-planned developments. Call for a current arrival estimate for your address.`,
    ],
    neighborhoods: [
      "Wiregrass Ranch",
      "Seven Oaks",
      "Meadow Pointe",
      "Epperson",
      "Union Park",
      "Watergrass",
      "Lexington Oaks",
      "SR 54 and SR 56 corridors",
    ],
    lockoutSituations: [
      `Car lockouts in Wesley Chapel often happen in the parking lots of the shopping centers and outlet stores along SR 56, at sports complexes on game days, and at community pools and amenity centers. Give us the lot or venue name and where you are parked.`,
      `Many Wesley Chapel neighborhoods are gated or have an HOA. Tell us the gate code or call-box instructions when you call so the technician can reach your door without delay.`,
      `New construction is common here too. If you have just closed on a new home, rekeying means keys held by builders and contractors no longer open your doors. Tell us how many locks you have so we can quote the visit.`,
    ],
    callTips: `Give us your community name, street address and any gate instructions, and for a car the year, make and model.`,
    faqs: [
      priceFaq("Wesley Chapel"),
      nightFaq("Wesley Chapel"),
      {
        question: "Can you get into gated communities in Wesley Chapel?",
        answer: `We can come to homes in gated Wesley Chapel communities when you give us the gate code or call-box instructions, or meet the technician at the gate. House lockouts start at ${HOME}, quoted before we dispatch.`,
      },
    ],
  },

  "lutz-fl": {
    county: "Hillsborough County",
    intro: [
      `InstaKey Pro is a mobile locksmith serving Lutz, between north Tampa and Land O' Lakes. We come to your home, business or parked car and quote a flat starting price before we dispatch.`,
      `Lutz mixes larger lots and rural roads with newer subdivisions along Dale Mabry, US 41 and Livingston Avenue. Call for a current arrival estimate for your address.`,
    ],
    neighborhoods: [
      "Cheval",
      "Heritage Harbor",
      "Lake Fern Road area",
      "North Dale Mabry corridor",
      "Livingston Avenue corridor",
      "US 41 corridor",
      "Lutz–Land O' Lakes border",
    ],
    lockoutSituations: [
      `Some Lutz homes sit on larger lots or private roads, and the house number is not always easy to see from the street. When you call, give us the address plus a landmark, gate or mailbox description so the technician finds you quickly.`,
      `Car lockouts here often happen at shopping plazas along Dale Mabry and Livingston, at schools and sports fields, and at lakes and parks. Tell us the location name and where the car is parked.`,
      `Several Lutz communities are gated. Share the gate code or call-box instructions, or arrange to meet the technician at the entrance.`,
    ],
    callTips: `Give us the address, a visible landmark or gate description, and for a car the year, make and model.`,
    faqs: [
      priceFaq("Lutz"),
      nightFaq("Lutz"),
      {
        question: "Do you come to homes on rural roads and larger lots in Lutz?",
        answer: `Yes. We are a mobile service and come to homes across Lutz, including properties on larger lots and private roads, as long as the technician can reach the door. Call ${SITE.phone} with your address and a landmark.`,
      },
    ],
  },

  "land-o-lakes-fl": {
    county: "Pasco County",
    intro: [
      `InstaKey Pro is a mobile locksmith serving Land O' Lakes in Pasco County. We come to your home, business or parked car and quote a flat starting price before we dispatch.`,
      `Land O' Lakes stretches along US 41 and SR 54, with large master-planned communities and lakefront neighborhoods. Call for a current arrival estimate for your address.`,
    ],
    neighborhoods: [
      "Connerton",
      "Bexley",
      "Ballantrae",
      "Concord Station",
      "Lake Padgett",
      "Oakstead",
      "US 41 corridor",
      "SR 54 corridor",
    ],
    lockoutSituations: [
      `Many Land O' Lakes lockouts happen at home in the larger planned communities, where getting through a community gate comes before your own front door. Share the gate code or call-box instructions when you call.`,
      `Car lockouts are common at shopping centers along SR 54 and US 41, at parks and boat ramps on the area's lakes, and at school and sports pickups. Tell us the location name and where you are parked.`,
      `If you have moved into a new build or a resale home, rekeying means old keys no longer work. Tell us how many locks need attention so we can quote the visit.`,
    ],
    callTips: `Give us your community name, street address and any gate instructions, and for a car the year, make and model.`,
    faqs: [
      priceFaq("Land O' Lakes"),
      nightFaq("Land O' Lakes"),
      {
        question: "Do you serve the newer communities in Land O' Lakes?",
        answer: `Yes. We come to homes across Land O' Lakes, including Connerton, Bexley, Ballantrae and Concord Station. For gated communities, give us the gate code or meet the technician at the entrance. Call ${SITE.phone} for a current arrival estimate.`,
      },
    ],
  },

  "sun-city-center-fl": {
    county: "Hillsborough County",
    intro: [
      `InstaKey Pro is a mobile locksmith serving Sun City Center in southern Hillsborough County. We come to your home, villa, condo or parked car and quote a flat starting price before we dispatch.`,
      `Sun City Center sits just off I-75 and SR 674. Call for a current arrival estimate for your address.`,
    ],
    neighborhoods: [
      "Sun City Center",
      "Kings Point",
      "SR 674 corridor",
      "Ruskin border",
      "Wimauma border",
      "Apollo Beach border",
    ],
    lockoutSituations: [
      `Sun City Center is a 55-plus community, and many calls are simple house or villa lockouts, a key that has worn out, or a lock that has become hard to turn. Describe the door and lock when you call so we can discuss the work before dispatch.`,
      `Car lockouts happen at the community's shopping plazas, golf facilities and clubhouses. Tell us the location name and where the car is parked.`,
      `If you have moved into a home here, or keys have been given to caregivers, family or contractors over the years, rekeying your locks means old keys stop working.`,
    ],
    callTips: `For service in Sun City Center, include any gate or community access instructions when you call. If you need locks rekeyed after a move, tell us how many doors and locks need attention so we can discuss the visit.`,
    faqs: [
      priceFaq("Sun City Center"),
      nightFaq("Sun City Center"),
      {
        question: "Can you rekey my locks in Sun City Center?",
        answer: `Yes. We come to homes, villas and condos in Sun City Center to rekey or replace locks. Call ${SITE.phone}, tell us how many doors and locks need attention, and we will discuss the work and the price before the visit.`,
      },
    ],
  },
};

export function getCityContent(slug: string): CityLocalContent | undefined {
  return CITY_CONTENT[slug];
}
