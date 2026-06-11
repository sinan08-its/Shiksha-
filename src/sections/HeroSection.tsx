import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const microcopyRef = useRef<HTMLParagraphElement>(null);

  // Auto-play entrance animation on load
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.45 }
    )
      .fromTo(
        iconRef.current,
        { scale: 0.65, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.6)' },
        '-=0.2'
      )
      .fromTo(
        titleRef.current,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55 },
        '-=0.3'
      )
      .fromTo(
        taglineRef.current,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45 },
        '-=0.3'
      )
      .fromTo(
        ctaRef.current,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45 },
        '-=0.25'
      )
      .fromTo(
        microcopyRef.current,
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4 },
        '-=0.2'
      );
  }, []);

  // Scroll-driven exit animation
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements when scrolling back to top
            gsap.set([iconRef.current, titleRef.current, taglineRef.current, ctaRef.current, microcopyRef.current], {
              opacity: 1,
              y: 0,
              scale: 1,
            });
          },
        },
      });

      // EXIT phase (70%-100%)
      scrollTl.fromTo(
        iconRef.current,
        { y: 0, scale: 1, opacity: 1 },
        { y: '-22vh', scale: 0.85, opacity: 0, ease: 'power2.in' },
        0.7
      );
      scrollTl.fromTo(
        titleRef.current,
        { y: 0, opacity: 1 },
        { y: '-10vh', opacity: 0, ease: 'power2.in' },
        0.72
      );
      scrollTl.fromTo(
        taglineRef.current,
        { y: 0, opacity: 1 },
        { y: '-6vh', opacity: 0, ease: 'power2.in' },
        0.74
      );
      scrollTl.fromTo(
        ctaRef.current,
        { y: 0, opacity: 1 },
        { y: '-4vh', opacity: 0, ease: 'power2.in' },
        0.76
      );
      scrollTl.fromTo(
        microcopyRef.current,
        { y: 0, opacity: 1 },
        { y: '-3vh', opacity: 0, ease: 'power2.in' },
        0.78
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden z-10"
      style={{ background: '#F2F5F9' }}
    >
      {/* Subtle radial gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 30%, rgba(255,255,255,0.8) 0%, transparent 70%)',
        }}
      />

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center px-4">
        {/* App Icon */}
        <div
          ref={iconRef}
          className="w-[110px] h-[110px] rounded-full bg-green-500 flex items-center justify-center mb-6"
          style={{ boxShadow: '0 14px 30px rgba(34, 197, 94, 0.25)' }}
        >
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-white" />
            <div className="w-3 h-3 rounded-full bg-white" />
          </div>
        </div>

        {/* Headline */}
        <h1
          ref={titleRef}
          className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 font-['Nunito']"
        >
          Shikkha AI
        </h1>

        {/* Tagline */}
        <p
          ref={taglineRef}
          className="text-lg sm:text-xl text-gray-600 text-center max-w-md mb-8"
        >
          AI learning platform for Bangladeshi students.
        </p>

        {/* CTA */}
        <div ref={ctaRef}>
          <Link
            to="/signup"
            className="inline-block bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-3.5 rounded-full transition-all duration-200 hover:scale-105"
            style={{ boxShadow: '0 8px 20px rgba(34, 197, 94, 0.3)' }}
          >
            Get Started
          </Link>
        </div>

        {/* Microcopy */}
        <p
          ref={microcopyRef}
          className="mt-4 text-sm text-gray-400"
        >
          Free for HSC &amp; SSC
        </p>
      </div>
    </section>
  );
}
