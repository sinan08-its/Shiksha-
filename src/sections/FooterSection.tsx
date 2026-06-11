import { Link } from 'react-router';
import { GraduationCap, Github, Twitter, Youtube } from 'lucide-react';

const footerLinks = {
  Product: [
    { label: 'Subjects', href: '/subjects' },
    { label: 'Notes', href: '#' },
    { label: 'Tests', href: '/mcq-practice' },
    { label: 'Planner', href: '/study-planner' },
  ],
  Company: [
    { label: 'Pricing', href: '#pricing' },
    { label: 'Contact', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Careers', href: '#' },
  ],
  Legal: [
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
    { label: 'Cookies', href: '#' },
  ],
};

export default function FooterSection() {
  return (
    <footer className="relative w-full py-12 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 z-[100]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="sm:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                <div className="flex gap-0.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                </div>
              </div>
              <span className="text-lg font-bold text-gray-900 dark:text-white font-['Nunito']">
                Shikkha AI
              </span>
            </Link>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              AI learning platform for Bangladeshi students.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-3 text-sm">
                {category}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-gray-500 dark:text-gray-400 hover:text-green-500 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-gray-100 dark:border-gray-800">
          <p className="text-xs text-gray-400 mb-4 sm:mb-0">
            &copy; 2026 Shikkha AI. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-gray-400 hover:text-green-500 transition-colors">
              <Twitter size={18} />
            </a>
            <a href="#" className="text-gray-400 hover:text-green-500 transition-colors">
              <Github size={18} />
            </a>
            <a href="#" className="text-gray-400 hover:text-green-500 transition-colors">
              <Youtube size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
