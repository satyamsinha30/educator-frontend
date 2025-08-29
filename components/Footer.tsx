export const Footer = () => {
  // Get the current year
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-200 dark:bg-gray-900 dark:border-gray-700">
      <div className="container mx-auto px-4 py-6">
        <p className="text-center text-sm text-gray-500 dark:text-gray-400">
          © {currentYear} Educator. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};