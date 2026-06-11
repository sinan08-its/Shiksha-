import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mic, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface FeatureCardProps {
  id: string;
  title: string;
  highlight: string;
  highlightPos: { left: string; top: string };
  bgColor: string;
  cardBgColor: string;
  image: string;
  schedule?: { subject: string; time: string; color: string }[];
  chatMessages?: string[];
  inputPlaceholder?: string;
  caption: string;
  hasSchedule: boolean;
  hasChat: boolean;
  hasMic?: boolean;
  hasScoreRing?: boolean;
  hasSubjectList?: boolean;
  chapters?: string[];
  topics?: string[];
  isClosing?: boolean;
  zIndex: number;
  entranceDirection: 'bottom' | 'right' | 'left';
}

export default function FeatureCard({
  title,
  highlight,
  highlightPos,
  bgColor,
  image,
  schedule,
  chatMessages,
  inputPlaceholder,
  caption,
  hasSchedule,
  hasChat,
  hasMic,
  hasScoreRing,
  hasSubjectList,
  chapters,
  topics,
  isClosing,
  zIndex,
  entranceDirection,
}: FeatureCardProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const peekCardRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const uiRef = useRef<HTMLDivElement>(null);
  const highlightRef = useRef<HTMLSpanElement>(null);
  const activeBarRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    const photo = photoRef.current;
    const ui = uiRef.current;
    const highlight = highlightRef.current;
    const activeBar = activeBarRef.current;
    const peekCard = peekCardRef.current;

    if (!section || !card) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0% - 30%)
      // Card entrance based on direction
      if (entranceDirection === 'bottom') {
        scrollTl.fromTo(card, { y: '110vh', scale: 0.92, opacity: 0 }, { y: 0, scale: 1, opacity: 1, ease: 'none' }, 0);
      } else if (entranceDirection === 'right') {
        scrollTl.fromTo(card, { x: '110vw', scale: 0.95, opacity: 0 }, { x: 0, scale: 1, opacity: 1, ease: 'none' }, 0);
      } else {
        scrollTl.fromTo(card, { x: '-110vw', scale: 0.95, opacity: 0 }, { x: 0, scale: 1, opacity: 1, ease: 'none' }, 0);
      }

      // Photo panel entrance
      if (photo) {
        const photoStart = entranceDirection === 'left' ? { x: '50vw', opacity: 0 } : { x: '-40vw', opacity: 0 };
        scrollTl.fromTo(photo, photoStart, { x: 0, opacity: 1, ease: 'none' }, 0.1);
      }

      // UI panel entrance
      if (ui) {
        const uiStart = entranceDirection === 'right' ? { x: '40vw', opacity: 0 } : { x: '30vw', opacity: 0 };
        scrollTl.fromTo(ui, uiStart, { x: 0, opacity: 1, ease: 'none' }, 0.12);
      }

      // Highlight word entrance
      if (highlight) {
        scrollTl.fromTo(highlight, { scale: 0.8, rotate: -10, opacity: 0 }, { scale: 1, rotate: -2, opacity: 1, ease: 'none' }, 0.16);
      }

      // Active bar entrance
      if (activeBar) {
        scrollTl.fromTo(activeBar, { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, ease: 'none' }, 0.18);
      }

      // Peek card entrance (for planner)
      if (peekCard) {
        scrollTl.fromTo(peekCard, { x: '60vw', rotate: 8, opacity: 0 }, { x: 0, rotate: 0, opacity: 1, ease: 'none' }, 0.08);
      }

      // SETTLE (30% - 70%) - no animation, hold position

      // EXIT (70% - 100%)
      if (entranceDirection === 'bottom') {
        scrollTl.fromTo(card, { y: 0, scale: 1, opacity: 1 }, { y: '-70vh', scale: 0.95, opacity: 0, ease: 'power2.in' }, 0.7);
      } else if (entranceDirection === 'right') {
        scrollTl.fromTo(card, { x: 0, opacity: 1 }, { x: '-70vw', opacity: 0, ease: 'power2.in' }, 0.7);
      } else {
        scrollTl.fromTo(card, { x: 0, opacity: 1 }, { x: '70vw', opacity: 0, ease: 'power2.in' }, 0.7);
      }

      if (photo) {
        const photoExit = entranceDirection === 'left' ? { x: '20vw', opacity: 0 } : { x: '-25vw', opacity: 0 };
        scrollTl.fromTo(photo, { x: 0, opacity: 1 }, photoExit, 0.72);
      }

      if (ui) {
        const uiExit = entranceDirection === 'right' ? { x: '20vw', opacity: 0 } : { x: '-18vw', opacity: 0 };
        scrollTl.fromTo(ui, { x: 0, opacity: 1 }, uiExit, 0.72);
      }

      if (highlight) {
        scrollTl.fromTo(highlight, { y: 0, opacity: 1 }, { y: '-6vh', opacity: 0, ease: 'power2.in' }, 0.74);
      }

      if (activeBar) {
        scrollTl.fromTo(activeBar, { scaleX: 1, opacity: 1 }, { scaleX: 0.2, opacity: 0, ease: 'power2.in' }, 0.76);
      }

      if (peekCard) {
        scrollTl.fromTo(peekCard, { x: 0, rotate: 0, opacity: 1 }, { x: '40vw', rotate: -6, opacity: 0, ease: 'power2.in' }, 0.72);
      }
    }, section);

    return () => ctx.revert();
  }, [entranceDirection]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden"
      style={{ background: '#F2F5F9', zIndex }}
    >
      <div className="h-full flex items-center justify-center px-4">
        {/* Main Card */}
        <div
          ref={cardRef}
          className="relative w-full max-w-[520px] rounded-[22px] overflow-hidden"
          style={{
            background: bgColor,
            height: 'min(74vh, 640px)',
            boxShadow: '0 14px 30px rgba(31, 41, 55, 0.08)',
          }}
        >
          {/* Peek Card (for planner) */}
          {hasSchedule && (
            <div
              ref={peekCardRef}
              className="absolute -right-4 top-6 w-[220px] h-[160px] rounded-[18px] hidden sm:flex flex-col items-center justify-center gap-2"
              style={{ background: '#F6B5C3' }}
            >
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-white/60" />
                <div className="w-2 h-2 rounded-full bg-white/60" />
                <div className="w-2 h-2 rounded-full bg-white/60" />
              </div>
              <div className="w-24 h-1.5 rounded-full bg-white/40" />
              <div className="w-16 h-1.5 rounded-full bg-white/30" />
            </div>
          )}

          {/* Title */}
          <div className="relative px-6 pt-6 pb-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 font-['Nunito']">
              {title.split(highlight)[0]}
              <span
                ref={highlightRef}
                className="font-handwriting text-green-500 inline-block mx-1"
                style={{
                  fontSize: '1.15em',
                  transform: 'rotate(-2deg)',
                }}
              >
                {highlight}
              </span>
              {title.split(highlight)[1] || ''}
            </h2>
          </div>

          {/* Content Area */}
          <div className="px-4 pb-4 flex gap-3 h-[calc(100%-80px)]">
            {/* Photo Panel */}
            {!isClosing && (
              <div
                ref={photoRef}
                className="w-[42%] rounded-[18px] overflow-hidden bg-white flex-shrink-0"
              >
                <img
                  src={image}
                  alt={title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Closing card large photo */}
            {isClosing && (
              <div
                ref={photoRef}
                className="w-[88%] mx-auto rounded-[18px] overflow-hidden bg-white"
              >
                <img
                  src={image}
                  alt={title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* UI Panel */}
            {!isClosing && (
              <div ref={uiRef} className="flex-1 flex flex-col gap-2">
                {/* Schedule List */}
                {hasSchedule && schedule && (
                  <div className="flex flex-col gap-2 mt-2">
                    {schedule.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between bg-white/80 rounded-xl px-3 py-2.5"
                      >
                        <div className="flex items-center gap-2">
                          <div
                            className="w-3 h-3 rounded"
                            style={{ background: item.color }}
                          />
                          <span className="text-xs font-medium text-gray-700">
                            {item.subject}
                          </span>
                        </div>
                        <span className="text-xs text-gray-400">{item.time}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Chat UI */}
                {hasChat && chatMessages && (
                  <div className="flex flex-col gap-2 mt-1">
                    {/* Avatar */}
                    <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center mb-1">
                      <div className="flex gap-0.5">
                        <div className="w-1 h-1 rounded-full bg-white" />
                        <div className="w-1 h-1 rounded-full bg-white" />
                      </div>
                    </div>

                    {/* Chat bubbles */}
                    {chatMessages.map((msg, i) => (
                      <div
                        key={i}
                        className="rounded-xl px-3 py-2 text-xs text-gray-700"
                        style={{ background: bgColor === '#F6B5C3' ? '#FDE8EC' : bgColor === '#A8DDD8' ? '#E0F2F0' : bgColor === '#F3C38D' ? '#FDF0DC' : '#EBF4FB' }}
                      >
                        {msg}
                      </div>
                    ))}

                    {/* Input bar */}
                    <div className="mt-auto flex items-center gap-2 bg-white rounded-full px-3 py-2">
                      <span className="text-xs text-gray-400 flex-1">{inputPlaceholder}</span>
                      {hasMic && (
                        <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center">
                          <Mic size={12} className="text-gray-500" />
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Score Ring */}
                {hasScoreRing && (
                  <div className="flex flex-col gap-2 mt-1">
                    {/* Topic pills */}
                    <div className="flex flex-wrap gap-1.5 mb-1">
                      {topics?.map((topic, i) => (
                        <span
                          key={i}
                          className={`text-xs px-2.5 py-1 rounded-full ${
                            topic === '+3'
                              ? 'bg-gray-100 text-gray-500'
                              : 'bg-white text-gray-700'
                          }`}
                        >
                          {topic}
                        </span>
                      ))}
                    </div>

                    {/* Chat bubbles */}
                    {chatMessages?.map((msg, i) => (
                      <div
                        key={i}
                        className="rounded-xl px-3 py-2 text-xs text-gray-700 bg-[#E0F2F0]"
                      >
                        {msg}
                      </div>
                    ))}

                    {/* Score Ring */}
                    <div className="mt-auto flex items-center justify-center">
                      <div className="relative w-20 h-20">
                        <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
                          <circle
                            cx="40"
                            cy="40"
                            r="32"
                            fill="none"
                            stroke="white"
                            strokeWidth="8"
                          />
                          <circle
                            cx="40"
                            cy="40"
                            r="32"
                            fill="none"
                            stroke="#22C55E"
                            strokeWidth="8"
                            strokeLinecap="round"
                            strokeDasharray={`${0.65 * 2 * Math.PI * 32} ${2 * Math.PI * 32}`}
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-xl font-bold text-gray-900">82</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Subject List */}
                {hasSubjectList && chapters && (
                  <div className="flex flex-col gap-2 mt-1">
                    {/* Toggle */}
                    <div className="flex bg-white/60 rounded-full p-0.5 w-fit mb-1">
                      <span className="px-3 py-1 text-xs font-medium bg-green-500 text-white rounded-full">
                        HSC
                      </span>
                      <span className="px-3 py-1 text-xs font-medium text-gray-500">
                        SSC
                      </span>
                    </div>

                    {/* Chapter list */}
                    {chapters.map((chapter, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between bg-white/80 rounded-xl px-3 py-2.5"
                      >
                        <span className="text-xs font-medium text-gray-700">
                          {chapter}
                        </span>
                        <ChevronRight size={14} className="text-gray-400" />
                      </div>
                    ))}

                    <p className="text-xs text-gray-400 mt-1">{caption}</p>
                  </div>
                )}

                {/* Notes chat */}
                {caption && !hasSubjectList && !hasSchedule && !hasChat && (
                  <p className="text-xs text-gray-500 mt-auto">{caption}</p>
                )}
              </div>
            )}
          </div>

          {/* Closing card caption */}
          {isClosing && (
            <div className="px-6 pb-4">
              <p className="text-xs text-gray-500">{caption}</p>
            </div>
          )}

          {/* Bottom Active Bar */}
          {!isClosing && (
            <div className="px-4 pb-4">
              <div
                ref={activeBarRef}
                className="h-3 rounded-full bg-green-500 relative"
                style={{ transformOrigin: 'left' }}
              >
                <div className="absolute left-[12%] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
