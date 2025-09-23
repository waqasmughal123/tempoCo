
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { NAV_ITEMS, ROUTES } from "../utils/routes";
import { useNavigation } from "../utils/navigation";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { isCurrentRoute, isCurrentRouteGroup } = useNavigation();

  const isActive = (path) => isCurrentRoute(path);
  
  const isDropdownActive = (dropdownItems) => {
    return dropdownItems.some(item => isCurrentRoute(item.path));
  };

  return (
    <nav className="bg-[#ea5050] text-white max-h-[350px]">
      <div className="max-w-[1440px] mx-auto px-4 ">
        <div className="flex justify-between items-center h-24">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center focus:outline-none">
              <img
                src="https://assets.cdn.filesafe.space/LqTUmErkPAvVrppoLz9a/media/67494d8176f7c32675a82944.png"
                alt="Tempo Co Logo"
                style={{ width: "320px", height: "120px" }}
                className=""
                loading="lazy"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
          <ul className="flex items-center space-x-8 text-lg">
  {NAV_ITEMS.map((item) => (
    <li key={item.label} className="relative group">
      <Link
        to={item.path}
        className={`text-base font-semibold transition hover:text-[#F6B67A] focus:outline-none ${
          item.dropdown && isDropdownActive(item.dropdown) 
            ? 'text-[#F6B67A]' 
            : isActive(item.path) 
            ? 'text-[#F6B67A]' 
            : ''
        }`}
        target={item.target ? item.target : "_self"}
      >
        {item.label}
      </Link>
      {item.dropdown && (
        <ul className="absolute hidden group-hover:block bg-[#F8B87B] shadow-lg rounded-md mt-2 w-56 z-20 ">
          {item.dropdown.map((subItem) => (
            <li key={subItem.label}>
              <Link
                to={subItem.path}
                className={`block px-4 py-3 text-sm text-white hover:bg-[#F8B87B] hover:font-semibold hover:text-black focus:outline-none transition ${
                  isActive(subItem.path) ? 'bg-[#F8B87B] text-black font-semibold' : ''
                }`}
                target={subItem.target ? subItem.target : "_self"}
              >
                {subItem.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  ))}
</ul>
            {/* Careers Button (Outlined) */}
            <Link
              to={ROUTES.CAREER}
              className="px-6 py-3 border-2 border-white rounded-full font-semibold hover:bg-[#F6B67A] hover:border-[#F6B67A] transition text-base focus:outline-none"
            >
              Careers
            </Link>

            {/* Book Strategy Call Button (Filled) */}
            <Link
              to={ROUTES.STRATEGY_CALL}
              className="px-6 py-3 rounded-full bg-[#F5B76A] text-black font-semibold hover:bg-[#F6B67A] transition text-base focus:outline-none"
            >
              Book a VA Strategy Call
            </Link>
          </div>
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-white hover:bg-[#F6B67A] focus:outline-none"
            >
              <svg
                className={`${isMenuOpen ? "hidden" : "block"} h-8 w-8`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
              <svg
                className={`${isMenuOpen ? "block" : "hidden"} h-8 w-8`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-[#E75A4D] text-white px-4 py-3 space-y-3">
            {NAV_ITEMS.map((item) => (
              <div key={item.label}>
                  <Link
                    to={item.path}
                    className={`block text-lg font-medium focus:outline-none ${
                      item.dropdown && isDropdownActive(item.dropdown) 
                        ? "underline text-[#F6B67A]" 
                        : isActive(item.path) 
                        ? "underline text-[#F6B67A]" 
                        : "hover:text-[#F6B67A]"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                    target={item.target ? item.target : "_self"}
                  >
                  {item.label}
                </Link>
                {item.dropdown && (
                  <ul className="pl-4 mt-2 space-y-2">
                    {item.dropdown.map((subItem) => (
                      <li key={subItem.label}>
                        <Link
                          to={subItem.path}
                          className={`block text-base font-light text-white hover:bg-[#F8B87B] hover:font-bold hover:text-black px-4 py-2 rounded-md transition focus:outline-none ${
                            isActive(subItem.path) ? 'bg-[#F8B87B] text-black font-bold' : ''
                          }`}
                          onClick={() => setIsMenuOpen(false)}
                          target={subItem.target ? subItem.target : "_self"}
                        >
                          {subItem.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            <Link
              to={ROUTES.CAREER}
              className="block px-6 py-3 border-2 border-white rounded-full font-semibold text-center text-base hover:bg-[#F6B67A] hover:border-[#F6B67A] focus:outline-none"
              onClick={() => setIsMenuOpen(false)}
            >
              Careers
            </Link>
            <Link
              to={ROUTES.STRATEGY_CALL}
              className="block px-6 py-3 bg-[#F5B76A] text-black rounded-full font-semibold text-center text-base hover:bg-[#F6B67A] focus:outline-none"
              onClick={() => setIsMenuOpen(false)}
            >
              Book a VA Strategy Call
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;