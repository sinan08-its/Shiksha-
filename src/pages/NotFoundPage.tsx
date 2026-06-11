import { Link } from 'react-router';
import { Button } from '@/components/ui/button';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F2F5F9] dark:bg-gray-900 px-4">
      <div className="text-center">
        <div className="w-24 h-24 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl font-bold text-green-500">404</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 font-['Nunito']">
          Page not found
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-sm mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link to="/">
            <Button variant="outline" className="rounded-full">
              <Home size={16} className="mr-2" />
              Go Home
            </Button>
          </Link>
          <button onClick={() => window.history.back()}>
            <Button className="bg-green-500 hover:bg-green-600 text-white rounded-full">
              <ArrowLeft size={16} className="mr-2" />
              Go Back
            </Button>
          </button>
        </div>
      </div>
    </div>
  );
}
