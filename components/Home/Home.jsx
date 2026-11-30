import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import VideoPlayer from "../VideoPlayer";
import { searchParamsUrl } from "../searchParams";
import { fontVars } from "../Redesign/fonts";
import useReveal from "../Redesign/useReveal";
import styles from "./home.styles.module.scss";

/* ------------------------------------------------------------------ */
/* Content (unchanged copy from the previous homepage)                 */
/* ------------------------------------------------------------------ */

const HERO_WORDS = ["Your", "#1", "Source", "for"];
const HERO_ACCENT = ["Branded", "and", "Generic", "Medication"];

const trustBadges = ["Pure Quality", "Safe", "Regulated", "Consistent Results"];

const categories = [
  { title: "Erectile Dysfunction", img: "/assets/homepage/card/card1.png", soon: false },
  { title: "Custom Medication", img: "/assets/homepage/card/card2.png", soon: true },
  { title: "Men's Hair Loss", img: "/assets/homepage/card/card3.png", soon: true },
  { title: "Testosterone", img: "/assets/homepage/card/card4.png", soon: true },
  { title: "Weight Loss", img: "/assets/homepage/card/card5.png", soon: true },
];

const stats = [
  { value: 90, suffix: "%", prefix: "up to ", label: "Savings with Pure Blue generics vs brand-name" },
  { value: 100, suffix: "%", label: "Online healthcare system" },
  { value: 24, suffix: "h", prefix: "≤ ", label: "Physician feedback, often within minutes" },
  { value: 12, suffix: "-mo", label: "Ongoing care with every plan" },
];

const exploreCards = [
  {
    title: "Erectile Dysfunction",
    imageUrl: "/assets/homepage/card2/card1.png",
    text: "Get premium, FDA-approved, US-made E.D. medication from the comfort of your home! Save up to 90% with Pure Blue Generic Viagra and Cialis that feature the same potency and effectiveness vs their brand-name counterparts.",
  },
  {
    title: "Men’s Hair Loss",
    imageUrl: "/assets/homepage/card2/card2.png",
    text: "Get premium at-home treatment medication for men’s hair loss! Pure Blue offers advanced FDA-approved treatments that target the root cause of men’s hair loss.",
  },
  {
    title: "Testosterone",
    imageUrl: "/assets/homepage/card2/card3.png",
    text: "Revitalize your testosterone levels safely with Pure Blue’s advanced testosterone treatments! Pure Blue offers treatments to naturally boost your testosterone levels, without the common side effects of anabolic steroids.",
  },
  {
    title: "Custom Treatments",
    imageUrl: "/assets/homepage/card2/card4.png",
    text: "Pure Blue offers advanced Fixed-Dose Combination (FDC) medications, developed exclusively for Pure Blue customers, to target multiple pathways, yielding superior performance and results.",
  },
];

const treatments = [
  { title: "Erectile dysfunction", text: "Trouble getting hard?", img: "/assets/homepage/card3/card1.png", proceed: true },
  { title: "Custom Medication", text: "Need more powerful customized treatment?", img: "/assets/homepage/card3/card2.png", proceed: false },
  { title: "Men's Hair Loss", text: "Losing or thinning hair?", img: "/assets/homepage/card3/card3.png", proceed: false },
];

const steps = [
  { n: "01", title: "Tell us what you need", text: "Complete a short online health evaluation. Your free online visit starts here." },
  { n: "02", title: "A US-licensed physician reviews", text: "Expect feedback within minutes, and up to 24 hours at the latest. No live audio or video call required." },
  { n: "03", title: "Delivered discreetly", text: "Your medication ships from a US-based pharmacy, free and rushed, in a discreet package." },
];

const features = [
  "100% Online Healthcare System",
  "US-licensed healthcare professionals",
  "FDA-approved treatments and medication",
  "US-based pharmacy",
  "FREE Online Consultations – Get Results FAST!",
  "Free Rushed Shipping – Discreet Packages",
  "12-month ongoing care",
];

const products = [
  { name: "Generic Viagra", description: "(Sildenafil Citrate)", imageUrl: "/assets/Generic Viagra.png", comingSoon: false, redirectUrl: "/transition-page" },
  { name: "Generic Cialis", description: "(Tadalafil)", imageUrl: "/assets/Generic Cialis.png", comingSoon: false, redirectUrl: "/transition-page" },
  { name: "Alpha Protocol", description: "Testosterone Enhancement", imageUrl: "/assets/Alpha Protocol.png", comingSoon: true },
  { name: "Shred Protocol", description: "Testosterone Enhancement", imageUrl: "/assets/Shred Protocol.png", comingSoon: true },
  { name: "Finasteride", description: "Testosterone Enhancement", imageUrl: "/assets/Finasteride.png", comingSoon: true },
];

const services = ["Rx-only tablet", "FREE online consultation", "Discreet shipping", "Monthly refills"];

const faqs = [
  {
    question: "What’s the difference between using PureBlue and going to my local pharmacy?",
    answer: (
      <>
        <p>
          Traditionally, you need to obtain a prescription from a doctor, and you need to take your
          prescription to a local pharmacy in order to purchase your ED medication.
        </p>
        <p>
          With PureBlue, you have everything you need in one portal to purchase E.D. medication. We
          provide fast and easy access to a US-licensed physician who will evaluate your health status
          and treatment plan for FREE, and we ship your ED medication directly and discreetly from a
          US-based pharmacy, to your doorstep. Our process helps customers save valuable time and money,
          without compromising the quality and effectiveness of the treatment and medication.
        </p>
      </>
    ),
  },
  {
    question: "Is PureBlue safe?",
    answer:
      "Yes. All ED treatments are duly prescribed by US-licensed physicians. Our partner physicians, along with your complete and accurate online health evaluation form, will ensure that all ED treatments are safe, effective, and reliable. Make sure to provide accurate answers in the health evaluation form, including health conditions that you may presently have, to ensure the safety and effectiveness of the treatment/medication.",
  },
  {
    question: "Will I need to have an audio and/or video chat with my physician?",
    answer:
      "PureBlue’s online health evaluation form provides our US-licensed physician with the information they require to prescribe ED medication without a live audio or video call.",
  },
  {
    question: "How long does PureBlue take?",
    answer:
      "Once you have completed your health evaluation, you may expect to receive feedback within minutes, and up to 24 hours at the latest, considering the availability of US-licensed physicians and business hours on certain time zones. We assure you that once you have completed your health evaluation form, your form will be reviewed by a qualified US-licensed physician the soonest possible time.",
  },
  {
    question: "How long will my prescription last?",
    answer:
      "Unless otherwise stated, PureBlue prescriptions typically last for a year. You have the option to renew your prescription through PureBlue once it expires.",
  },
];

/* ------------------------------------------------------------------ */
/* Small helpers                                                       */
/* ------------------------------------------------------------------ */

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Check = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M3 7.2l2.6 2.6L11 4.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Search = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="7" cy="7" r="4.8" stroke="currentColor" strokeWidth="1.8" />
    <path d="M10.6 10.6L14 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

/** Counts up once when scrolled into view. Ease-out so it lands softly. */
function CountUp({ value, prefix = "", suffix = "" }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !("IntersectionObserver" in window)) return;
    setDisplay(0);
    let raf;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const duration = 1400;
        const tick = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 4);
          setDisplay(Math.round(value * eased));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref} className={styles.statValue}>
      {prefix && <small>{prefix}</small>}
      {display}
      <em>{suffix}</em>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const HomePage = () => {
  const router = useRouter();
  const rootRef = useRef(null);
  const heroRef = useRef(null);
  const heroArtRef = useRef(null);
  const videoRef = useRef(null);
  const railRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(null);

  useReveal(rootRef);

  const startVisit = () => router.push("transition-page");

  // Hero: pointer parallax on the floating bottles (fine pointers only).
  useEffect(() => {
    const hero = heroRef.current;
    const art = heroArtRef.current;
    if (!hero || !art || prefersReducedMotion()) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const layers = art.querySelectorAll("[data-depth]");
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = null;

    const loop = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      layers.forEach((layer) => {
        const d = parseFloat(layer.dataset.depth);
        layer.style.transform = `translate3d(${cx * d}px, ${cy * d}px, 0)`;
      });
      if (Math.abs(tx - cx) > 0.01 || Math.abs(ty - cy) > 0.01) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = null;
      }
    };
    const onMove = (e) => {
      const r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Video: the frame opens up from an inset capsule as it scrolls into view.
  useEffect(() => {
    const el = videoRef.current;
    if (!el || prefersReducedMotion()) return;
    let raf = null;
    const update = () => {
      raf = null;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the top enters the viewport, 1 when the frame is centred.
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.75)));
      const inv = 1 - p;
      el.style.clipPath = `inset(${(inv * 10).toFixed(2)}% ${(inv * 14).toFixed(2)}% round ${(24 + inv * 160).toFixed(0)}px)`;
      el.style.setProperty("--video-scale", (1.12 - p * 0.12).toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const scrollRail = (dir) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector("article");
    const step = card ? card.getBoundingClientRect().width + 16 : 280;
    rail.scrollBy({ left: dir * step, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return (
    <div ref={rootRef} className={`${styles.page} ${fontVars}`}>
      {/* ============================ HERO ============================ */}
      <section ref={heroRef} className={styles.hero}>
        <div className={styles.heroBackdrop} aria-hidden="true">
          <span className={`${styles.orb} ${styles.orbA}`} />
          <span className={`${styles.orb} ${styles.orbB}`} />
          <span className={`${styles.orb} ${styles.orbC}`} />
          <span className={styles.grain} />
        </div>

        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>
              <span className={styles.pulse} aria-hidden="true" />
              PureBlue Telehealth · Free online visit
            </p>
            <h1 className={styles.heroTitle} aria-label="Your #1 Source for Branded and Generic Medication">
              <span className={styles.line} aria-hidden="true">
                {HERO_WORDS.map((w, i) => (
                  <span className={styles.wordMask} key={w}>
                    <span className={styles.word} style={{ "--i": i }}>{w}</span>
                  </span>
                ))}
              </span>
              <span className={`${styles.line} ${styles.accentLine}`} aria-hidden="true">
                {HERO_ACCENT.map((w, i) => (
                  <span className={styles.wordMask} key={w}>
                    <span className={styles.word} style={{ "--i": i + HERO_WORDS.length }}>{w}</span>
                  </span>
                ))}
              </span>
            </h1>
            <p className={styles.heroLead}>
              Your free online visit starts here. Tell us what we can help you with.
            </p>
            <div className={styles.heroActions}>
              <button type="button" className={styles.btnPrimary} onClick={startVisit}>
                <Search />
                <span>Find my treatment</span>
                <span className={styles.btnArrow}><Arrow /></span>
              </button>
              <a href="#how-it-works" className={styles.btnGhost}>How it works</a>
            </div>
            <ul className={styles.trust}>
              {trustBadges.map((b, i) => (
                <li key={b} style={{ "--i": i }}>
                  <Check />
                  {b}
                </li>
              ))}
            </ul>
          </div>

          <div ref={heroArtRef} className={styles.heroArt} aria-hidden="true">
            <div className={styles.ring} />
            <div className={`${styles.ring} ${styles.ringOuter}`} />
            <div className={styles.orbit}>
              <span className={styles.capsule} />
              <span className={`${styles.capsule} ${styles.capsuleB}`} />
              <span className={`${styles.capsule} ${styles.capsuleC}`} />
            </div>
            <div className={styles.bottleLayer} data-depth="10">
              <img className={`${styles.bottle} ${styles.bottleBack}`} src="/assets/redesign/tadalafil-bottle.webp" alt="" />
            </div>
            <div className={styles.bottleLayer} data-depth="22">
              <img className={`${styles.bottle} ${styles.bottleFront}`} src="/assets/redesign/sildenafil-bottle.webp" alt="" />
            </div>
            <div className={styles.glassCard} data-depth="34">
              <span className={styles.glassDot} />
              <div>
                <strong>Physician reviewed</strong>
                <small>US-licensed · FDA-approved</small>
              </div>
            </div>
            <div className={`${styles.glassCard} ${styles.glassCardB}`} data-depth="-18">
              <strong>Save up to 90%</strong>
              <small>vs brand-name</small>
            </div>
          </div>
        </div>
      </section>

      {/* ========================= CATEGORIES ========================= */}
      <section className={styles.categories}>
        <div className={styles.container}>
          <div className={styles.sectionHead} data-reveal>
            <p className={styles.kicker}>What can we help you with?</p>
            <h2>Choose a category to begin.</h2>
          </div>
          <div className={styles.categoryGrid}>
            {categories.map((c, i) => {
              const Tag = c.soon ? "div" : "button";
              return (
                <Tag
                  key={c.title}
                  type={c.soon ? undefined : "button"}
                  className={`${styles.categoryCard} ${c.soon ? styles.isSoon : ""}`}
                  onClick={c.soon ? undefined : startVisit}
                  data-reveal
                  style={{ "--d": `${Math.round(60 * Math.sqrt(i) * 1.4)}ms` }}
                >
                  <span className={styles.categoryImg}>
                    <img src={c.img} alt="" loading="lazy" />
                  </span>
                  <span className={styles.categoryTitle}>{c.title}</span>
                  {c.soon ? (
                    <span className={styles.soonTag}>Coming soon</span>
                  ) : (
                    <span className={styles.goTag}>
                      Start <Arrow />
                    </span>
                  )}
                </Tag>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================ STATS =========================== */}
      <section className={styles.stats}>
        <div className={`${styles.container} ${styles.statGrid}`}>
          {stats.map((s, i) => (
            <div key={s.label} className={styles.stat} data-reveal style={{ "--d": `${i * 70}ms` }}>
              <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} />
              <p>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================ VIDEO =========================== */}
      <section className={styles.videoSection}>
        <div ref={videoRef} className={styles.videoFrame}>
          <div className={styles.videoInner}>
            <VideoPlayer src="/assets/home-vid.mp4" />
          </div>
        </div>
      </section>

      {/* =========================== EXPLORE ========================== */}
      <section className={styles.explore}>
        <div className={styles.container}>
          <div className={styles.exploreHead}>
            <h2 data-reveal>
              <span className={styles.brandWord}>PureBlue</span> makes men&apos;s health simpler,
              more convenient, and affordable.
            </h2>
            <button type="button" className={styles.btnDark} onClick={startVisit} data-reveal style={{ "--d": "120ms" }}>
              <Search />
              <span>Explore treatments</span>
            </button>
          </div>
          <div className={styles.exploreGrid}>
            {exploreCards.map((c, i) => (
              <article key={c.title} className={styles.exploreCard} data-reveal style={{ "--d": `${(i % 2) * 90}ms` }}>
                <div className={styles.exploreImg}>
                  <img src={c.imageUrl} alt={c.title} loading="lazy" />
                </div>
                <div>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
                <span className={styles.exploreIndex}>0{i + 1}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ========================== TREATMENT ========================= */}
      <section className={styles.treatment}>
        <div className={styles.container}>
          <div className={styles.sectionHead} data-reveal>
            <p className={styles.kicker}>Personalized care</p>
            <h2>
              Personalized treatment plans from <span className={styles.underline}>board-certified physicians</span>
            </h2>
          </div>
          <div className={styles.treatmentGrid}>
            {treatments.map((t, i) => (
              <article
                key={t.title}
                className={`${styles.treatmentCard} ${t.proceed ? "" : styles.isSoon}`}
                data-reveal
                style={{ "--d": `${[0, 80, 140][i]}ms` }}
              >
                <img src={t.img} alt={t.title} loading="lazy" />
                <span className={styles.treatmentTag}>{t.title}</span>
                <div className={styles.treatmentBody}>
                  <p>{t.text}</p>
                  <button
                    type="button"
                    className={t.proceed ? styles.btnPrimarySm : styles.btnSoon}
                    onClick={() => {
                      if (t.proceed) startVisit();
                    }}
                    disabled={!t.proceed}
                  >
                    {t.proceed ? "Get Started" : "Coming Soon"}
                    {t.proceed && <Arrow />}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= HOW IT WORKS ======================= */}
      <section id="how-it-works" className={styles.steps}>
        <div className={styles.container}>
          <div className={styles.sectionHead} data-reveal>
            <p className={styles.kicker}>How it works</p>
            <h2>From online visit to your door.</h2>
          </div>
          <ol className={styles.stepList} data-reveal>
            <span className={styles.stepTrack} aria-hidden="true">
              <span className={styles.stepFill} />
            </span>
            {steps.map((s, i) => (
              <li key={s.n} style={{ "--i": i }}>
                <span className={styles.stepDot}>{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============================ HEALTH ========================== */}
      <section className={styles.health}>
        <div className={styles.container}>
          <div className={styles.healthGrid}>
            <div className={styles.healthVisual} data-reveal>
              <img src="/assets/homepage/health/card.png" alt="Hand holding pills" loading="lazy" />
              <span className={styles.healthBadge}>
                <strong>Rx</strong>
                <small>US-based pharmacy</small>
              </span>
            </div>
            <div className={styles.healthCopy}>
              <p className={styles.kicker} data-reveal>Real Solutions Made Simple</p>
              <h2 data-reveal style={{ "--d": "60ms" }}>Your Prescription Needs, now 100% Online</h2>
              <h3 data-reveal style={{ "--d": "100ms" }}>
                Pure Blue makes men’s health simple, convenient, and affordable. The world’s most ingenious
                healthcare system is now at your fingertips.
              </h3>
              <ul className={styles.featureList} data-reveal style={{ "--d": "140ms" }}>
                {features.map((f, i) => (
                  <li key={f} style={{ "--i": i }}>
                    <span className={styles.featureTick}>
                      <Check />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <div className={styles.heroActions} data-reveal style={{ "--d": "200ms" }}>
                <button type="button" className={styles.btnDark} onClick={startVisit}>
                  Find my treatment
                </button>
                <button type="button" className={styles.btnOutline} onClick={startVisit}>
                  Learn more
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================== POPULAR ========================== */}
      <section className={styles.popular}>
        <div className={styles.container}>
          <div className={styles.popularHead}>
            <div data-reveal>
              <p className={styles.kicker}>Most requested</p>
              <h2>Popular</h2>
            </div>
            <div className={styles.railControls}>
              <button type="button" aria-label="Previous products" onClick={() => scrollRail(-1)}>
                <span style={{ transform: "scaleX(-1)", display: "inline-flex" }}><Arrow /></span>
              </button>
              <button type="button" aria-label="Next products" onClick={() => scrollRail(1)}>
                <Arrow />
              </button>
            </div>
          </div>
        </div>
        <div ref={railRef} className={styles.rail}>
          {products.map((p, i) => (
            <article
              key={p.name}
              className={`${styles.productCard} ${p.comingSoon ? styles.isSoon : ""}`}
              data-reveal
              style={{ "--d": `${Math.min(i, 3) * 70}ms` }}
            >
              <header>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <span className={styles.stars} aria-label="Rated 5 out of 5">★★★★★</span>
              </header>
              <div className={styles.productImg}>
                <span className={styles.productGlow} aria-hidden="true" />
                <img src={p.imageUrl} alt={p.name} loading="lazy" />
              </div>
              <h6 className={styles.safety}>Important safety info</h6>
              <div className={styles.productActions}>
                <button
                  type="button"
                  className={styles.btnPrimarySm}
                  disabled={p.comingSoon}
                  onClick={startVisit}
                >
                  {p.comingSoon ? "Coming Soon" : "Get started"}
                </button>
                <button
                  type="button"
                  className={styles.btnOutlineSm}
                  disabled={p.comingSoon}
                  onClick={() => router.push(p.redirectUrl + searchParamsUrl())}
                >
                  {p.comingSoon ? "Coming Soon" : "Learn more"}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ========================== SERVICE =========================== */}
      <section className={styles.marquee} aria-label="Included with every plan">
        <div className={styles.marqueeTrack}>
          {[0, 1, 2].map((dup) => (
            <ul key={dup} aria-hidden={dup > 0 ? "true" : undefined}>
              {services.map((s) => (
                <li key={s}>
                  <span className={styles.marqueePill} aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* ============================= FAQ ============================ */}
      <section className={styles.faq}>
        <div className={`${styles.container} ${styles.faqGrid}`}>
          <div className={styles.faqHead} data-reveal>
            <p className={styles.kicker}>Get instant answers</p>
            <h2>Frequently asked questions</h2>
          </div>
          <div className={styles.faqList}>
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div
                  key={f.question}
                  className={`${styles.faqItem} ${open ? styles.faqOpen : ""}`}
                  data-reveal
                  style={{ "--d": `${i * 50}ms` }}
                >
                  <button
                    type="button"
                    className={styles.faqQ}
                    aria-expanded={open}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpenFaq(open ? null : i)}
                  >
                    <span>{f.question}</span>
                    <span className={styles.faqIcon} aria-hidden="true" />
                  </button>
                  <div id={`faq-${i}`} className={styles.faqA} role="region">
                    <div>
                      <div className={styles.faqAInner}>
                        {typeof f.answer === "string" ? <p>{f.answer}</p> : f.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================== FINAL CTA ======================== */}
      <section className={styles.final}>
        <div className={styles.finalCard} data-reveal>
          <span className={`${styles.orb} ${styles.orbFinal}`} aria-hidden="true" />
          <img className={styles.finalBottle} src="/assets/redesign/tadalafil-bottle.webp" alt="" aria-hidden="true" loading="lazy" />
          <h2>
            <span>PureBlue</span> makes men’s health simpler, more convenient, and affordable.
          </h2>
          <button type="button" className={styles.btnLight} onClick={startVisit}>
            <Search />
            <span>Explore treatments</span>
            <span className={styles.btnArrow}><Arrow /></span>
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
