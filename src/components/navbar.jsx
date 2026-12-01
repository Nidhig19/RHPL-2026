import { NavLink, useLocation } from 'react-router-dom';
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";
import { useEffect, useRef, useState } from 'react';
import logo from '../images/logo.png';

const primaryLinks = [
  { to: "/accepted_proposals", label: "Accepted Proposals" },
  { to: "/schedule", label: "Schedule" },
];

const secondaryLinks = [
  { to: "/venue", label: "Venue" },
  { to: "/important_dates", label: "Important Dates" },
  { to: "/registration", label: "Registration" },
  { to: "/local_information", label: "Local Information" },
  { to: "/poster_competition", label: "Poster Competition" },
  { to: "/organizers", label: "Organizers" },
  { to: "/panel_discussion", label: "Panel Discussion" },
  { to: "/previous_editions", label: "Previous Editions" },
];

const navLinkClass = (isActive) =>
  `block px-4 py-2.5 text-[18px] font-medium tracking-[0.04em] uppercase no-underline transition-colors ${
    isActive
      ? "text-[#b43d00] bg-[#ced9e6]/80"
      : "text-[#2b3442] hover:bg-[#cfd8e3]/70 hover:text-[#b43d00]"
  }`;

const DropdownItem = ({ to, label, onClick, className = "" }) => (
  <li className={className}>
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) => navLinkClass(isActive)}
    >
      {label}
    </NavLink>
  </li>
);

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuContainerRef = useRef(null);
  const location = useLocation();

  const fromProposalDetail =
    location.pathname.startsWith("/schedule/") &&
    location.state?.from === "proposals";

  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handlePointerDown = (event) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target)
      ) {
        setIsMenuOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <nav className="sticky top-0 z-40 border-b border-[#d6dbe3]/70 bg-[#e9eef7]/85 py-2 text-[#2b3442] shadow-[0_2px_10px_rgba(15,23,42,0.16)] backdrop-blur-md">
      <div className="mx-auto flex w-full items-center justify-between px-6 lg:px-12">
        <NavLink to="/" onClick={closeMenu} className="flex items-center">
          <img
            src={logo}
            alt="RHPL Logo"
            className="h-8 w-auto object-contain lg:h-10"
          />
        </NavLink>

        <div className="flex items-center justify-center space-x-6 text-center">
          {/* Primary desktop links (shown at xl and up) */}
          <div className="hidden items-center space-x-[26px] xl:flex">
            {primaryLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                onClick={closeMenu}
                className={({ isActive }) => {
                  const active = fromProposalDetail
                    ? to === "/accepted_proposals"
                    : isActive;
                  return `nav-link-rhpl text-[18px]${active ? " active" : ""}`;
                }}
              >
                {label}
              </NavLink>
            ))}
          </div>

          {/* Hamburger + dropdown */}
          <div ref={menuContainerRef} className="relative inline-block text-left">
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className={`flex items-center justify-center rounded-lg border p-2 transition-all duration-200 hover:bg-[#ff8c00]/10 hover:text-[#b43d00] ${
                isMenuOpen
                  ? "border-[#ff8c00]/30 bg-[#ff8c00]/10 text-[#cc5500]"
                  : "border-transparent bg-transparent text-[#2b3442]"
              }`}
            >
              {isMenuOpen ? (
                <IoClose className="text-xl" />
              ) : (
                <GiHamburgerMenu className="text-lg" />
              )}
            </button>

            <ul
              className={`fixed right-4 top-[72px] w-[calc(100vw-2rem)] rounded-xl border border-black/5 bg-white/95 p-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.1)] backdrop-blur-md transition duration-200 ease-in-out sm:w-72 lg:right-12 ${
                isMenuOpen
                  ? "translate-y-0 opacity-100"
                  : "pointer-events-none -translate-y-2 opacity-0"
              }`}
            >
              {/* Show primary links inside the menu whenever they aren't shown in the top bar */}
              {primaryLinks.map(({ to, label }) => (
                <DropdownItem
                  key={to}
                  to={to}
                  label={label}
                  onClick={closeMenu}
                  className="xl:hidden"
                />
              ))}

              {secondaryLinks.map(({ to, label }) => (
                <DropdownItem
                  key={to}
                  to={to}
                  label={label}
                  onClick={closeMenu}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
