import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeroStickers } from './HeroStickers';

gsap.registerPlugin(ScrollTrigger);

interface ChapterItem {
  num: string;
  eyebrow: string;
  title: string;
  text: string;
}

const CHAPTER_DATA: ChapterItem[] = [
  {
    num: '01',
    eyebrow: 'The idea',
    title: 'It starts with a what if.',
    text: 'A business you’ve been thinking about. A portfolio you’re ready to share. A project that deserves its own home. You can picture it. Now it needs a website.',
  },
  {
    num: '02',
    eyebrow: 'Explore',
    title: 'Then something clicks.',
    text: 'You explore the collection. A layout catches your eye. A style feels right. Save a few favourites, look a little closer and find the template you can see your idea living in.',
  },
  {
    num: '03',
    eyebrow: 'Preview',
    title: 'Take it for a scroll.',
    text: 'Step inside the live demo. Move through the pages, try the interactions and imagine your own content in place. Check what’s included before you make it yours.',
  },
  {
    num: '04',
    eyebrow: 'It’s yours',
    title: 'Found the one? It’s yours.',
    text: 'Buy your template once and find the files waiting in Orders. Your Next.js project, Webflow version and setup guide are together, ready for the next part of the story.',
  },
  {
    num: '05',
    eyebrow: 'Set up',
    title: 'Make yourself at home.',
    text: 'Open the code in Next.js or start editing visually in Webflow. Choose the way you like to work, and let the setup guide help you find your feet.',
  },
  {
    num: '06',
    eyebrow: 'Customise',
    title: 'Now it feels like you.',
    text: 'Your words replace the placeholders. Your images tell the story. Colours and type bring your identity into every page. Little by little, the template becomes your website.',
  },
  {
    num: '07',
    eyebrow: 'Launch',
    title: 'Your story goes on.',
    text: 'Finish the details and get ready to share your site. When the next idea comes along, your licence covers more personal and client projects. Your files stay in Orders, ready when you need them.',
  },
];

const HERO_LABELS = [
  { slot: 14, text: 'Idea' },
  { slot: 15, text: 'Explore' },
  { slot: 1, text: 'Make it yours' },
  { slot: 2, text: 'Launch' },
];

export const HeroSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeChapter = CHAPTER_DATA[activeIndex];

  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const heroCapsuleRef = useRef<HTMLSpanElement>(null);
  const morphPillRef = useRef<HTMLDivElement>(null);
  const dialContainerRef = useRef<HTMLDivElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const handRef = useRef<HTMLDivElement>(null);
  const storyContentRef = useRef<HTMLDivElement>(null);
  const storyMetaRef = useRef<HTMLDivElement>(null);
  const bulletTargetRef = useRef<HTMLSpanElement>(null);

  const chapterTabRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Generate 80 dial tick marks at 4.5deg intervals
  const ticks = React.useMemo(() => {
    const list: { deg: number; width: number; height: number; type: 'major' | 'medium' | 'minor' }[] = [];
    for (let i = 0; i < 80; i++) {
      const deg = i * 4.5;
      if (deg === 0) {
        list.push({ deg, width: 36, height: 3, type: 'major' });
      } else if (deg % 22.5 === 0) {
        list.push({ deg, width: 22, height: 3, type: 'medium' });
      } else {
        list.push({ deg, width: 10, height: 1.5, type: 'minor' });
      }
    }
    return list;
  }, []);

  const scrollToChapter = (chapterIdx: number) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const sectionTop = rect.top + scrollTop;
    const totalScroll = rect.height - window.innerHeight;

    // Progress mapping:
    // Chapter 0 is reached at ~0.25 progress, Chapter 6 at ~0.95 progress
    const progress = 0.25 + (chapterIdx / 6) * 0.7;
    window.scrollTo({
      top: sectionTop + totalScroll * progress,
      behavior: 'smooth',
    });
  };

  const handleScrollDown = () => {
    scrollToChapter(0);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      const sticky = stickyRef.current;
      const dial = dialContainerRef.current;
      const wheel = wheelRef.current;
      const hero = heroContentRef.current;
      const capsule = heroCapsuleRef.current;
      const pill = morphPillRef.current;
      const content = storyContentRef.current;
      const meta = storyMetaRef.current;

      if (!section || !sticky || !dial || !wheel || !hero) return;

      const slotObj = { slot: 4 };

      const onUpdate = () => {
        const dialRotation = (Number(gsap.getProperty(dial, 'rotation')) || 0);
        // Rotate the wheel to align active slot:
        gsap.set(wheel, {
          rotate: -(22.5 * slotObj.slot) - dialRotation,
        });

        // Update opacity of chapter tabs on the wheel:
        chapterTabRefs.current.forEach((el, t) => {
          if (!el) return;
          const dist = Math.min(Math.abs((t + 5) - slotObj.slot), 3);
          gsap.set(el, { opacity: 1 - 0.25 * dist });
        });

        // Calculate active chapter index:
        const currentActive = Math.min(Math.max(0, Math.round(slotObj.slot - 5)), CHAPTER_DATA.length - 1);
        setActiveIndex(currentActive);
      };

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        onUpdate,
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.2,
          invalidateOnRefresh: true,
        },
      });

      // 1. Initial State: Set initial visibility
      gsap.set(hero, { y: 0, opacity: 1, autoAlpha: 1 });
      gsap.set('.hero-sticker', { y: 0, opacity: 1, autoAlpha: 1 });
      gsap.set('.dial-label', { opacity: 0.45, autoAlpha: 1 });

      if (capsule && pill && sticky) {
        const getCapsulePos = () => {
          const stickyRect = sticky.getBoundingClientRect();
          const capRect = capsule.getBoundingClientRect();
          return {
            x: capRect.left - stickyRect.left,
            y: capRect.top - stickyRect.top,
            width: capRect.width,
            height: capRect.height,
          };
        };

        const pos = getCapsulePos();
        gsap.set(pill, {
          x: pos.x,
          y: pos.y,
          width: pos.width,
          height: pos.height,
          borderRadius: pos.height / 2,
          opacity: 0,
          autoAlpha: 0,
        });

        // Pill morphs and translates to bullet position on forward scroll, fades back on reverse
        tl.fromTo(
          pill,
          {
            x: pos.x,
            y: pos.y,
            width: pos.width,
            height: pos.height,
            borderRadius: pos.height / 2,
            opacity: 0,
            autoAlpha: 0,
          },
          {
            x: () => window.innerWidth * 0.50,
            y: () => window.innerHeight * 0.47 - 35,
            width: 16,
            height: 16,
            borderRadius: 8,
            opacity: 1,
            autoAlpha: 1,
            duration: 0.8,
            ease: 'power2.inOut',
          },
          0
        );
      }

      // 2. Hero typography and stickers scroll exit & reverse entrance
      tl.fromTo(
        hero,
        {
          y: 0,
          opacity: 1,
          autoAlpha: 1,
        },
        {
          y: -120,
          opacity: 0,
          autoAlpha: 0,
          duration: 0.55,
          ease: 'power2.inOut',
        },
        0
      );

      tl.fromTo(
        '.hero-sticker',
        {
          y: 0,
          rotation: (idx: number) => (idx % 2 ? 8 : -8),
          opacity: 1,
          autoAlpha: 1,
        },
        {
          y: () => -(0.7 * window.innerHeight),
          rotation: (idx: number) => (idx % 2 ? 24 : -24),
          opacity: 0,
          autoAlpha: 0,
          duration: 0.5,
          stagger: 0.04,
          ease: 'power2.in',
        },
        0
      );

      // 3. Dial Ring Motion: from bottom center (50vw, 130vh) to left side (36vw - 62vh, 50vh)
      tl.fromTo(
        dial,
        {
          x: () => window.innerWidth / 2,
          y: () => 1.3 * window.innerHeight,
          rotate: -90,
          '--counter': '90',
        },
        {
          x: () => 0.36 * window.innerWidth - 0.62 * window.innerHeight,
          y: () => window.innerHeight / 2,
          rotate: 0,
          '--counter': '0',
          duration: 0.75,
          ease: 'power2.inOut',
        },
        0.25
      );

      // Labels on dial fade out forward, fade back in on reverse
      tl.fromTo(
        '.dial-label',
        { opacity: 0.45, autoAlpha: 1 },
        { opacity: 0, autoAlpha: 0, duration: 0.25, ease: 'power1.inOut' },
        0.2
      );

      // 4. Reveal Chapter Cards and Stepper
      if (content) {
        tl.set(content, { autoAlpha: 1 }, 0.8);
      }

      if (meta) {
        tl.fromTo(
          meta,
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 0.3, ease: 'power2.out' },
          0.75
        );
      }

      // 5. Progress through Chapters 01 to 07
      const totalSteps = CHAPTER_DATA.length;
      const chapterProgressDuration = (6.5 / totalSteps) * (totalSteps - 1);

      tl.to(slotObj, { slot: 5, duration: 0.8, ease: 'none' }, 0);
      tl.to(slotObj, { slot: totalSteps + 4, duration: chapterProgressDuration, ease: 'none' }, 0.8);

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[500vh] text-white select-none"
    >
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen overflow-hidden bg-[#09090b]"
      >
        {/* Subtle Radial Dot Grid Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-75"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255, 255, 255, 0.12) 0.5px, transparent 0.95px)',
            backgroundSize: '6.4px 6.4px',
          }}
        />

        {/* Morphing Purple Capsule between "idea" and Chapter Bullet */}
        <div
          ref={morphPillRef}
          data-hero-pill="true"
          className="pointer-events-none absolute left-0 top-0 z-20 rounded-full bg-primary opacity-0"
          style={{ willChange: 'transform, width, height, border-radius' }}
        />

        {/* Floating Mascot Stickers (Orange Window, Lightbulb, Stars, Badge) */}
        <HeroStickers />

        {/* ========================================================= */}
        {/* HERO CENTER TYPOGRAPHY & CALL TO ACTION */}
        {/* ========================================================= */}
        <div
          ref={heroContentRef}
          className="story-hero absolute inset-x-0 top-[22vh] z-20 text-center px-6"
        >
          {/* Eyebrow */}
          <p className="hero-eyebrow font-mono text-xs uppercase tracking-widest text-white/50">
            NiceCrate · Website templates for what comes next
          </p>

          {/* Main Headline */}
          <h1 className="hero-title mx-auto mt-5 max-w-4xl text-5xl md:text-8xl font-light tracking-tight text-white leading-[1.08]">
            From an{' '}
            <span
              ref={heroCapsuleRef}
              data-capsule="true"
              className="relative z-10 inline-block px-8 py-2 pr-10 text-white rounded-full bg-primary shadow-sm"
            >
              idea
            </span>{' '}
            <br />
            to <span className="text-[#666BFF]">your website.</span>
          </h1>

          {/* Subtitle */}
          <p className="hero-sub mx-auto mt-6 max-w-xl px-5 text-balance text-white/65 text-base md:text-lg leading-relaxed font-sans">
            You bring the idea. We give you a place to start. Explore website templates built in Next.js and Webflow, then turn one into something that feels like you.
          </p>

          {/* Scroll Down Button */}
          <button
            type="button"
            onClick={handleScrollDown}
            className="mt-8 inline-block rounded-full bg-primary px-6 py-2.5 font-mono text-xs uppercase tracking-wider text-white shadow-md hover:scale-105 active:scale-95 transition-transform duration-300 cursor-pointer"
          >
            Scroll
          </button>
        </div>

        {/* ========================================================= */}
        {/* THE GIANT DIAL GAUGE & CHAPTER WHEEL */}
        {/* ========================================================= */}
        <div
          ref={dialContainerRef}
          data-hero-ring="true"
          className="absolute left-0 top-0 size-0 select-none pointer-events-none"
          style={{
            transform: 'translate(50vw, 130vh) rotate(-90deg)',
            '--counter': '90',
          } as React.CSSProperties}
        >
          {/* Wheel of Diameter 124vh (Radius 62vh) */}
          <div
            ref={wheelRef}
            className="absolute left-[-62vh] top-[-62vh] size-[124vh] rounded-full border-4 border-white/15 pointer-events-auto"
          >
            {/* Concentric Dashed Orbit Track */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/15"
              style={{ width: 'calc(62vh * 1.64)', height: 'calc(62vh * 1.64)' }}
            />

            {/* 80 Tick Marks around the Wheel */}
            {ticks.map((t) => (
              <div
                key={t.deg}
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 size-0"
                style={{ rotate: `${t.deg}deg` }}
              >
                <span
                  className={`absolute rounded-full transition-[background-color,width,left] duration-300 ${
                    t.type === 'major'
                      ? 'bg-[#666BFF]'
                      : t.type === 'medium'
                      ? 'bg-white/45'
                      : 'bg-white/20'
                  }`}
                  style={{
                    left: `calc(62vh - 4px - ${t.width}px)`,
                    width: `${t.width}px`,
                    height: `${t.height}px`,
                    top: `-${t.height / 2}px`,
                  }}
                />
              </div>
            ))}

            {/* Initial Hero Mode Labels: Idea, Explore, Make it yours, Launch */}
            {HERO_LABELS.map((lbl) => (
              <div
                key={lbl.text}
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 size-0"
                style={{ rotate: `${lbl.slot * 22.5}deg` }}
              >
                <span
                  className="dial-label absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-mono text-xs uppercase tracking-widest text-white/45 select-none"
                  style={{ left: 'calc(62vh - 62px)', rotate: '90deg' }}
                >
                  {lbl.text}
                </span>
              </div>
            ))}

            {/* 7 Chapter Tabs on the Dial Perimeter */}
            {CHAPTER_DATA.map((ch, idx) => {
              const deg = 22.5 * (idx + 5);
              const isActive = activeIndex === idx;

              return (
                <div
                  key={ch.num}
                  className="absolute left-1/2 top-1/2 size-0 cursor-pointer"
                  style={{ rotate: `${deg}deg` }}
                  onClick={() => scrollToChapter(idx)}
                >
                  <span
                    ref={(el) => { chapterTabRefs.current[idx] = el; }}
                    className={`absolute left-[calc(62vh+72px)] -translate-x-1/2 -translate-y-1/2 rounded-xl bg-[#666BFF] px-4 py-2 font-mono text-lg font-bold text-white shadow-md transition-[scale,opacity] duration-300 select-none ${
                      isActive ? 'scale-125' : 'scale-100 opacity-60 hover:opacity-100'
                    }`}
                    style={{ rotate: 'calc(var(--counter, 0) * 1deg)' }}
                  >
                    {ch.num}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Dial Needle Hand pointing horizontally at the chapters */}
          <div
            ref={handRef}
            data-hero-hand="true"
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 size-0"
          >
            <span className="absolute left-0 top-[-1px] h-0.5 w-[calc(62vh-64px)] rounded-full bg-gradient-to-r from-white/0 via-white/40 to-white" />
            <span className="absolute left-[calc(62vh-64px)] size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[#666BFF] bg-[#09090b]" />
          </div>
        </div>


        {/* STORY CHAPTER CARDS (RIGHT HALF) */}
        {/* ========================================================= */}
        <div
          ref={storyContentRef}
          className="story-content absolute left-[51%] right-[5vw] top-1/2 z-20 grid -translate-y-1/2 overflow-hidden opacity-0 pointer-events-none"
        >
          <div key={activeChapter.num} className="story-card">
            {/* Chapter Step Badge */}
            <div className="ml-8 mb-5 overflow-hidden">
              <p className="card-step font-mono text-xs uppercase tracking-widest text-white/60">
                <span className="mr-3 inline-block rounded-md bg-white px-2.5 py-0.5 text-black font-semibold">
                  Chapter {activeChapter.num}
                </span>
                <span className="font-semibold tracking-wider text-white/70">{activeChapter.eyebrow}</span>
              </p>
            </div>

            {/* Chapter Headline */}
            <div className="overflow-hidden pb-1">
              <h2 className="card-title text-4xl md:text-5xl font-light flex items-start gap-4 text-balance tracking-tight text-white">
                <span
                  ref={activeIndex === 0 ? bulletTargetRef : null}
                  className="mt-[0.38em] inline-block size-4 shrink-0 rounded-full"
                  aria-hidden="true"
                />
                <span>{activeChapter.title}</span>
              </h2>
            </div>

            {/* Chapter Body */}
            <div className="overflow-hidden mt-6 ml-8">
              <p className="card-desc max-w-lg text-white/70 text-base md:text-lg leading-relaxed font-sans">
                {activeChapter.text}
              </p>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* STORY META STEPPER (BOTTOM RIGHT) */}
        {/* ========================================================= */}
        <div
          ref={storyMetaRef}
          className="story-meta absolute bottom-[9vh] left-[51%] right-[5vw] z-20 flex items-center gap-6 pl-8 opacity-0"
        >
          {/* Stepper Steps 01 to 07 */}
          <ol className="flex items-center">
            {CHAPTER_DATA.map((ch, idx) => (
              <li key={ch.num} className="flex items-center">
                {idx > 0 && (
                  <span
                    className={`h-0.5 w-5 transition-colors duration-300 ${
                      idx <= activeIndex ? 'bg-white' : 'bg-white/15'
                    }`}
                  />
                )}
                <button
                  type="button"
                  onClick={() => scrollToChapter(idx)}
                  className={`grid size-8 place-items-center rounded-lg border-2 font-mono text-xs transition-all duration-300 cursor-pointer ${
                    idx === activeIndex
                      ? 'scale-115 border-[#666BFF] bg-[#666BFF] text-white font-bold shadow-sm'
                      : idx < activeIndex
                      ? 'border-white bg-white text-black'
                      : 'border-white/15 text-white/40 hover:border-white/40'
                  }`}
                >
                  {ch.num}
                </button>
              </li>
            ))}
          </ol>

          {/* Up Next Text */}
          <p className="font-mono text-xs uppercase tracking-widest text-white/45">
            {activeIndex < CHAPTER_DATA.length - 1 ? (
              <>
                Up next <span className="text-white/25">→</span>{' '}
                <span className="text-white font-semibold">{CHAPTER_DATA[activeIndex + 1].eyebrow}</span>
              </>
            ) : (
              <>
                The end <span className="text-white/25">→</span>{' '}
                <span className="text-white font-semibold">Ready to begin</span>
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  );
};
