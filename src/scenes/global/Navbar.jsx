import { HomeIcon, Moon, Sun } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";

const NAV_ITEMS = [
  { label: "Home", to: "/", mobileIcon: <HomeIcon className="h-5 w-5" /> },
  { label: "Experience", to: "/experience" },
  { label: "Technology", to: "/technology", hideOnMobile: true },
  { label: "Study", to: "/study" },
  {
    label: "Me",
    to: "/about",
    hideOnMobile: true,
    dropdown: [
      { label: "My Trip", to: "/#trip" },
      { label: "Hobbies", to: "/#hobbies" },
    ],
  },
];

const linkClass =
  "cursor-pointer rounded-2xl px-4 py-2 transition whitespace-nowrap";

const Navbar = () => {
  const { pathname, hash } = useLocation();
  const { darkMode, toggleTheme } = useTheme();

  const isItemActive = (to) => {
    if (to.startsWith("/#")) {
      return pathname === "/" && hash === to.slice(1);
    }
    return pathname === to && !hash;
  };

  return (
    <>
      {/* Desktop Floating Top Pill Navbar */}
      <nav
        aria-label="Primary Navigation"
        className="font-heading fixed top-4 left-1/2 z-50 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-gray-200 bg-white/80 px-3 py-2 shadow-xl backdrop-blur-md transition md:flex dark:border-gray-800 dark:bg-gray-900/80"
      >
        {NAV_ITEMS.map((item) => {
          const active = isItemActive(item.to);
          const activeStyle = active
            ? "bg-yellow-500 text-black font-medium"
            : "text-gray-700 hover:bg-gray-200/80 dark:text-gray-200 dark:hover:bg-gray-800";

          if (item.dropdown) {
            return (
              <div key={item.label} className="group relative">
                <Link
                  to={item.to}
                  className={`inline-block ${linkClass} ${activeStyle}`}
                >
                  {item.label}
                </Link>
                <div className="invisible absolute top-full left-0 w-44 pt-2 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
                  <ul className="space-y-1 rounded-2xl border border-gray-200 bg-white p-2 shadow-xl dark:border-gray-800 dark:bg-gray-900">
                    {item.dropdown.map((subItem) => (
                      <li key={subItem.label}>
                        <Link
                          to={subItem.to}
                          className="hover:text-secondary block rounded-xl px-3 py-2 text-gray-700 transition hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800"
                        >
                          {subItem.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          }

          return (
            <Link
              key={item.label}
              to={item.to}
              className={`${linkClass} ${activeStyle}`}
            >
              {item.label}
            </Link>
          );
        })}

        {/* Desktop Theme Toggle */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle Dark Mode"
          className="ml-1 cursor-pointer rounded-full p-2 text-gray-700 transition hover:bg-gray-200/80 dark:text-yellow-400 dark:hover:bg-gray-800"
        >
          {darkMode ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </button>
      </nav>

      {/* Mobile Bottom Floating Pill Navbar */}
      <nav
        aria-label="Mobile Navigation"
        className="font-heading fixed inset-x-3 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-50 mx-auto flex max-w-md items-center justify-around rounded-full border border-gray-200 bg-white/95 px-2 py-2 shadow-xl md:hidden dark:border-gray-800 dark:bg-gray-900/95"
      >
        {NAV_ITEMS.filter((item) => !item.hideOnMobile).map((item) => {
          const active = isItemActive(item.to);
          return (
            <Link
              key={item.label}
              to={item.to}
              aria-label={item.label}
              className={`${linkClass} ${
                active
                  ? "bg-yellow-500 font-medium text-black"
                  : "text-gray-700 hover:bg-gray-200/80 dark:text-gray-200 dark:hover:bg-gray-800"
              }`}
            >
              {item.mobileIcon ?? item.label}
            </Link>
          );
        })}

        {/* Mobile Theme Toggle */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle Dark Mode"
          className="cursor-pointer rounded-full p-2 text-gray-700 transition hover:bg-gray-200/80 dark:text-yellow-400 dark:hover:bg-gray-800"
        >
          {darkMode ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </button>
      </nav>
    </>
  );
};

export default Navbar;
