import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    q: 'Is Shikkha AI aligned with the Bangladesh curriculum?',
    a: 'Yes, all our content is aligned with the NCTB curriculum for HSC and SSC. Our AI only uses NCTB textbooks, board questions, and model tests to generate answers.',
  },
  {
    q: 'Can I use it in Bangla?',
    a: 'Absolutely! Shikkha AI supports Bangla, English, and mixed Bangla-English. You can ask questions in any of these languages.',
  },
  {
    q: 'How does the AI tutor help?',
    a: 'The AI tutor provides step-by-step explanations, answers follow-up questions, and adapts to your learning pace. It uses RAG (Retrieval Augmented Generation) to provide accurate, source-based answers.',
  },
  {
    q: 'What subjects are covered?',
    a: 'For HSC: Physics, Chemistry, Biology, Higher Mathematics, ICT, Bangla, and English. For SSC: General Science, Mathematics, Bangla, English, and ICT.',
  },
  {
    q: 'Is there a free version?',
    a: 'Yes! The free plan includes 10 AI questions per day, limited notes and tests, and a basic planner. Upgrade to Premium for unlimited access.',
  },
  {
    q: 'How do I cancel premium?',
    a: 'You can cancel anytime from your account settings. Your premium access will continue until the end of your billing period.',
  },
];

export default function FAQSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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

      const items = itemsRef.current?.querySelectorAll('.faq-item');
      if (items) {
        gsap.fromTo(
          items,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.4,
            scrollTrigger: { trigger: itemsRef.current, start: 'top 85%', end: 'top 55%', scrub: 1 },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="relative w-full py-20 bg-white dark:bg-gray-900 z-[100]"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div ref={titleRef} className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white font-['Nunito']">
            Frequently asked questions
          </h2>
        </div>

        <div ref={itemsRef} className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="faq-item border border-gray-100 dark:border-gray-700 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <span className="text-sm font-medium text-gray-900 dark:text-white pr-4">
                  {faq.q}
                </span>
                <ChevronDown
                  size={18}
                  className={`text-gray-400 flex-shrink-0 transition-transform ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === i && (
                <div className="px-5 pb-4">
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
