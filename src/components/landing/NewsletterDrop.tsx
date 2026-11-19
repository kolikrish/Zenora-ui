import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const NewsletterDrop: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax elements refs for desktop
  const nextBadgeRef = useRef<HTMLDivElement>(null);
  const figmaBadgeRef = useRef<HTMLDivElement>(null);
  const reactBadgeRef = useRef<HTMLDivElement>(null);
  const tailwindBadgeRef = useRef<HTMLDivElement>(null);
  const threeBadgeRef = useRef<HTMLDivElement>(null);
  const gsapBadgeRef = useRef<HTMLDivElement>(null);
  const starCardRef = useRef<HTMLDivElement>(null);
  const figureCardRef = useRef<HTMLDivElement>(null);
  const newsletterCardRef = useRef<HTMLDivElement>(null);
  const typeCardRef = useRef<HTMLDivElement>(null);
  const bezierRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Subtle floating and parallax drift on scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          end: 'bottom top',
          scrub: 1.2,
        },
      });

      if (starCardRef.current) {
        tl.to(starCardRef.current, { y: -40, rotate: 6, ease: 'none' }, 0);
      }
      if (figureCardRef.current) {
        tl.to(figureCardRef.current, { y: -30, rotate: -4, ease: 'none' }, 0);
      }
      if (newsletterCardRef.current) {
        tl.to(newsletterCardRef.current, { y: -20, ease: 'none' }, 0);
      }
      if (nextBadgeRef.current) {
        tl.to(nextBadgeRef.current, { y: -50, rotate: -12, ease: 'none' }, 0);
      }
      if (figmaBadgeRef.current) {
        tl.to(figmaBadgeRef.current, { y: -35, rotate: -2, ease: 'none' }, 0);
      }
      if (reactBadgeRef.current) {
        tl.to(reactBadgeRef.current, { y: -45, rotate: 12, ease: 'none' }, 0);
      }
      if (tailwindBadgeRef.current) {
        tl.to(tailwindBadgeRef.current, { y: 25, rotate: -8, ease: 'none' }, 0);
      }
      if (threeBadgeRef.current) {
        tl.to(threeBadgeRef.current, { y: 35, rotate: 16, ease: 'none' }, 0);
      }
      if (gsapBadgeRef.current) {
        tl.to(gsapBadgeRef.current, { y: 20, rotate: -2, ease: 'none' }, 0);
      }
      if (typeCardRef.current) {
        tl.to(typeCardRef.current, { y: -15, ease: 'none' }, 0);
      }
      if (bezierRef.current) {
        tl.to(bezierRef.current, { y: 30, ease: 'none' }, 0);
      }
      if (headlineRef.current) {
        tl.to(headlineRef.current, { y: -25, ease: 'none' }, 0);
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setTimeout(() => {
        setEmail('');
      }, 500);
    }
  };

  return (
    <section
      id="drop-section"
      ref={sectionRef}
      className="relative min-h-screen bg-black text-[#efefed] overflow-x-clip select-none"
    >
      {/* Background Deep Extension */}
      <div className="absolute inset-x-0 bottom-full -z-10 h-[200vh] bg-black" />

      {/* Subtle Dot Grid Background in dark mode */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-40"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255, 255, 255, 0.15) 0.5px, transparent 0.95px)',
          backgroundSize: '8px 8px',
        }}
      />

      <div className="relative pt-64 max-md:pt-44 max-sm:pt-32">
        {/* ========================================================= */}
        {/* DESKTOP LAYOUT (max-md:hidden) */}
        {/* ========================================================= */}
        <div className="pb-[10vw] max-md:hidden">
          <div
            ref={containerRef}
            className="relative mx-auto h-[66vw] w-full max-w-[1440px] overflow-x-clip text-[#efefed]"
          >
            {/* 1. Outer Concentric Dashed Orbit */}
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute left-1/2 top-[52%] size-[78vw] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/15" />
            </div>

            {/* 2. Inner Concentric Dashed Orbit */}
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute left-1/2 top-[52%] size-[46vw] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/10" />
            </div>

            {/* 3. Next.js Tech Badge */}
            <div
              ref={nextBadgeRef}
              className="will-change-transform absolute z-20"
              style={{ left: '4%', top: '6%' }}
            >
              <div
                className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[28%] border border-white/15 bg-black active:scale-95 transition-all duration-300 shadow-[0_8px_30px_rgb(0,0,0,0.6)]"
                style={{ width: '6vw', height: '6vw', rotate: '-6deg' }}
              >
                <svg viewBox="0 0 24 24" className="size-[56%] fill-white" aria-label="Next.js">
                  <path d="M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z" />
                </svg>
              </div>
            </div>

            {/* 4. Figma Tech Badge */}
            <div
              ref={figmaBadgeRef}
              className="will-change-transform absolute z-20"
              style={{ left: '33%', top: '4%' }}
            >
              <div
                className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[28%] border border-white/15 bg-black active:scale-95 transition-all duration-300 shadow-[0_8px_30px_rgb(0,0,0,0.6)]"
                style={{ width: '5.2vw', height: '5.2vw', rotate: '-8deg' }}
              >
                <svg viewBox="0 0 24 24" className="size-[56%] fill-white" aria-label="Figma">
                  <path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z" />
                </svg>
              </div>
            </div>

            {/* 5. React Tech Badge */}
            <div
              ref={reactBadgeRef}
              className="will-change-transform absolute z-20"
              style={{ left: '49%', top: '8%' }}
            >
              <div
                className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[28%] border border-white/15 bg-black active:scale-95 transition-all duration-300 shadow-[0_8px_30px_rgb(0,0,0,0.6)]"
                style={{ width: '6.2vw', height: '6.2vw', rotate: '6deg' }}
              >
                <svg viewBox="0 0 24 24" className="size-[56%] fill-white" aria-label="React">
                  <path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933z" />
                </svg>
              </div>
            </div>

            {/* 6. Tailwind CSS Tech Badge */}
            <div
              ref={tailwindBadgeRef}
              className="will-change-transform absolute z-20"
              style={{ left: '27%', top: '92%' }}
            >
              <div
                className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[28%] border border-white/15 bg-black transition-all duration-300 shadow-[0_8px_30px_rgb(0,0,0,0.6)]"
                style={{ width: '4.4vw', height: '4.4vw', rotate: '-4deg' }}
              >
                <svg viewBox="0 0 24 24" className="size-[56%] fill-white" aria-label="Tailwind CSS">
                  <path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z" />
                </svg>
              </div>
            </div>

            {/* 7. Three.js Tech Badge */}
            <div
              ref={threeBadgeRef}
              className="will-change-transform absolute z-20"
              style={{ left: '57%', top: '92%' }}
            >
              <div
                className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[28%] border border-white/15 bg-black transition-all duration-300 shadow-[0_8px_30px_rgb(0,0,0,0.6)]"
                style={{ width: '6.4vw', height: '6.4vw', rotate: '10deg' }}
              >
                <svg viewBox="0 0 24 24" className="size-[56%] fill-white" aria-label="Three.js">
                  <path d="M.38 0a.268.268 0 0 0-.256.332l2.894 11.716a.268.268 0 0 0 .01.04l2.89 11.708a.268.268 0 0 0 .447.128L23.802 7.15a.268.268 0 0 0-.112-.45l-5.784-1.667a.268.268 0 0 0-.123-.035L6.38 1.715a.268.268 0 0 0-.144-.04L.456.01A.268.268 0 0 0 .38 0zm.374.654L5.71 2.08 1.99 5.664zM6.61 2.34l4.864 1.4-3.65 3.515zm-.522.12l1.217 4.926-4.877-1.4zm6.28 1.538l4.878 1.404-3.662 3.53zm-.52.13l1.208 4.9-4.853-1.392zm6.3 1.534l4.947 1.424-3.715 3.574zm-.524.12l1.215 4.926-4.876-1.398zm-15.432.696l4.964 1.424-3.726 3.586zM8.047 8.15l4.877 1.4-3.66 3.527zm-.518.137l1.236 5.017-4.963-1.432zm6.274 1.535l4.965 1.425-3.73 3.586zm-.52.127l1.235 5.012-4.958-1.43zm-9.63 2.438l4.873 1.406-3.656 3.523zm5.854 1.687l4.863 1.403-3.648 3.51zm-.54.04l1.214 4.927-4.875-1.4zm-3.896 4.02l5.037 1.442-3.782 3.638z" />
                </svg>
              </div>
            </div>

            {/* 8. GSAP Tech Badge */}
            <div
              ref={gsapBadgeRef}
              className="will-change-transform absolute z-20"
              style={{ left: '72%', top: '82%' }}
            >
              <div
                className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[28%] border border-white/15 bg-black shadow-[0_8px_30px_rgb(0,0,0,0.6)]"
                style={{ width: '7.6vw', height: '7.6vw', rotate: '-6deg' }}
              >
                <svg viewBox="0 0 24 24" className="size-[56%] fill-white" aria-label="GSAP">
                  <path d="M9.83,7.59C10.647,7.595 11.267,7.828 11.672,8.282C12.055,8.713 12.239,9.336 12.219,10.132L12.205,10.193C12.197,10.211 12.185,10.229 12.17,10.243C12.14,10.272 12.099,10.288 12.057,10.288L10.398,10.288C10.29,10.288 10.199,10.2 10.199,10.093C10.199,9.669 10.071,9.435 9.809,9.383L9.689,9.372C9.347,9.372 9.125,9.583 9.119,9.951C9.112,10.361 9.344,10.734 10.004,11.374C10.872,12.19 11.221,12.913 11.204,13.867C11.177,15.411 10.127,16.41 8.531,16.41C7.716,16.41 7.093,16.191 6.678,15.761C6.258,15.324 6.066,14.683 6.106,13.855C6.108,13.813 6.125,13.772 6.155,13.743C6.185,13.714 6.226,13.698 6.267,13.698L7.983,13.698C8.007,13.699 8.03,13.705 8.052,13.715C8.073,13.726 8.092,13.741 8.107,13.76C8.12,13.775 8.129,13.793 8.135,13.813C8.14,13.832 8.141,13.853 8.137,13.873C8.118,14.171 8.171,14.394 8.288,14.518C8.363,14.598 8.469,14.639 8.599,14.639C8.916,14.639 9.102,14.414 9.109,14.024C9.115,13.687 9.007,13.39 8.427,12.792C7.676,12.058 7.003,11.3 7.024,10.108C7.037,9.416 7.311,8.784 7.798,8.327C8.312,7.845 9.014,7.59 9.83,7.59ZM4.047,7.618C4.794,7.612 5.381,7.842 5.789,8.303C6.221,8.79 6.44,9.524 6.441,10.485C6.44,10.527 6.422,10.567 6.392,10.597C6.362,10.626 6.322,10.643 6.28,10.643L4.479,10.643C4.448,10.642 4.417,10.629 4.395,10.607C4.373,10.584 4.361,10.553 4.36,10.522C4.346,9.899 4.172,9.576 3.828,9.538L3.757,9.534C3.067,9.535 2.66,10.472 2.444,10.992C2.142,11.719 1.988,12.507 2.018,13.293C2.033,13.659 2.092,14.173 2.438,14.386C2.746,14.575 3.185,14.45 3.451,14.24C3.716,14.031 3.93,13.669 4.02,13.339C4.033,13.293 4.033,13.258 4.021,13.241C4.015,13.233 4.003,13.229 3.989,13.226L3.485,13.222C3.461,13.222 3.436,13.216 3.414,13.206C3.392,13.196 3.372,13.181 3.356,13.162C3.344,13.148 3.335,13.13 3.331,13.112C3.327,13.093 3.327,13.074 3.331,13.056L3.647,11.682C3.663,11.611 3.726,11.558 3.804,11.548L3.804,11.545L6.839,11.545C6.846,11.545 6.854,11.545 6.86,11.546C6.939,11.556 6.995,11.63 6.994,11.71L6.994,11.714L6.678,13.085C6.661,13.163 6.583,13.22 6.494,13.22L6.113,13.22C6.1,13.22 6.086,13.225 6.075,13.233C6.064,13.241 6.056,13.253 6.052,13.266C5.7,14.46 5.223,15.282 4.594,15.775C4.058,16.195 3.399,16.391 2.517,16.391C1.725,16.391 1.191,16.136 0.738,15.633C0.14,14.967 -0.107,13.879 0.043,12.566C0.313,10.103 1.589,7.618 4.047,7.618ZM21.016,7.75C23.026,7.75 24.03,8.662 23.999,10.461C23.962,12.569 22.678,14.119 20.745,14.477C20.47,14.527 20.191,14.547 19.912,14.545L18.978,14.541C18.963,14.541 18.948,14.547 18.937,14.558C18.926,14.568 18.92,14.583 18.92,14.598C18.92,14.608 18.922,14.618 18.928,14.627C18.933,14.636 18.941,14.643 18.95,14.648L19.744,15.062C19.809,15.096 19.835,15.153 19.82,15.226C19.815,15.249 19.618,16.139 19.613,16.159C19.596,16.237 19.533,16.282 19.442,16.282L17.739,16.282C17.715,16.282 17.69,16.277 17.668,16.267C17.646,16.257 17.626,16.241 17.61,16.223C17.598,16.208 17.589,16.191 17.585,16.173C17.58,16.155 17.581,16.135 17.585,16.116L19.481,7.875C19.5,7.789 19.581,7.751 19.653,7.751L21.016,7.75ZM17.273,7.762C17.292,7.77 17.31,7.781 17.324,7.795C17.338,7.81 17.351,7.828 17.358,7.847C17.366,7.866 17.369,7.886 17.369,7.906L17.358,16.119C17.361,16.138 17.36,16.158 17.355,16.177C17.35,16.196 17.34,16.213 17.328,16.228C17.313,16.245 17.295,16.259 17.274,16.268C17.254,16.277 17.232,16.282 17.21,16.281L15.397,16.281C15.377,16.282 15.356,16.277 15.337,16.27C15.318,16.262 15.3,16.25 15.286,16.236C15.272,16.221 15.26,16.204 15.253,16.185C15.245,16.166 15.241,16.146 15.241,16.125L15.28,15.328C15.282,15.241 15.28,15.217 15.229,15.211L15.161,15.209L13.447,15.209C13.323,15.209 13.314,15.22 13.27,15.334L12.914,16.191C12.882,16.252 12.818,16.281 12.722,16.281L10.927,16.281C10.818,16.281 10.74,16.173 10.781,16.072L14.499,7.873C14.524,7.824 14.562,7.75 14.648,7.75L17.214,7.75C17.234,7.75 17.254,7.754 17.273,7.762ZM15.5,9.985C15.492,9.953 15.466,9.956 15.445,9.998C15.43,10.028 15.416,10.06 15.405,10.091L14.121,13.274C14.114,13.294 14.109,13.31 14.105,13.322C14.104,13.328 14.103,13.335 14.104,13.341C14.105,13.347 14.108,13.353 14.111,13.358C14.115,13.363 14.12,13.367 14.126,13.37C14.131,13.373 14.137,13.376 14.143,13.376L15.215,13.39C15.334,13.38 15.34,13.374 15.352,13.253C15.354,13.21 15.506,10.022 15.5,9.985ZM20.112,9.582C20.097,9.582 20.083,9.588 20.072,9.599C20.061,9.609 20.055,9.624 20.054,9.639C20.054,9.649 20.057,9.659 20.062,9.668C20.068,9.677 20.075,9.685 20.084,9.69C20.097,9.697 20.869,10.104 20.926,10.135C20.968,10.158 20.969,10.198 20.955,10.267C20.948,10.298 20.415,12.642 20.416,12.644C20.419,12.647 20.435,12.655 20.515,12.655L20.551,12.655C21.446,12.619 21.934,11.561 21.952,10.534C21.961,9.979 21.772,9.638 21.429,9.588L21.358,9.582L20.112,9.582Z" />
                </svg>
              </div>
            </div>

            {/* 9. Pastel Rainbow Gradient Figure Masked Cutout Card */}
            <div
              ref={figureCardRef}
              className="will-change-transform absolute left-[3%] top-[38%] z-10 h-[33vw] w-[33vw]"
            >
              <div
                className="overflow-hidden relative size-full -rotate-6 bg-white shadow-2xl transition-transform duration-500"
                style={{
                  mask: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1' preserveAspectRatio='none'%3E%3Cpath d='M0,0.8 L0,0.8 C0,0.7558 0.0358,0.72 0.08,0.72 L0.08,0.72 C0.1242,0.72 0.16,0.6842 0.16,0.64 L0.16,0.46 C0.16,0.4158 0.1242,0.38 0.08,0.38 L0.08,0.38 C0.0358,0.38 0,0.3442 0,0.3 L0,0.05 C0,0.0224 0.0224,0 0.05,0 L0.95,0 C0.9776,0 1,0.0224 1,0.05 L1,0.95 C1,0.9776 0.9776,1 0.95,1 L0.05,1 C0.0224,1 0,0.9776 0,0.95 Z'/%3E%3C/svg%3E") 0 0 / 100% 100% no-repeat`,
                  WebkitMask: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1' preserveAspectRatio='none'%3E%3Cpath d='M0,0.8 L0,0.8 C0,0.7558 0.0358,0.72 0.08,0.72 L0.08,0.72 C0.1242,0.72 0.16,0.6842 0.16,0.64 L0.16,0.46 C0.16,0.4158 0.1242,0.38 0.08,0.38 L0.08,0.38 C0.0358,0.38 0,0.3442 0,0.3 L0,0.05 C0,0.0224 0.0224,0 0.05,0 L0.95,0 C0.9776,0 1,0.0224 1,0.05 L1,0.95 C1,0.9776 0.9776,1 0.95,1 L0.05,1 C0.0224,1 0,0.9776 0,0.95 Z'/%3E%3C/svg%3E") 0 0 / 100% 100% no-repeat`,
                }}
              >
                <img
                  src="/newsletter/gradient-figure.jpeg"
                  alt="Gradient figure"
                  className="w-full h-full object-cover select-none pointer-events-none"
                />
              </div>
            </div>

            {/* 10. Giant Emerald Green Star Card */}
            <div
              ref={starCardRef}
              className="will-change-transform absolute left-[56%] top-[8%] z-10 h-[38vw] w-[38vw]"
            >
              <div
                className="overflow-hidden relative size-full rotate-[4deg] bg-[#0c6553] shadow-2xl transition-transform duration-500"
                style={{
                  mask: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1' preserveAspectRatio='none'%3E%3Cpath d='M0,0.05 L0,0.05 C0,0.0224 0.0224,0 0.05,0 L0.68,0 C0.7242,0 0.76,0.0358 0.76,0.08 L0.76,0.12 C0.76,0.1642 0.7958,0.2 0.84,0.2 L0.95,0.2 C0.9776,0.2 1,0.2224 1,0.25 L1,0.95 C1,0.9776 0.9776,1 0.95,1 L0.22,1 C0.1758,1 0.14,0.9642 0.14,0.92 L0.14,0.88 C0.14,0.8413 0.1087,0.81 0.07,0.81 L0.05,0.81 C0.0224,0.81 0,0.7876 0,0.76 Z'/%3E%3C/svg%3E") 0 0 / 100% 100% no-repeat`,
                  WebkitMask: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1' preserveAspectRatio='none'%3E%3Cpath d='M0,0.05 L0,0.05 C0,0.0224 0.0224,0 0.05,0 L0.68,0 C0.7242,0 0.76,0.0358 0.76,0.08 L0.76,0.12 C0.76,0.1642 0.7958,0.2 0.84,0.2 L0.95,0.2 C0.9776,0.2 1,0.2224 1,0.25 L1,0.95 C1,0.9776 0.9776,1 0.95,1 L0.22,1 C0.1758,1 0.14,0.9642 0.14,0.92 L0.14,0.88 C0.14,0.8413 0.1087,0.81 0.07,0.81 L0.05,0.81 C0.0224,0.81 0,0.7876 0,0.76 Z'/%3E%3C/svg%3E") 0 0 / 100% 100% no-repeat`,
                }}
              >
                <img
                  src="/newsletter/star-mark.png"
                  alt="Star mark"
                  className="w-full h-full object-cover select-none pointer-events-none"
                />
              </div>
            </div>

            {/* 11. Large Section Headline */}
            <div
              ref={headlineRef}
              className="will-change-transform absolute left-[5%] top-[13%] z-20 w-[40vw]"
            >
              <h2 className="capitalize text-white font-medium text-[3.8vw] leading-[1.08] tracking-tight">
                Fresh <span className="text-[#ff5230]">drops</span> in your inbox
              </h2>
            </div>

            {/* 12. Glass Dark Newsletter Subscription Card */}
            <div
              ref={newsletterCardRef}
              className="will-change-transform absolute left-[17%] top-[45%] z-30 w-[31vw]"
            >
              <div className="rounded-[2vw] border border-white/20 bg-black/50 p-[1.6vw] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] backdrop-blur-2xl">
                <h3 className="text-[1.5vw] font-medium text-white tracking-tight">Join the drop list</h3>
                <p className="mt-[0.8vw] text-justify text-[0.8vw] text-white/80 leading-relaxed font-sans">
                  One short email when a new template lands, with free picks, launch discounts and early access. Nothing else, and leaving takes one click.
                </p>

                <form onSubmit={handleSubmit} className="mt-[1.6vw]">
                  <div className="group/field flex items-center gap-[0.8vw] rounded-full border border-white/15 bg-white/5 py-[0.35vw] pl-[1.2vw] pr-[0.35vw] transition-all duration-300 hover:border-white/30 focus-within:border-white/50 focus-within:bg-white/10 focus-within:ring-[0.3vw] focus-within:ring-white/10">
                    <svg
                      viewBox="0 0 24 24"
                      className="size-[1.1vw] shrink-0 text-white/40 transition-colors duration-300 group-focus-within/field:text-white"
                      aria-hidden="true"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
                      <path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <input
                      type="email"
                      aria-label="Email address"
                      required
                      placeholder="name@studio.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="min-w-0 flex-1 bg-transparent font-medium outline-none placeholder:text-white/30 text-[0.9vw] text-white"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe"
                      className="group/btn relative flex size-[2.8vw] shrink-0 items-center justify-center overflow-hidden rounded-full bg-white text-black transition-transform duration-300 hover:text-white active:scale-90 cursor-pointer"
                    >
                      <span className="absolute inset-0 size-full scale-0 rounded-full bg-[#ff5230] transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/btn:scale-100" />
                      <svg viewBox="0 0 24 24" className="relative size-[1.1vw]" aria-hidden="true">
                        <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                  {submitted && (
                    <p aria-live="polite" className="mt-[0.7vw] min-h-[1vw] pl-[1.2vw] font-mono text-[0.75vw] text-[#ff5230]">
                      Thank you! You're on the list.
                    </p>
                  )}
                </form>
              </div>
            </div>

            {/* 13. Typography Specimen Card */}
            <div
              ref={typeCardRef}
              className="will-change-transform absolute left-[39%] top-[69%] z-20 w-[15vw]"
              aria-hidden="true"
            >
              <div className="rounded-[1.4vw] border border-white/15 bg-white/5 p-[1vw] backdrop-blur-lg shadow-xl transition-transform duration-300">
                <div className="flex items-end justify-between text-white">
                  <span className="text-[2.2vw] font-medium leading-none">Aa</span>
                  <div className="text-right">
                    <p className="text-[0.8vw] font-medium">Geist Sans</p>
                    <p className="font-mono text-[0.7vw] text-white/50">medium · 64 / 72</p>
                  </div>
                </div>
                <div className="mt-[0.8vw] flex items-center gap-[0.4vw] border-t border-white/10 pt-[0.8vw]">
                  <span className="size-[1vw] rounded-full border border-white/20 bg-black" />
                  <span className="size-[1vw] rounded-full border border-white/20 bg-[#555260]" />
                  <span className="size-[1vw] rounded-full border border-white/20 bg-[#efefed]" />
                  <span className="size-[1vw] rounded-full border border-white/20 bg-[#a574f4]" />
                  <span className="ml-auto font-mono text-[0.7vw] text-white/50">#A574F4</span>
                </div>
              </div>
            </div>

            {/* 14. Bezier Curve Graphic with Anchor Handles */}
            <div
              ref={bezierRef}
              className="will-change-transform pointer-events-none absolute left-[80%] top-[74%] w-[16vw]"
            >
              <svg aria-hidden="true" viewBox="0 0 200 140" className="pointer-events-none w-full">
                <g fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke">
                  <path d="M10 120 C 80 120, 110 20, 190 20" strokeWidth="1.5" className="text-white/60" />
                  <path d="M10 120 L80 120 M190 20 L120 20" strokeWidth="1" className="text-white/30" />
                </g>
                <circle cx="80" cy="120" r="3" className="fill-black stroke-white/50" />
                <circle cx="120" cy="20" r="3" className="fill-black stroke-white/50" />
                <rect x="5" y="115" width="10" height="10" className="fill-black stroke-white/70" />
                <rect x="185" y="15" width="10" height="10" className="fill-[#a574f4] stroke-white" />
              </svg>
            </div>

            {/* 15. Monospace Notice "No spam, only drops" */}
            <div className="will-change-transform absolute left-[7%] top-[93%]">
              <p className="font-mono text-[0.8vw] uppercase tracking-wider text-white/70 leading-relaxed">
                No spam,<br />only drops
              </p>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* MOBILE / TABLET RESPONSIVE LAYOUT (hidden max-md:block) */}
        {/* ========================================================= */}
        <div className="pb-[10vw] max-sm:pb-[16vw] hidden max-md:block">
          <div className="relative mx-auto h-[120vw] max-sm:h-[220vw] w-full max-w-[1440px] overflow-x-clip text-[#efefed]">
            {/* Concentric Dashed Orbits */}
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute left-1/2 top-[46%] size-[65vw] max-sm:size-[95vw] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/15" />
            </div>
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute left-1/2 top-[46%] size-[40vw] max-sm:size-[60vw] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/10" />
            </div>

            {/* Badges positioned for mobile */}
            <div className="absolute z-20" style={{ left: '8%', top: '5%' }}>
              <div
                className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[28%] border border-white/20 bg-black shadow-lg"
                style={{ width: '6vw', height: '6vw', minWidth: '40px', minHeight: '40px', rotate: '-8deg' }}
              >
                <svg viewBox="0 0 24 24" className="size-[56%] fill-white" aria-label="Figma">
                  <path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z" />
                </svg>
              </div>
            </div>

            <div className="absolute z-20" style={{ left: '86%', top: '3%' }}>
              <div
                className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[28%] border border-white/20 bg-black shadow-lg"
                style={{ width: '6.5vw', height: '6.5vw', minWidth: '42px', minHeight: '42px', rotate: '6deg' }}
              >
                <svg viewBox="0 0 24 24" className="size-[56%] fill-white" aria-label="React">
                  <path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565z" />
                </svg>
              </div>
            </div>

            <div className="absolute z-20" style={{ left: '88%', top: '42%' }}>
              <div
                className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[28%] border border-white/20 bg-black shadow-lg"
                style={{ width: '6.5vw', height: '6.5vw', minWidth: '42px', minHeight: '42px', rotate: '-6deg' }}
              >
                <svg viewBox="0 0 24 24" className="size-[56%] fill-white" aria-label="Next.js">
                  <path d="M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z" />
                </svg>
              </div>
            </div>

            {/* Mobile Headline */}
            <div className="absolute left-[6%] right-[6%] top-[3vw] max-sm:top-[5vw] z-20 w-[70vw] max-sm:w-[88vw]">
              <h2 className="capitalize text-white text-[4.5vw] max-sm:text-[8vw] font-medium leading-[1.08] tracking-tight">
                Fresh <span className="text-[#ff5230]">drops</span> in your inbox
              </h2>
            </div>

            {/* Mobile Star Mark */}
            <div
              className="absolute right-[6%] top-[12vw] max-sm:top-[22vw] z-10 size-[20vw] max-sm:size-[32vw]"
              style={{
                mask: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1' preserveAspectRatio='none'%3E%3Cpath d='M0,0.05 L0,0.05 C0,0.0224 0.0224,0 0.05,0 L0.68,0 C0.7242,0 0.76,0.0358 0.76,0.08 L0.76,0.12 C0.76,0.1642 0.7958,0.2 0.84,0.2 L0.95,0.2 C0.9776,0.2 1,0.2224 1,0.25 L1,0.95 C1,0.9776 0.9776,1 0.95,1 L0.22,1 C0.1758,1 0.14,0.9642 0.14,0.92 L0.14,0.88 C0.14,0.8413 0.1087,0.81 0.07,0.81 L0.05,0.81 C0.0224,0.81 0,0.7876 0,0.76 Z'/%3E%3C/svg%3E") 0 0 / 100% 100% no-repeat`,
                WebkitMask: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1' preserveAspectRatio='none'%3E%3Cpath d='M0,0.05 L0,0.05 C0,0.0224 0.0224,0 0.05,0 L0.68,0 C0.7242,0 0.76,0.0358 0.76,0.08 L0.76,0.12 C0.76,0.1642 0.7958,0.2 0.84,0.2 L0.95,0.2 C0.9776,0.2 1,0.2224 1,0.25 L1,0.95 C1,0.9776 0.9776,1 0.95,1 L0.22,1 C0.1758,1 0.14,0.9642 0.14,0.92 L0.14,0.88 C0.14,0.8413 0.1087,0.81 0.07,0.81 L0.05,0.81 C0.0224,0.81 0,0.7876 0,0.76 Z'/%3E%3C/svg%3E") 0 0 / 100% 100% no-repeat`,
              }}
            >
              <img src="/newsletter/star-mark.png" alt="Star mark" className="w-full h-full object-cover" />
            </div>

            {/* Mobile Newsletter Form */}
            <div className="absolute left-[5%] right-[5%] top-[38vw] max-sm:top-[68vw] z-30 mx-auto w-[68vw] max-sm:w-[90vw]">
              <div className="rounded-[3vw] max-sm:rounded-3xl border border-white/20 bg-black/60 p-[3vw] max-sm:p-6 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] backdrop-blur-2xl">
                <h3 className="text-[2.6vw] max-sm:text-[5.5vw] font-medium text-white tracking-tight">Join the drop list</h3>
                <p className="mt-[1.2vw] max-sm:mt-3 text-[1.6vw] max-sm:text-sm text-white/80 leading-relaxed font-sans">
                  One short email when a new template lands, with free picks, launch discounts and early access. Nothing else, and leaving takes one click.
                </p>
                <form onSubmit={handleSubmit} className="mt-[2.4vw] max-sm:mt-5">
                  <div className="group/field flex items-center gap-[1.5vw] max-sm:gap-3 rounded-full border border-white/15 bg-white/5 py-[1vw] max-sm:py-2 pl-[2.5vw] max-sm:pl-4 pr-[1vw] max-sm:pr-2 transition-all duration-300 focus-within:border-white/50 focus-within:bg-white/10">
                    <svg viewBox="0 0 24 24" className="size-[2.4vw] max-sm:size-5 shrink-0 text-white/40" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
                      <path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <input
                      type="email"
                      aria-label="Email address"
                      required
                      placeholder="name@studio.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="min-w-0 flex-1 bg-transparent font-medium outline-none placeholder:text-white/30 text-[2vw] max-sm:text-sm text-white"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe"
                      className="group/btn relative flex size-[5.5vw] max-sm:size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white text-black active:scale-90 cursor-pointer"
                    >
                      <span className="absolute inset-0 size-full scale-0 rounded-full bg-[#ff5230] transition-transform duration-500 group-hover/btn:scale-100" />
                      <svg viewBox="0 0 24 24" className="relative size-[2.4vw] max-sm:size-4" aria-hidden="true">
                        <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                  {submitted && (
                    <p aria-live="polite" className="mt-2 text-xs font-mono text-[#ff5230]">
                      Thank you! You're on the list.
                    </p>
                  )}
                </form>
              </div>
            </div>

            {/* Mobile Pastel Figure */}
            <div
              className="absolute left-[6%] top-[78vw] max-sm:top-[142vw] z-10 size-[20vw] max-sm:size-[32vw]"
              style={{
                mask: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1' preserveAspectRatio='none'%3E%3Cpath d='M0,0.8 L0,0.8 C0,0.7558 0.0358,0.72 0.08,0.72 L0.08,0.72 C0.1242,0.72 0.16,0.6842 0.16,0.64 L0.16,0.46 C0.16,0.4158 0.1242,0.38 0.08,0.38 L0.08,0.38 C0.0358,0.38 0,0.3442 0,0.3 L0,0.05 C0,0.0224 0.0224,0 0.05,0 L0.95,0 C0.9776,0 1,0.0224 1,0.05 L1,0.95 C1,0.9776 0.9776,1 0.95,1 L0.05,1 C0.0224,1 0,0.9776 0,0.95 Z'/%3E%3C/svg%3E") 0 0 / 100% 100% no-repeat`,
                WebkitMask: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1' preserveAspectRatio='none'%3E%3Cpath d='M0,0.8 L0,0.8 C0,0.7558 0.0358,0.72 0.08,0.72 L0.08,0.72 C0.1242,0.72 0.16,0.6842 0.16,0.64 L0.16,0.46 C0.16,0.4158 0.1242,0.38 0.08,0.38 L0.08,0.38 C0.0358,0.38 0,0.3442 0,0.3 L0,0.05 C0,0.0224 0.0224,0 0.05,0 L0.95,0 C0.9776,0 1,0.0224 1,0.05 L1,0.95 C1,0.9776 0.9776,1 0.95,1 L0.05,1 C0.0224,1 0,0.9776 0,0.95 Z'/%3E%3C/svg%3E") 0 0 / 100% 100% no-repeat`,
              }}
            >
              <img src="/newsletter/gradient-figure.jpeg" alt="Gradient figure" className="w-full h-full object-cover" />
            </div>

            {/* Mobile Type Specimen */}
            <div className="absolute right-[6%] top-[78vw] max-sm:top-[144vw] z-20 w-[24vw] max-sm:w-[42vw]">
              <div className="rounded-2xl border border-white/15 bg-white/5 p-3 backdrop-blur-lg">
                <div className="flex items-end justify-between text-white">
                  <span className="text-xl font-medium leading-none">Aa</span>
                  <div className="text-right">
                    <p className="text-xs font-medium">Geist Sans</p>
                    <p className="font-mono text-[10px] text-white/50">medium · 64/72</p>
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-1.5 border-t border-white/10 pt-2">
                  <span className="size-2.5 rounded-full border border-white/20 bg-black" />
                  <span className="size-2.5 rounded-full border border-white/20 bg-[#555260]" />
                  <span className="size-2.5 rounded-full border border-white/20 bg-[#efefed]" />
                  <span className="size-2.5 rounded-full border border-white/20 bg-[#a574f4]" />
                  <span className="ml-auto font-mono text-[10px] text-white/50">#A574F4</span>
                </div>
              </div>
            </div>

            {/* Mobile "No spam, only drops" */}
            <div className="absolute left-[6%] top-[104vw] max-sm:top-[192vw]">
              <p className="font-mono text-[1.4vw] max-sm:text-xs uppercase text-white/70 tracking-wider leading-relaxed">
                No spam,<br />only drops
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
