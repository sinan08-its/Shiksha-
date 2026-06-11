import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

gsap.registerPlugin(ScrollTrigger);

export default function CTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: { trigger: section, start: 'top 80%', end: 'top 55%', scrub: 1 },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success('Thanks! Check your email to get started.');
      setEmail('');
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 bg-[#E8F2FA] dark:bg-gray-800 z-[100]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div
          ref={cardRef}
          className="bg-white dark:bg-gray-900 rounded-[22px] p-8 sm:p-12 card-shadow-lg"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3 font-['Nunito']">
                Start studying smarter today.
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-2">
                Join thousands of Bangladeshi students using Shikkha AI.
              </p>
              <p className="text-sm text-gray-400">
                No credit card required.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-full h-12 px-5"
              />
              <Button
                type="submit"
                className="w-full h-12 bg-green-500 hover:bg-green-600 text-white rounded-full font-medium"
              >
                Create Free Account
              </Button>
              <p className="text-center text-xs text-gray-400">
                Already have an account?{' '}
                <Link to="/login" className="text-green-500 hover:underline">
                  Log in
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
