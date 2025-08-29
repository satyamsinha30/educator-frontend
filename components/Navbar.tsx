import Link from 'next/link';
import { ThemeToggleButton } from './ThemeToggleButton'; // 1. Import the button

export const Navbar = () => {
  return (
    <nav className="bg-white border-b border-gray-200 dark:bg-gray-900 dark:border-gray-700">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-2xl font-bold text-gray-900 dark:text-white">
            Educator
          </Link>

          <div className="flex items-center space-x-6">
            <Link href="/" className="text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-500">
              Home
            </Link>
            <Link href="/roadmap" className="text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-500">
              Roadmap
            </Link>
            <ThemeToggleButton /> {/* 2. Add the button here */}
          </div>
        </div>
      </div>
    </nav>
  );
};