"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useSectionData } from "@/context/SiteConfigContext";
import { useIsExternalMotion } from "@/components/sections/MotionWrapper";
import { AnimatedWords } from "@/components/sections/AnimatedWords";
import styles from "./TestimonialsSection.module.css";

interface TestimonialItem {
  id: string;
  name: string;
  nameAr: string;
  role: string;
  roleAr: string;
  quote: string;
  quoteAr: string;
  image: {
    src: string;
    width: number;
    height: number;
    objectPosition?: string;
  };
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "mohamed-ahmed",
    name: "Mohamed Ahmed",
    nameAr: "محمد أحمد",
    role: "Google Review — Al-Shati, Dammam",
    roleAr: "تقييم جوجل — الشاطئ، الدمام",
    quote:
      "One of the best gyms in Dammam. Excellent, available equipment, pools, cleanliness and great treatment from the staff and coaches. I recommend this gym.",
    quoteAr:
      "من أفضل الأندية الرياضية في الدمام. أجهزة ممتازة ومتوفرة، مسابح ونظافة عالية وتعامل راقٍ من الموظفين والمدربين. أنصح به بشدة.",
    image: {
      src: "/images/powergym/members/01-shemagh.jpg",
      width: 600,
      height: 800,
      objectPosition: "50% 20%",
    },
  },
  {
    id: "basel-abu-saif",
    name: "Basel Abu Saif",
    nameAr: "باسل أبو سيف",
    role: "Google Review — Al-Shati, Dammam",
    roleAr: "تقييم جوجل — الشاطئ، الدمام",
    quote:
      "A complete gym with lots of varied equipment, pool, jacuzzi and steam. I joined two years ago and still haven't found a better place, especially after the renovations.",
    quoteAr:
      "نادٍ متكامل يضم أجهزة كثيرة ومتنوعة ومسبح وجاكوزي وبخار. مشترك منذ سنتين ولم أجد مكاناً أفضل منه، خصوصاً بعد التجديدات الأخيرة.",
    image: {
      src: "/images/powergym/members/02-gym-tee.jpg",
      width: 600,
      height: 800,
      objectPosition: "50% 20%",
    },
  },
  {
    id: "ala-howar",
    name: "Ala Howar",
    nameAr: "علاء حوار",
    role: "Google Review — Al-Shati, Dammam",
    roleAr: "تقييم جوجل — الشاطئ، الدمام",
    quote:
      "A great gym in terms of equipment and how the trainers and reception staff treat you. I strongly recommend it.",
    quoteAr:
      "نادٍ رائع من ناحية الأجهزة وتعامل المدربين وموظفي الاستقبال. أنصح بالاشتراك فيه بقوة.",
    image: {
      src: "/images/powergym/members/03-ghutra.jpg",
      width: 600,
      height: 800,
      objectPosition: "50% 20%",
    },
  },
  {
    id: "adel-abdullah",
    name: "Adel Abdullah",
    nameAr: "عادل عبدالله",
    role: "Google Review — Al-Noor, Dammam",
    roleAr: "تقييم جوجل — حي النور، الدمام",
    quote:
      "The best gym you can join. The place is spacious, everything is clean, and the equipment is constantly being renewed.",
    quoteAr:
      "أفضل نادٍ يمكنك الاشتراك فيه. المكان واسع وكل شيء نظيف والأجهزة يتم تجديدها باستمرار.",
    image: {
      src: "/images/powergym/members/04-casual.jpg",
      width: 600,
      height: 800,
      objectPosition: "50% 20%",
    },
  },
  {
    id: "algnerar",
    name: "Algnerar",
    nameAr: "Algnerar",
    role: "Google Review — Al-Noor, Dammam",
    roleAr: "تقييم جوجل — حي النور، الدمام",
    quote:
      "A complete place with all the equipment, pool, jacuzzi, steam, and coaches beside you 24 hours. Best of all, the gym is open 24 hours.",
    quoteAr:
      "مكان متكامل بكل الأجهزة والمسبح والجاكوزي والبخار، والمدربون بجانبك طوال الوقت. والأجمل أن النادي مفتوح 24 ساعة.",
    image: {
      src: "/images/powergym/members/05-hoodie.jpg",
      width: 600,
      height: 800,
      objectPosition: "50% 20%",
    },
  },
  {
    id: "ahmad",
    name: "Ahmad",
    nameAr: "أحمد",
    role: "Google Review — Al-Thuqba, Al Khobar",
    roleAr: "تقييم جوجل — الثقبة، الخبر",
    quote:
      "A very special experience. Modern, varied equipment, cooperative trainers who care about details, excellent cleanliness and a motivating atmosphere.",
    quoteAr:
      "تجربة مميزة جداً. أجهزة حديثة ومتنوعة ومدربون متعاونون يهتمون بالتفاصيل، نظافة ممتازة وأجواء محفّزة للتمرين.",
    image: {
      src: "/images/powergym/members/06-glasses.jpg",
      width: 600,
      height: 800,
      objectPosition: "50% 20%",
    },
  },
  {
    id: "ggf",
    name: "GGF",
    nameAr: "GGF",
    role: "Google Review — Al-Thuqba, Al Khobar",
    roleAr: "تقييم جوجل — الثقبة، الخبر",
    quote:
      "An excellent gym. Lots of equipment, high cleanliness, large space and great prices, especially the annual membership offers.",
    quoteAr:
      "نادٍ ممتاز، أجهزة كثيرة، نظافة عالية، مساحة واسعة وأسعار رائعة، خاصة عروض الاشتراك السنوي.",
    image: {
      src: "/images/powergym/members/07-mature-shemagh.jpg",
      width: 600,
      height: 800,
      objectPosition: "50% 20%",
    },
  },
  {
    id: "iapple-store",
    name: "iapple store",
    nameAr: "iapple store",
    role: "Google Review — Al-Hyper, Al-Ahsa",
    roleAr: "تقييم جوجل — الهايبر، الأحساء",
    quote:
      "An excellent gym, I recommend it to everyone. Lots of equipment and great coaches. In two months I lost weight, got fitter and my belly disappeared. Thank you, Power Gym.",
    quoteAr:
      "نادٍ ممتاز أنصح به الجميع، أجهزة كثيرة ومدربون رائعون. خلال شهرين نزلت في الوزن وزادت لياقتي واختفى الكرش. شكراً باور جيم.",
    image: {
      src: "/images/powergym/members/08-gym-bag.jpg",
      width: 600,
      height: 800,
      objectPosition: "50% 20%",
    },
  },
  {
    id: "u-review",
    name: "U",
    nameAr: "U",
    role: "Google Review — Al-Hyper, Al-Ahsa",
    roleAr: "تقييم جوجل — الهايبر، الأحساء",
    quote:
      "An exceptional experience. The gym is huge with a great variety of machines for the same muscle. Excellent, clean facilities with pool, hot and cold jacuzzi and steam room.",
    quoteAr:
      "تجربة استثنائية. الصالة ضخمة وفيها تنوع كبير في أجهزة العضلة الواحدة، والمرافق ممتازة ونظيفة مع مسبح وجاكوزي حار وبارد وغرفة بخار.",
    image: {
      src: "/images/powergym/members/09-dark-thobe.jpg",
      width: 600,
      height: 800,
      objectPosition: "50% 20%",
    },
  },
  {
    id: "montsser-hssan",
    name: "Montsser Hssan",
    nameAr: "منتصر حسان",
    role: "Google Review — Al-Hyper, Al-Ahsa",
    roleAr: "تقييم جوجل — الهايبر، الأحساء",
    quote:
      "A professional-level sports club, trainers at the highest level of commitment and guidance, and the cleanliness is outstanding.",
    quoteAr:
      "نادٍ رياضي بمستوى احترافي، ومدربون على أعلى درجة من الالتزام والتوجيه، والنظافة ممتازة للغاية.",
    image: {
      src: "/images/powergym/members/10-athletic-young.jpg",
      width: 600,
      height: 800,
      objectPosition: "50% 20%",
    },
  },
];

function StarIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="var(--color-yellow)"
      aria-hidden="true"
    >
      <path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.34L12 17.04l-5.7 2.99 1.09-6.34L2.78 9.2l6.37-.93L12 2.5z" />
    </svg>
  );
}

function TestimonialCard({
  item,
  isAr,
}: {
  item: TestimonialItem;
  isAr: boolean;
}) {
  const displayName = isAr ? item.nameAr : item.name;
  const displayRole = isAr ? item.roleAr : item.role;
  const displayQuote = isAr ? item.quoteAr : item.quote;

  return (
    <article className={styles.card} dir={isAr ? "rtl" : "ltr"} data-sk-focus="items">
      <div className={styles.photoCol} data-sk-focus="media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.image.src}
          alt={displayName}
          className={styles.portraitImg}
          style={
            item.image.objectPosition
              ? { objectPosition: item.image.objectPosition }
              : undefined
          }
        />
      </div>

      <div className={styles.bodyCol}>
        <span className={styles.quoteWatermark} aria-hidden="true">
          &ldquo;
        </span>
        <div className={styles.topContent}>
          <div
            className={styles.starsRow}
            role="img"
            aria-label={isAr ? "5 من 5 نجوم" : "5 out of 5 stars"}
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon key={i} />
            ))}
          </div>
          <p className={styles.quoteText}>{displayQuote}</p>
        </div>

        <div className={styles.authorBlock}>
          <p className={styles.authorName}>{displayName}</p>
          <p className={styles.authorRole}>{displayRole}</p>
        </div>
      </div>
    </article>
  );
}

interface TestimonialsData {
  heading?: string;
  bgImage?: string;
  testimonials?: Array<{
    name?: string;
    role?: string;
    quote?: string;
    avatar?: string;
  }>;
}

const str = (v: unknown) => (typeof v === "string" && v.trim() !== "" ? v : undefined);

export function TestimonialsSection() {
  const { isAr, t } = useLanguage();
  const sec = useSectionData<TestimonialsData>();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });
  const prefersReduced = useReducedMotion();
  const externalMotion = useIsExternalMotion();
  const skipEntrance = Boolean(prefersReduced || externalMotion);

  const headingText = str(sec.heading) ?? t("آراء أعضائنا", "WHAT PEOPLE SAY");
  const bgImg = str(sec.bgImage) ?? "/images/powergym/carousel/slide-3.jpg";

  const baseList: TestimonialItem[] =
    Array.isArray(sec.testimonials) && sec.testimonials.length > 0
      ? sec.testimonials.map((item, idx) => {
          const name = str(item.name) ?? `Member ${idx + 1}`;
          const role = str(item.role) ?? "Verified Member";
          const quote = str(item.quote) ?? "Great facility and training environment.";
          return {
            id: `review-custom-${idx}`,
            name,
            nameAr: name,
            role,
            roleAr: role,
            quote,
            quoteAr: quote,
            image: {
              src: str(item.avatar) ?? "/images/powergym/members/01-shemagh.jpg",
              width: 600,
              height: 800,
              objectPosition: "50% 20%",
            },
          };
        })
      : TESTIMONIALS;

  const items = prefersReduced ? baseList : [...baseList, ...baseList];

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      data-section="testimonials"
      aria-label={headingText}
    >
      <div className={styles.bgMedia} data-sk-focus="media" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={bgImg}
          alt=""
          className={styles.bgImg}
        />
      </div>
      <div className={styles.overlay} data-sk-focus="media" aria-hidden="true" />

      <motion.h3
        className={styles.heading}
        data-sk-focus="text"
        initial={skipEntrance ? false : { opacity: 0, y: 24 }}
        animate={inView || skipEntrance ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={skipEntrance ? { duration: 0 } : { type: "spring", stiffness: 100, damping: 30, delay: 0.1 }}
      >
        <AnimatedWords key={headingText} text={headingText} startDelay={60} stepMs={60} />
      </motion.h3>

      <div className={styles.marqueeOuter} dir="ltr">
        <div
          className={`${styles.marqueeTrack} ${
            prefersReduced ? styles.marqueeTrackStatic : ""
          }`}
        >
          {items.map((item, idx) => (
            <div key={`${item.id}-${idx}`} className={styles.cardSlot}>
              <TestimonialCard item={item} isAr={isAr} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
