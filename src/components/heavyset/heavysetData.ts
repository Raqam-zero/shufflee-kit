export const HS_DISCIPLINES = [
  "STRENGTH",
  "BOXING",
  "HIIT",
  "POWERLIFTING",
  "KICKBOXING",
  "MOBILITY",
  "CONDITIONING",
  "OPEN GYM",
] as const;

export const HS_STATS = [
  { value: "24/7", label: "OPEN GYM, EVERY DAY" },
  { value: "60+", label: "COACHED CLASSES A WEEK" },
  { value: "3", label: "LOCATIONS, ONE MEMBERSHIP" },
  { value: "4.9", label: "AVERAGE MEMBER RATING" },
] as const;

export interface HsProgramItem {
  number: string;
  title: string;
  description: string;
  ctaLabel: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  theme: "dark" | "volt" | "orange" | "bone";
  stickyTop: number;
}

export const HS_PROGRAMS: HsProgramItem[] = [
  {
    number: "PROGRAM 01",
    title: "STRENGTH",
    description:
      "Barbell basics to powerlifting meets. Progressive programs that add kilos every block.",
    ctaLabel: "Try a class",
    image: "/images/heavyset/program-strength.jpg",
    imageWidth: 1600,
    imageHeight: 1067,
    imageAlt: "Loaded barbell with bumper plates and dumbbell rack",
    theme: "dark",
    stickyTop: 48,
  },
  {
    number: "PROGRAM 02",
    title: "BOXING",
    description:
      "Pads, bags and partner drills. Real technique, real conditioning, zero ego.",
    ctaLabel: "Try a class",
    image: "/images/heavyset/program-boxing.jpg",
    imageWidth: 1600,
    imageHeight: 1070,
    imageAlt: "Boxer sparring and shadowboxing inside the ring",
    theme: "volt",
    stickyTop: 76,
  },
  {
    number: "PROGRAM 03",
    title: "HIIT",
    description:
      "Forty-five minutes, heart rate through the roof. Rowers, sleds, ropes and kettlebells.",
    ctaLabel: "Try a class",
    image: "/images/heavyset/program-hiit.jpg",
    imageWidth: 1600,
    imageHeight: 1067,
    imageAlt: "High intensity group conditioning session with resistance bands",
    theme: "orange",
    stickyTop: 104,
  },
  {
    number: "PROGRAM 04",
    title: "OPEN GYM",
    description:
      "Racks, platforms and cardio 24/7. Your plan, our equipment, no waiting for a bench.",
    ctaLabel: "Try a class",
    image: "/images/heavyset/program-opengym.jpg",
    imageWidth: 1600,
    imageHeight: 1067,
    imageAlt: "Open gym floor with squat racks and turf lane",
    theme: "bone",
    stickyTop: 132,
  },
];

export interface HsCoachItem {
  slug: string;
  name: string;
  role: string;
  specialty: string;
  years: number;
  image: string;
  imageWidth: number;
  imageHeight: number;
}

export const HS_COACHES: HsCoachItem[] = [
  {
    slug: "marcus-reid",
    name: "MARCUS REID",
    role: "Head Coach",
    specialty: "STRENGTH & POWERLIFTING",
    years: 12,
    image: "/images/heavyset/coach-marcus.jpg",
    imageWidth: 900,
    imageHeight: 1288,
  },
  {
    slug: "nia-okafor",
    name: "NIA OKAFOR",
    role: "Boxing Coach",
    specialty: "BOXING & CONDITIONING",
    years: 9,
    image: "/images/heavyset/coach-nia.jpg",
    imageWidth: 900,
    imageHeight: 1350,
  },
  {
    slug: "leo-brandt",
    name: "LEO BRANDT",
    role: "Performance Coach",
    specialty: "SPEED & ATHLETIC TRAINING",
    years: 8,
    image: "/images/heavyset/coach-leo.jpg",
    imageWidth: 900,
    imageHeight: 1350,
  },
  {
    slug: "sara-vu",
    name: "SARA VU",
    role: "Combat Coach",
    specialty: "KICKBOXING & HIIT",
    years: 7,
    image: "/images/heavyset/coach-sara.jpg",
    imageWidth: 900,
    imageHeight: 1350,
  },
  {
    slug: "theo-marsh",
    name: "THEO MARSH",
    role: "Hypertrophy Coach",
    specialty: "BODYBUILDING & NUTRITION",
    years: 10,
    image: "/images/heavyset/coach-theo.jpg",
    imageWidth: 900,
    imageHeight: 1350,
  },
  {
    slug: "ava-lindqvist",
    name: "AVA LINDQVIST",
    role: "Mobility Coach",
    specialty: "MOBILITY & RECOVERY",
    years: 6,
    image: "/images/heavyset/coach-ava.jpg",
    imageWidth: 900,
    imageHeight: 1350,
  },
];

export const HS_PLANS = [
  {
    id: "basic",
    name: "BASIC",
    price: "$39",
    period: "per month",
    description: "Open gym access at one location, any hour of the day.",
    ctaLabel: "Join Basic",
    featured: false,
    features: [
      "24/7 open gym access",
      "1 location",
      "Locker room & showers",
      "App workout library",
    ],
  },
  {
    id: "pro",
    name: "PRO",
    price: "$79",
    period: "per month",
    description:
      "Unlimited classes, every location and a coach in your corner.",
    ctaLabel: "Join Pro",
    featured: true,
    features: [
      "Everything in Basic",
      "Unlimited group classes",
      "All 3 locations",
      "Monthly coach check-in",
      "Body composition scan",
    ],
  },
  {
    id: "elite",
    name: "ELITE",
    price: "$149",
    period: "per month",
    description: "One-to-one coaching with a plan built around you.",
    ctaLabel: "Join Elite",
    featured: false,
    features: [
      "Everything in Pro",
      "8 personal sessions / month",
      "Custom nutrition plan",
      "Recovery room access",
      "Free guest passes",
    ],
  },
] as const;

export const HS_REVIEWS = [
  {
    quote: "Lost 14 kilos and found a deadlift I did not know I had.",
    author: "Jordan, member since 2023",
  },
  {
    quote: "The coaches actually remember your name and your PRs.",
    author: "Priya, Pro member",
  },
  {
    quote: "Best boxing classes in the city. Not close.",
    author: "Sam, Elite member",
  },
  {
    quote: "I came for the 24/7 access and stayed for the people.",
    author: "Mia, member since 2022",
  },
  {
    quote: "Programming that works. Six months, three PRs.",
    author: "Luis, Pro member",
  },
] as const;

export const HS_FAQS = [
  {
    question: "Do I need to sign a long contract?",
    answer:
      "No. Every membership is month to month. Cancel any time from your account, no questions asked.",
  },
  {
    question: "Can I try a class before I join?",
    answer:
      "Yes. Your first class is free. Book a trial on the contact page and a coach will meet you at the door.",
  },
  {
    question: "I am a complete beginner. Is that okay?",
    answer:
      "Absolutely. Every class has scaled options and coaches walk you through the movements before you start.",
  },
  {
    question: "What are your opening hours?",
    answer:
      "Open gym runs 24/7 for members. Staffed hours and classes run from 6am to 10pm every day.",
  },
  {
    question: "Is there parking and are there showers?",
    answer:
      "All three locations have free parking, lockers, towels and full shower rooms.",
  },
] as const;
