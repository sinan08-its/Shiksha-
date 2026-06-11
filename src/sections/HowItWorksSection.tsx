import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageSquare, Lightbulb, Target } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: '1',
    title: 'Ask',
    desc: 'Type or snap a question.',
    icon: MessageSquare,
    color: '#E8F2FA',
  },
  {
    num: '2',
    title: 'Learn',
    desc: 'Get a clear, curriculum-aligned explanation.',
    icon: Lightbulb,
    color: '#E6E1F8',
  },
  {
    num: '3',
    title: 'Practice',
    desc: 'Take a quick test to lock it in.',
    icon: Target,
    color: '#A8DDD8',
  },
];

export default function HowItWorksSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          scrollTrigger: { trigger: section, start: 'top 80%', end: 'top 60%', scrub: 1 },
        }
      );

      const stepCards = stepsRef.current?.querySelectorAll('.step-card');
      if (stepCards) {
        gsap.fromTo(
          stepCards,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.15,
            duration: 0.5,
            scrollTrigger: { trigger: stepsRef.current, start: 'top 85%', end: 'top 50%', scrub: 1 },
          }
        );
      }

      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.6,
            scrollTrigger: { trigger: stepsRef.current, start: 'top 80%', end: 'top 50%', scrub: 1 },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative w-full py-20 bg-[#F2F5F9] dark:bg-gray-800 z-[100]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div ref={titleRef} className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white font-['Nunito']">
            How Shikkha AI works
          </h2>
        </div>

        <div ref={stepsRef} className="relative grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* Connector line (desktop) */}
          <div
            ref={lineRef}
            className="hidden sm:block absolute top-[60px] left-[20%] right-[20%] h-0.5 bg-gray-200 dark:bg-gray-700 origin-left"
          />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={i} className="step-card relative flex flex-col items-center text-center">
                {/* Number dot */}
                <div className="relative z-10 w-[60px] h-[60px] rounded-full flex items-center justify-center mb-4"
                  style={{ background: step.color }}
                >
                  <Icon size={24} className="text-gray-700" />
                </div>

                {/* Step number */}
                <span className="font-handwriting text-2xl text-green-500 mb-1">
                  {step.num}
                </span>

                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 max-w-[220px]">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
