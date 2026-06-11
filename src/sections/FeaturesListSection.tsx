import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Camera, MessageCircle, Mic, ClipboardList, BookOpen, Calendar, FileText, BarChart3 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  { icon: Camera, title: 'Question Solver', desc: 'Snap a photo or type a doubt. Get step-by-step explanations.', color: '#E8F2FA' },
  { icon: MessageCircle, title: 'AI Tutor', desc: 'Ask follow-up questions until it truly clicks.', color: '#E6E1F8' },
  { icon: Mic, title: 'Voice Tutor', desc: 'Talk to your tutor. Great for on-the-go revision.', color: '#F6B5C3' },
  { icon: ClipboardList, title: 'Smart Tests', desc: 'Adaptive MCQ practice with predicted readiness.', color: '#A8DDD8' },
  { icon: BookOpen, title: 'Subjects & Chapters', desc: 'Browse by subject, chapter, and topic.', color: '#F3C38D' },
  { icon: Calendar, title: 'Study Planner', desc: 'Daily plan that updates as you complete tasks.', color: '#E8F2FA' },
  { icon: FileText, title: 'Notes & Answers', desc: 'Reliable, curriculum-aligned notes.', color: '#E6E1F8' },
  { icon: BarChart3, title: 'Analytics', desc: 'Track accuracy, weak topics, and study time.', color: '#A8DDD8' },
];

export default function FeaturesListSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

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
          duration: 0.6,
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 55%',
            scrub: 1,
          },
        }
      );

      const cards = cardsRef.current?.querySelectorAll('.feature-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.5,
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 85%',
              end: 'top 50%',
              scrub: 1,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative w-full py-20 bg-white dark:bg-gray-900 z-[100]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div ref={titleRef} className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4 font-['Nunito']">
            Everything you need to study smarter
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-xl mx-auto">
            AI tools designed for HSC & SSC students.
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div
                key={i}
                className="feature-card p-5 rounded-[18px] bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 card-shadow hover:shadow-lg transition-shadow"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                  style={{ background: feature.color }}
                >
                  <Icon size={20} className="text-gray-700" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1.5">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
