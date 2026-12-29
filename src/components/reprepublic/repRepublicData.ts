export interface MediaAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export const ASSETS = {
  ceoAvatar: {
    src: "/images/reprepublic/img-01.jpg",
    width: 736,
    height: 780,
    alt: "Alicia J., CEO and ACE-CPT at Rep Republic",
  },
  heroBg: {
    src: "/images/reprepublic/img-02.png",
    width: 1690,
    height: 1028,
    alt: "Fit athlete at a pull-up bar in Rep Republic gym",
  },
  marquee1: {
    src: "/images/reprepublic/img-03.png",
    width: 1712,
    height: 1324,
    alt: "Two athletes sprinting during a high-energy conditioning session",
  },
  marquee2: {
    src: "/images/reprepublic/img-04.webp",
    width: 2048,
    height: 1365,
    alt: "Boxer in red gloves working the heavy bag in a training session",
  },
  marquee3: {
    src: "/images/reprepublic/img-05.webp",
    width: 1262,
    height: 905,
    alt: "Sunlit Rep Republic gym floor and training studio",
  },
  breakFighter: {
    src: "/images/reprepublic/img-06.webp",
    width: 2048,
    height: 1366,
    alt: "Fighter with wraps in a knee-strike stance",
  },
  breakSled: {
    src: "/images/reprepublic/img-17.webp",
    width: 2048,
    height: 1186,
    alt: "Athlete performing a sled push workout",
  },
  breakHuddle: {
    src: "/images/reprepublic/img-22.webp",
    width: 2048,
    height: 1365,
    alt: "Smiling group of Rep Republic members reaching hands together",
  },
  videos: {
    experience: "/videos/reprepublic/video-01.webm",
    faq: "/videos/reprepublic/video-02.mp4",
    preFooter: "/videos/reprepublic/video-03.webm",
  },
} as const;

export interface StatMarqueeItem {
  type: "stat" | "photo";
  value?: string;
  label?: string;
  image?: MediaAsset;
}

export const STATS_MARQUEE_ITEMS: StatMarqueeItem[] = [
  { type: "stat", value: "45+", label: "Certified Coaches" },
  { type: "photo", image: ASSETS.marquee1 },
  { type: "stat", value: "645+", label: "Members Trained" },
  { type: "photo", image: ASSETS.marquee2 },
  { type: "stat", value: "7+", label: "Registered Gyms" },
  { type: "photo", image: ASSETS.marquee3 },
];

export interface ProgramItem {
  id: string;
  number: string;
  title: string;
  description: string;
  meta: string;
  trusted: string;
  variant: "primary" | "elevated";
}

export const PROGRAMS: ProgramItem[] = [
  {
    id: "beginner-bootcamp",
    number: "01",
    title: "Beginner Fitness Bootcamp",
    description:
      "Learn proper form, master basics, and build a strong foundation to confidently begin your fitness journey.",
    meta: "4 Weeks · Equipment Provided",
    trusted: "Trusted by 310+ members",
    variant: "primary",
  },
  {
    id: "strength-conditioning",
    number: "02",
    title: "Strength & Conditioning",
    description:
      "Refine technique, increase strength, and unlock greater power with progressive training built to level you up.",
    meta: "6 Weeks · Equipment Provided",
    trusted: "Trusted by 245+ members",
    variant: "elevated",
  },
  {
    id: "advanced-training",
    number: "03",
    title: "Advanced Training",
    description:
      "Train like an athlete with focused programming designed to boost speed, strength, and peak performance.",
    meta: "1-on-1 Coaching · Custom Plan",
    trusted: "Trusted by 180+ members",
    variant: "primary",
  },
  {
    id: "weight-loss",
    number: "04",
    title: "Weight Loss Program",
    description:
      "Burn fat effectively with structured workouts and practical nutrition guidance built for lasting results.",
    meta: "8 Weeks · Nutrition Plan Included",
    trusted: "Trusted by 120+ members",
    variant: "elevated",
  },
  {
    id: "group-classes",
    number: "05",
    title: "Group Classes",
    description:
      "Join high-energy, coach-led sessions that build strength, endurance, and consistency in a motivating setting.",
    meta: "Daily Classes · All Levels Welcome",
    trusted: "Trusted by 430+ members",
    variant: "primary",
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  variant: "dark" | "surface";
  iconKey: "assessment" | "goal" | "foundation" | "programming" | "coaching" | "results";
  image: MediaAsset;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Assessment",
    description: "We assess fitness, goals, and movement patterns to set your baseline.",
    variant: "dark",
    iconKey: "assessment",
    image: {
      src: "/images/reprepublic/img-07.jpg",
      width: 1200,
      height: 1500,
      alt: "Athlete running a baseline metabolic assessment on a treadmill",
    },
  },
  {
    number: "02",
    title: "Goal Setting",
    description: "We define clear 30, 60, and 90-day goals with a focused plan.",
    variant: "surface",
    iconKey: "goal",
    image: {
      src: "/images/reprepublic/img-08.jpg",
      width: 1200,
      height: 731,
      alt: "Coach reviewing 30, 60, and 90-day training milestones with a member",
    },
  },
  {
    number: "03",
    title: "Foundation",
    description: "We teach form, breathing, and core movements for safe training.",
    variant: "dark",
    iconKey: "foundation",
    image: {
      src: "/images/reprepublic/img-09.jpg",
      width: 736,
      height: 920,
      alt: "Coach guiding kettlebell form and posture for safe foundational lifting",
    },
  },
  {
    number: "04",
    title: "Programming",
    description: "We build structured programs with progressive overload for growth.",
    variant: "surface",
    iconKey: "programming",
    image: {
      src: "/images/reprepublic/img-10.webp",
      width: 2048,
      height: 1316,
      alt: "Coach cueing an overhead barbell squat during structured programming",
    },
  },
  {
    number: "05",
    title: "Coaching",
    description: "We adapt every session in real time to drive better results.",
    variant: "dark",
    iconKey: "coaching",
    image: {
      src: "/images/reprepublic/img-11.jpg",
      width: 681,
      height: 795,
      alt: "Member performing cable flyes with real-time coaching adjustments",
    },
  },
  {
    number: "06",
    title: "Results",
    description: "We track progress, celebrate wins, and raise the next target.",
    variant: "surface",
    iconKey: "results",
    image: {
      src: "/images/reprepublic/img-12.jpg",
      width: 1200,
      height: 985,
      alt: "Three Rep Republic athletes showcasing strength and conditioning results",
    },
  },
];

export interface GymClub {
  slug: string;
  name: string;
  badge: string;
  badgeIcon: "flagship" | "powerlifting" | "wellness" | "cardio";
  description: string;
  address: string;
  hours: string;
  spotsLeft: string;
  ctaLabel: string;
  image: MediaAsset;
}

export const GYM_CLUBS: GymClub[] = [
  {
    slug: "downtown-hub",
    name: "Downtown Hub",
    badge: "Flagship",
    badgeIcon: "flagship",
    description:
      "State-of-the-art equipment, a full training court, sauna, and a dedicated recovery zone. Our biggest and most complete facility, built for serious members.",
    address: "110 Rep Republic Blvd, Downtown",
    hours: "Mon – Sun · 5:30am – 10pm",
    spotsLeft: "12 Spots Left",
    ctaLabel: "Train Here",
    image: {
      src: "/images/reprepublic/img-13.webp",
      width: 1276,
      height: 990,
      alt: "Downtown Hub flagship gym interior",
    },
  },
  {
    slug: "westside-arena",
    name: "Westside Arena",
    badge: "Powerlifting",
    badgeIcon: "powerlifting",
    description:
      "Competition-grade platforms, specialty bars, and heavy iron. Purpose-built for powerlifters and strength athletes who want a serious environment.",
    address: "42 Westside Drive",
    hours: "Mon – Sun · 6:00am – 9:00pm",
    spotsLeft: "4 Spots Left",
    ctaLabel: "Lift Here",
    image: {
      src: "/images/reprepublic/img-14.webp",
      width: 2048,
      height: 1365,
      alt: "Westside Arena industrial powerlifting floor",
    },
  },
  {
    slug: "eastside-studio",
    name: "Eastside Studio",
    badge: "Wellness",
    badgeIcon: "wellness",
    description:
      "Functional training rigs, yoga studios, and daily group fitness classes. A welcoming, high-energy space designed for members who love to move together.",
    address: "18 Eastside Lane",
    hours: "Mon – Sun · 6:00am – 9:00pm",
    spotsLeft: "5 Spots Left",
    ctaLabel: "Join a Class",
    image: {
      src: "/images/reprepublic/img-15.webp",
      width: 2048,
      height: 1448,
      alt: "Eastside Studio wellness and infrared recovery space",
    },
  },
  {
    slug: "northgate-sport-center",
    name: "Northgate Sport Center",
    badge: "Cardio",
    badgeIcon: "cardio",
    description:
      "A full indoor track, a wide cardio floor, and dedicated conditioning space. Perfect for members focused on endurance, speed, and athletic performance.",
    address: "77 Northgate Avenue",
    hours: "Mon – Sun · 5:30am – 10:00pm",
    spotsLeft: "5 Spots Left",
    ctaLabel: "Start Here",
    image: {
      src: "/images/reprepublic/img-16.webp",
      width: 1712,
      height: 1324,
      alt: "Northgate Sport Center indoor conditioning floor",
    },
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  city: string;
  tag: string;
  image: MediaAsset;
  align: "left" | "right" | "center";
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      "\"From my first session to my first pull-up, every milestone felt like a massive celebration.\"",
    author: "Brittany H.",
    city: "Austin, TX",
    tag: "Beginner Bootcamp • 4 weeks",
    image: {
      src: "/images/reprepublic/img-18.webp",
      width: 1146,
      height: 920,
      alt: "Member boxing during a beginner bootcamp session",
    },
    align: "left",
  },
  {
    id: "t2",
    quote:
      "\"The coaches push you just right. I never knew fitness could be this enjoyable.\"",
    author: "Marcus",
    city: "Chicago, IL",
    tag: "Strength & Conditioning",
    image: ASSETS.breakFighter,
    align: "right",
  },
  {
    id: "t3",
    quote:
      "\"This gym changed my life, I lost 30 lbs and gained confidence I didn't know I had.\"",
    author: "Steve J.",
    city: "Houston, TX",
    tag: "Weight Loss Program • 8 weeks",
    image: {
      src: "/images/reprepublic/img-19.jpg",
      width: 500,
      height: 625,
      alt: "Member smiling after a weight loss training session",
    },
    align: "center",
  },
  {
    id: "t4",
    quote:
      "\"The coaches' energy turned my fear of the gym into a full-on obsession with lifting.\"",
    author: "Travis R.",
    city: "Los Angeles, CA",
    tag: "Advanced Training • 1-on-1 Coaching",
    image: {
      src: "/images/reprepublic/img-20.jpg",
      width: 1199,
      height: 1809,
      alt: "Athlete lifting during 1-on-1 advanced training",
    },
    align: "left",
  },
  {
    id: "t5",
    quote:
      "\"Consistent coaching and progressive programming helped me hit a new PR every single block.\"",
    author: "Elena K.",
    city: "New York, NY",
    tag: "Strength & Conditioning • 12 weeks",
    image: {
      src: "/images/reprepublic/img-21.jpg",
      width: 1920,
      height: 1280,
      alt: "Member training strength and conditioning at Rep Republic",
    },
    align: "right",
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Do I need any fitness experience to join?",
    answer:
      "Not at all! We welcome complete beginners. Our Beginner Fitness Bootcamp is designed for people with zero experience. Your coach guides you through everything from day one.",
  },
  {
    id: "faq-2",
    question: "What should I bring to my first session?",
    answer:
      "Just comfortable workout clothes, athletic shoes, a water bottle, and a towel. We provide all equipment needed during training.",
  },
  {
    id: "faq-3",
    question: "Are programs safe for kids and teens?",
    answer:
      "Absolutely. Our Kids & Teens Camp is led by certified youth coaches trained in age-appropriate programming. All sessions are fully supervised.",
  },
  {
    id: "faq-4",
    question: "Can I book personal training sessions?",
    answer:
      "Yes! We offer 1-on-1 personal training as part of our Advanced Performance program or as standalone sessions. Get in touch to book yours.",
  },
  {
    id: "faq-5",
    question: "How do I become a member of the club?",
    answer:
      "Simply reach out through the trial form and one of our team members will get back within 24 hours to get you set up, or walk into any club during opening hours.",
  },
  {
    id: "faq-6",
    question: "Can I do Group Classes and personal training together?",
    answer:
      "Absolutely, and we encourage it. Many of our members combine 2 to 3 Group Classes per week with 1 personal training session for balanced progress.",
  },
  {
    id: "faq-7",
    question: "Is there a joining fee or initiation cost?",
    answer:
      "We keep it simple — no hidden fees, no surprises. A one-time enrollment fee of $49 covers your initial fitness assessment, goal-setting session, and welcome kit.",
  },
  {
    id: "faq-8",
    question: "Do you offer month-to-month or annual contracts?",
    answer:
      "We offer both. Our month-to-month membership gives you full flexibility, while our annual plan saves you up to 20%.",
  },
];

export interface BlogPost {
  number: string;
  slug: string;
  title: string;
  category: string;
  year: string;
  excerpt: string;
  image: MediaAsset;
  heightTier: number;
}

export const HOME_BLOGS: BlogPost[] = [
  {
    number: "005",
    slug: "group-vs-personal-training",
    title: "Group vs Personal Training",
    category: "Training",
    year: "© 2026",
    excerpt:
      "How to decide between the energy of coach-led group classes and 1-on-1 personal training.",
    image: {
      src: "/images/reprepublic/img-23.webp",
      width: 2048,
      height: 1365,
      alt: "Group of athletes huddling before a training session",
    },
    heightTier: 0,
  },
  {
    number: "006",
    slug: "protein-for-muscle-growth",
    title: "Protein for muscle Growth",
    category: "Nutrition",
    year: "© 2026",
    excerpt:
      "Practical daily protein targets and recovery habits that build lasting lean muscle.",
    image: {
      src: "/images/reprepublic/img-24.jpg",
      width: 1920,
      height: 1280,
      alt: "Strength athlete squatting a heavy barbell in a dimly lit gym",
    },
    heightTier: 1,
  },
  {
    number: "007",
    slug: "strength-vs-cardio",
    title: "Strength vs Cardio",
    category: "Training",
    year: "© 2026",
    excerpt:
      "Why strong athletes pair progressive lifting blocks with structured conditioning.",
    image: {
      src: "/images/reprepublic/img-25.jpg",
      width: 1920,
      height: 1080,
      alt: "Athletes training high-intensity conditioning",
    },
    heightTier: 2,
  },
  {
    number: "008",
    slug: "how-to-start-gymming",
    title: "How to start Gym?",
    category: "Training",
    year: "© 2026",
    excerpt:
      "A clear roadmap for your first 30 days: assessment, core patterns, and sustainable habits.",
    image: {
      src: "/images/reprepublic/img-26.webp",
      width: 2048,
      height: 1462,
      alt: "Athlete performing an overhead barbell lift under the gym clock",
    },
    heightTier: 3,
  },
];
