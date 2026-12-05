"use client";
import dynamic from 'next/dynamic';
import useTheme from '../hooks/useTheme';

const FiSun = dynamic(() => import('react-icons/fi').then((mod) => mod.FiSun), {
  ssr: false,
  loading: () => <span className="block w-5 h-5" />,
});
const FiMoon = dynamic(() => import('react-icons/fi').then((mod) => mod.FiMoon), {
  ssr: false,
  loading: () => <span className="block w-5 h-5" />,
});

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={isDark}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="flex items-center justify-center w-11 h-11 rounded-full text-gray-600 hover:bg-gray-100 hover:text-sky-600 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-sky-400 transition-colors cursor-pointer"
    >
      {isDark ? <FiSun size={20} /> : <FiMoon size={20} />}
    </button>
  );
};

export default ThemeToggle;
