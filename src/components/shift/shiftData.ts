export interface ShiftTrainer {
  id: string;
  name: string;
  role: string;
  specialty: string;
  years: number;
  bio: string;
  image: string;
  width: number;
  height: number;
}

export interface ShiftClass {
  slug: string;
  name: string;
  duration: string;
  level: string;
  shortDesc: string;
  cardImage: string;
  cardWidth: number;
  cardHeight: number;
}

export interface ShiftScheduleSession {
  id: string;
  day: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";
  dayShort: "MON" | "TUE" | "WED" | "THU" | "FRI" | "SAT" | "SUN";
  time: string;
  className: string;
  duration: string;
  coach: string;
  zone: string;
  spotsLeft: number;
}

export interface ShiftPricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  badge?: string;
  highlighted?: boolean;
  description: string;
  features: string[];
  ctaLabel: string;
}

export const SHIFT_NAV_LINKS = [
  { label: "Classes", href: "#sh-classes" },
  { label: "Schedule", href: "#sh-timetable" },
  { label: "Pricing", href: "#sh-pricing" },
  { label: "Trainers", href: "#sh-trainers" },
  { label: "About", href: "#sh-manifesto" },
  { label: "Contact", href: "#sh-footer" },
] as const;

export const SHIFT_HERO_IMAGE = {
  src: "/images/shift/XqowYh16yQDfwk81OtNJkH7kbBI.jpg",
  width: 2200,
  height: 943,
  alt: "Athlete training at SHIFT Gym Amsterdam",
};

export const SHIFT_HOURS_IMAGE = {
  src: "/images/shift/QsDt4HX0GrsIH8TZazlDfRTqJF4.jpg",
  width: 2200,
  height: 1233,
  alt: "Athletes sprinting inside SHIFT Gym",
};

export const SHIFT_TOGETHER_IMAGE = {
  src: "/images/shift/30IS0bIKtgSitUD2oC7Gowi9OOY.jpg",
  width: 2200,
  height: 1233,
  alt: "SHIFT members training together",
};

export const SHIFT_QUOTE_IMAGE = {
  src: "/images/shift/V5qjJf2fK5r7C0JopQ8HdlGyKo.jpg",
  width: 2200,
  height: 1657,
  alt: "Member training at SHIFT Gym",
};

export const SHIFT_FOOTER_IMAGE = {
  src: "/images/shift/HXB5qT1Z9bqsCKDBpJB10r7xc.jpg",
  width: 2200,
  height: 1233,
  alt: "SHIFT Gym evening training floor",
};

export const SHIFT_MANIFESTO_PILLS = [
  {
    src: "/images/shift/QsDt4HX0GrsIH8TZazlDfRTqJF4.jpg",
    alt: "Group sprint training",
    width: 2200,
    height: 1233,
  },
  {
    src: "/images/shift/Q1h52nrwfCYJSM7bBmAH3TaPo.jpg",
    alt: "HIIT conditioning session",
    width: 2200,
    height: 1233,
  },
  {
    src: "/images/shift/jdEzJ3ZhvIjkcJZOiJoWJUkWs9Y.jpg",
    alt: "Strength barbell training",
    width: 2200,
    height: 1657,
  },
] as const;

export const SHIFT_TRAINERS: ShiftTrainer[] = [
  {
    id: "joris",
    name: "Joris Bakker",
    role: "Head trainer",
    specialty: "Strength",
    years: 12,
    bio: "Former competitive powerlifter who built our strength programme.",
    image: "/images/shift/Wp14mpSGTIxUf0y8pxsp1seLHZ4.jpg",
    width: 1356,
    height: 1800,
  },
  {
    id: "mila",
    name: "Mila Verhoef",
    role: "Trainer",
    specialty: "HIIT",
    years: 8,
    bio: "Runs conditioning classes with sharp pacing and team accountability.",
    image: "/images/shift/dOMBUOJ9DzoR2R3rAtxO4cMozcQ.jpg",
    width: 1356,
    height: 1800,
  },
  {
    id: "noor",
    name: "Noor El Amrani",
    role: "Trainer",
    specialty: "Boxing",
    years: 9,
    bio: "Amateur boxer focused on footwork, pad mechanics, and rhythm.",
    image: "/images/shift/xdLbXUZSijtXEz2AELXAI63bPg.jpg",
    width: 1356,
    height: 1800,
  },
  {
    id: "daan",
    name: "Daan de Wit",
    role: "Trainer",
    specialty: "Bootcamp",
    years: 6,
    bio: "Leads team sled pushes, carries, and turf lane intervals.",
    image: "/images/shift/B6sidRccCqoMtBw8oqgOEjn4kME.jpg",
    width: 1356,
    height: 1800,
  },
  {
    id: "lena",
    name: "Lena Kok",
    role: "Trainer",
    specialty: "Mobility",
    years: 7,
    bio: "Physio specialist helping lifters restore full-range control.",
    image: "/images/shift/OUHAYJF0utr1Zr2dDGrCMcWdk8.jpg",
    width: 1356,
    height: 1800,
  },
  {
    id: "sem",
    name: "Sem Jansen",
    role: "Trainer",
    specialty: "Circuit",
    years: 6,
    bio: "Designs fresh 10-station weekly circuits across rigs and ergs.",
    image: "/images/shift/PkJLU8pCSBeTB9pt3uzyHsCY.jpg",
    width: 1356,
    height: 1800,
  },
];

export const SHIFT_CLASSES: ShiftClass[] = [
  {
    slug: "strength",
    name: "Strength",
    duration: "60 MIN",
    level: "ALL LEVELS",
    shortDesc: "Barbell basics, coached in a small group.",
    cardImage: "/images/shift/jdEzJ3ZhvIjkcJZOiJoWJUkWs9Y.jpg",
    cardWidth: 2200,
    cardHeight: 1657,
  },
  {
    slug: "hiit",
    name: "HIIT",
    duration: "45 MIN",
    level: "ALL LEVELS",
    shortDesc: "Short intervals, big effort, done in 45.",
    cardImage: "/images/shift/Q1h52nrwfCYJSM7bBmAH3TaPo.jpg",
    cardWidth: 2200,
    cardHeight: 1233,
  },
  {
    slug: "boxing",
    name: "Boxing",
    duration: "50 MIN",
    level: "BEGINNER FRIENDLY",
    shortDesc: "Pads, bags and footwork. No sparring.",
    cardImage: "/images/shift/n6JMGGLJ1gTvs6DABWYNinrLUWk.jpg",
    cardWidth: 2200,
    cardHeight: 1657,
  },
  {
    slug: "bootcamp",
    name: "Bootcamp",
    duration: "40 MIN",
    level: "INTERMEDIATE",
    shortDesc: "Team circuits on the turf lane.",
    cardImage: "/images/shift/PEVdhvqbFdIK0LexMuNYKseik.jpg",
    cardWidth: 2200,
    cardHeight: 1233,
  },
];

export const SHIFT_DAYS_ORDER = [
  { short: "MON", full: "Monday" },
  { short: "TUE", full: "Tuesday" },
  { short: "WED", full: "Wednesday" },
  { short: "THU", full: "Thursday", isToday: true },
  { short: "FRI", full: "Friday" },
  { short: "SAT", full: "Saturday" },
  { short: "SUN", full: "Sunday" },
] as const;

export const SHIFT_WEEKLY_SCHEDULE: ShiftScheduleSession[] = [
  { id: "mon-0600", day: "Monday", dayShort: "MON", time: "06:00", className: "Strength", duration: "60 min", coach: "Joris Bakker", zone: "Free weights", spotsLeft: 4 },
  { id: "mon-1215", day: "Monday", dayShort: "MON", time: "12:15", className: "HIIT", duration: "45 min", coach: "Mila Verhoef", zone: "The rig", spotsLeft: 6 },
  { id: "mon-1800", day: "Monday", dayShort: "MON", time: "18:00", className: "Boxing", duration: "50 min", coach: "Noor El Amrani", zone: "The ring", spotsLeft: 2 },
  { id: "mon-1930", day: "Monday", dayShort: "MON", time: "19:30", className: "Mobility", duration: "45 min", coach: "Lena Kok", zone: "Studio", spotsLeft: 8 },
  { id: "tue-0700", day: "Tuesday", dayShort: "TUE", time: "07:00", className: "Bootcamp", duration: "40 min", coach: "Daan de Wit", zone: "Turf lane", spotsLeft: 5 },
  { id: "tue-1215", day: "Tuesday", dayShort: "TUE", time: "12:15", className: "Circuit", duration: "50 min", coach: "Sem Jansen", zone: "The rig", spotsLeft: 7 },
  { id: "tue-1800", day: "Tuesday", dayShort: "TUE", time: "18:00", className: "Strength", duration: "60 min", coach: "Joris Bakker", zone: "Free weights", spotsLeft: 0 },
  { id: "tue-1930", day: "Tuesday", dayShort: "TUE", time: "19:30", className: "HIIT", duration: "45 min", coach: "Mila Verhoef", zone: "The rig", spotsLeft: 3 },
  { id: "wed-0600", day: "Wednesday", dayShort: "WED", time: "06:00", className: "HIIT", duration: "45 min", coach: "Mila Verhoef", zone: "The rig", spotsLeft: 5 },
  { id: "wed-1215", day: "Wednesday", dayShort: "WED", time: "12:15", className: "Mobility", duration: "45 min", coach: "Lena Kok", zone: "Studio", spotsLeft: 9 },
  { id: "wed-1800", day: "Wednesday", dayShort: "WED", time: "18:00", className: "Circuit", duration: "50 min", coach: "Sem Jansen", zone: "The rig", spotsLeft: 4 },
  { id: "wed-1930", day: "Wednesday", dayShort: "WED", time: "19:30", className: "Boxing", duration: "50 min", coach: "Noor El Amrani", zone: "The ring", spotsLeft: 1 },
  { id: "thu-0600", day: "Thursday", dayShort: "THU", time: "06:00", className: "Strength", duration: "60 min", coach: "Joris Bakker", zone: "Free weights", spotsLeft: 3 },
  { id: "thu-1215", day: "Thursday", dayShort: "THU", time: "12:15", className: "Boxing", duration: "50 min", coach: "Noor El Amrani", zone: "The ring", spotsLeft: 6 },
  { id: "thu-1800", day: "Thursday", dayShort: "THU", time: "18:00", className: "Bootcamp", duration: "40 min", coach: "Daan de Wit", zone: "Turf lane", spotsLeft: 0 },
  { id: "thu-2030", day: "Thursday", dayShort: "THU", time: "20:30", className: "Mobility", duration: "45 min", coach: "Lena Kok", zone: "Studio", spotsLeft: 8 },
  { id: "fri-0700", day: "Friday", dayShort: "FRI", time: "07:00", className: "HIIT", duration: "45 min", coach: "Mila Verhoef", zone: "The rig", spotsLeft: 6 },
  { id: "fri-1215", day: "Friday", dayShort: "FRI", time: "12:15", className: "Strength", duration: "60 min", coach: "Joris Bakker", zone: "Free weights", spotsLeft: 4 },
  { id: "fri-1800", day: "Friday", dayShort: "FRI", time: "18:00", className: "Circuit", duration: "50 min", coach: "Sem Jansen", zone: "The rig", spotsLeft: 5 },
  { id: "sat-0900", day: "Saturday", dayShort: "SAT", time: "09:00", className: "Bootcamp", duration: "40 min", coach: "Daan de Wit", zone: "Turf lane", spotsLeft: 3 },
  { id: "sat-1030", day: "Saturday", dayShort: "SAT", time: "10:30", className: "Boxing", duration: "50 min", coach: "Noor El Amrani", zone: "The ring", spotsLeft: 2 },
  { id: "sat-1200", day: "Saturday", dayShort: "SAT", time: "12:00", className: "Strength", duration: "60 min", coach: "Joris Bakker", zone: "Free weights", spotsLeft: 4 },
  { id: "sun-0930", day: "Sunday", dayShort: "SUN", time: "09:30", className: "Mobility", duration: "45 min", coach: "Lena Kok", zone: "Studio", spotsLeft: 10 },
  { id: "sun-1100", day: "Sunday", dayShort: "SUN", time: "11:00", className: "Circuit", duration: "50 min", coach: "Sem Jansen", zone: "The rig", spotsLeft: 7 },
];

export const SHIFT_PRICING_PLANS: ShiftPricingPlan[] = [
  {
    id: "single",
    name: "Single entry",
    price: "€15",
    period: "per visit",
    description: "Drop in when it suits you. No sign-up, no commitment.",
    features: [
      "Gym floor access for the day",
      "One group class",
      "Towel and locker included",
    ],
    ctaLabel: "Buy a visit",
  },
  {
    id: "monthly",
    name: "Monthly",
    price: "€49",
    period: "per month",
    badge: "Most popular",
    highlighted: true,
    description: "Our most popular membership. Cancel any month, no joining fee.",
    features: [
      "Unlimited gym floor",
      "Unlimited group classes",
      "Intro session with a trainer",
      "Bring a friend twice a month",
      "Freeze up to two months a year",
    ],
    ctaLabel: "Join monthly",
  },
  {
    id: "yearly",
    name: "Yearly",
    price: "€490",
    period: "per year",
    badge: "Two months free",
    description: "Pay once and train all year. Works out at €40.83 a month.",
    features: [
      "Everything in Monthly",
      "Two months free",
      "Four personal training sessions",
      "Sauna access",
    ],
    ctaLabel: "Join yearly",
  },
];

export const SHIFT_ZONES = [
  {
    name: "Free weights",
    area: "420 m²",
    desc: "Twelve racks, platforms, calibrated plates and dumbbells up to 50 kg.",
    image: "/images/shift/B8JJHoncxWaON5OWmLBhlSJ8IA.jpg",
    width: 2200,
    height: 1657,
  },
  {
    name: "The rig",
    area: "280 m²",
    desc: "A 20-metre rig with rowers, bikes and ropes for HIIT and circuit classes.",
    image: "/images/shift/W4Tb1yQi3erHTjE5BnEVcd7qy4.jpg",
    width: 2200,
    height: 1233,
  },
  {
    name: "Turf lane",
    area: "180 m²",
    desc: "Thirty metres of turf for sleds, sprints and carries.",
    image: "/images/shift/QsDt4HX0GrsIH8TZazlDfRTqJF4.jpg",
    width: 2200,
    height: 1233,
  },
  {
    name: "The ring",
    area: "160 m²",
    desc: "A full-size boxing ring and eight heavy bags.",
    image: "/images/shift/HXB5qT1Z9bqsCKDBpJB10r7xc.jpg",
    width: 2200,
    height: 1233,
  },
  {
    name: "Recovery",
    area: "140 m²",
    desc: "Mobility studio, sauna and showers with towels on the house.",
    image: "/images/shift/gjTpleYjMq2mY3B1eiCVjzP5uo.jpg",
    width: 2200,
    height: 1233,
  },
] as const;

export const SHIFT_FAQ = [
  {
    q: "Do I need to be fit to start?",
    a: "Not at all. Every class is scaled to your level, and your coach will show you the movements before the timer starts.",
  },
  {
    q: "Is there a joining fee?",
    a: "No. €0 joining fee, €0 admin fee, €0 card fee. You only pay the membership price.",
  },
  {
    q: "How do I cancel?",
    a: "Send us an email or tell the desk at least seven days before your next billing date. No forms, no phone calls.",
  },
  {
    q: "Can I freeze my membership?",
    a: "Yes. Monthly and Yearly members can freeze for up to two months per year if you are travelling or recovering.",
  },
  {
    q: "Do I need to book classes?",
    a: "Yes, up to seven days ahead so we keep groups small. The open gym floor never requires a booking.",
  },
  {
    q: "What should I bring?",
    a: "Clean indoor shoes, a water bottle and workout clothes. Towels, lockers and boxing gloves are on the house.",
  },
] as const;
