import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    name: 'Free',
    price: '৳0',
    period: '/month',
    description: 'Get started with basic features.',
    features: [
      { text: '10 AI questions/day', included: true },
      { text: 'Limited notes & tests', included: true },
      { text: 'Basic planner', included: true },
      { text: 'Community support', included: true },
      { text: 'Advanced analytics', included: false },
      { text: 'Unlimited AI tutor', included: false },
    ],
    cta: 'Start Free',
    primary: false,
  },
  {
    name: 'Premium',
    price: '৳299',
    period: '/month',
    description: 'Unlock your full potential.',
    features: [
      { text: 'Unlimited AI tutor', included: true },
      { text: 'Full notes & model tests', included: true },
      { text: 'Advanced analytics', included: true },
      { text: 'Smart planner + reminders', included: true },
      { text: 'Voice tutor access', included: true },
      { text: 'Priority support', included: true },
    ],
    cta: 'Go Premium',
    primary: true,
  },
];

export default function PricingSection() {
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
          duration: 0.5,
          scrollTrigger: { trigger: section, start: 'top 80%', end: 'top 60%', scrub: 1 },
        }
      );

      const cards = cardsRef.current?.querySelectorAll('.pricing-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.5,
            scrollTrigger: { trigger: cardsRef.current, start: 'top 85%', end: 'top 55%', scrub: 1 },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="relative w-full py-20 bg-white dark:bg-gray-900 z-[100]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div ref={titleRef} className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4 font-['Nunito']">
            Choose your plan
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Start free, upgrade when you're ready.
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`pricing-card rounded-[22px] p-6 ${
                plan.primary
                  ? 'bg-green-50 dark:bg-green-900/20 border-2 border-green-500'
                  : 'bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700'
              } card-shadow`}
            >
              <div className="mb-4">
                <span className={`text-sm font-medium px-3 py-1 rounded-full ${
                  plan.primary ? 'bg-green-500 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                }`}>
                  {plan.name}
                </span>
              </div>

              <div className="mb-4">
                <span className="text-4xl font-bold text-gray-900 dark:text-white">
                  {plan.price}
                </span>
                <span className="text-gray-400 text-sm">{plan.period}</span>
              </div>

              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                {plan.description}
              </p>

              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-2.5">
                    {feature.included ? (
                      <Check size={16} className="text-green-500 flex-shrink-0" />
                    ) : (
                      <X size={16} className="text-gray-300 flex-shrink-0" />
                    )}
                    <span className={`text-sm ${feature.included ? 'text-gray-700 dark:text-gray-300' : 'text-gray-400 dark:text-gray-500'}`}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full rounded-full ${
                  plan.primary
                    ? 'bg-green-500 hover:bg-green-600 text-white'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
