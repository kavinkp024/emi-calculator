import React, { useEffect, useState } from "react";

const CookieConsent: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const accepted = localStorage.getItem("cookie_consent");
      if (!accepted) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const accept = () => {
    try { localStorage.setItem("cookie_consent", "1"); } catch { /* storage unavailable, banner just won't persist dismissal */ }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 md:left-auto md:right-8 md:bottom-8 z-50"
    >
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-white/10 p-4 rounded-lg shadow-lg flex items-center justify-between gap-4">
        <div className="text-sm text-gray-700 dark:text-gray-200">
          We use cookies and similar technologies to improve site performance and
          provide analytics. By continuing to use the site you agree to our use of cookies.
        </div>
        <div className="ml-2 flex-shrink-0">
          <button
            onClick={accept}
            className="min-h-[40px] bg-sky-600 hover:bg-sky-500 text-white px-4 py-1.5 rounded-md text-sm font-medium cursor-pointer"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
