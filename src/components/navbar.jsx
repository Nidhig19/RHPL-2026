import { NavLink, useLocation } from 'react-router-dom';
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";
import { useEffect, useRef, useState } from 'react';
import logo from '../images/logo.png';

const navLinkClass = (isActive, mobile = false) =>
  `block px-4 py-2.5 font-medium tracking-[0.04em] uppercase no-underline transition-colors
  ${mobile ? "text-[18px]" : "text-[18px]"}
  ${isActive ? "text-[#b43d00] bg-[#ced9e6]/80" : "text-[#2b3442] hover:bg-[#cfd8e3]/70 hover:text-[#b43d00]"}`;

const DropdownItem = ({ to, label, mobile = false, onClick }) => (
  <li>
    <NavLink to={to} onClick={onClick}
      className={({ isActive }) => navLinkClass(isActive, mobile)}>
      {label}
    </NavLink>
  </li>
);

const Navbar = () => {
  const [isBGClicked, setIsBGClicked] = useState(false);
  const dropdownRef = useRef(null);
  const handleBGClick = () => setIsBGClicked((prev) => !prev);
  const handleLinkClick = () => setIsBGClicked(false);
  const location = useLocation();
  const fromProposalDetail =
    location.pathname.startsWith("/schedule/") &&
    location.state?.from === "proposals";

  useEffect(() => {
    if (!isBGClicked) return;

    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsBGClicked(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isBGClicked]);

  const desktopLinks = [
    { to: "/accepted_proposals", label: "Accepted Proposals" },
    { to: "/schedule", label: "Schedule" },
    // { to: "/registration", label: "Registration" },
    // { to: "/local_information", label: "Local Information" },
  ];

  const desktopDropdown = [
    { to: "/venue", label: "Venue" },
    { to: "/important_dates", label: "Important Dates" },
    { to: "/registration", label: "Registration" },
    { to: "/local_information", label: "Local Information" },
    { to: "/poster_competition", label: "Poster Competition" },
    { to: "/organizers", label: "Organizers" },
    { to: "/panel_discussion", label: "Panel Discussion" },
    { to: "/previous_editions", label: "Previous Editions" },
    // { to: "/submit_proposal", label: "Submit a Proposal" },
    // { to: "/gallery", label: "Gallery" },
  ];

  const mobileDropdown = [
    { to: "/registration", label: "Registration" },
    { to: "/accepted_proposals", label: "Accepted Proposals" },
    { to: "/schedule", label: "Schedule" },
    { to: "/venue", label: "Venue" },
    { to: "/panel_discussion", label: "Panel Discussion" },
    { to: "/important_dates", label: "Important Dates" },
    { to: "/poster_competition", label: "Poster Competition" },
    { to: "/organizers", label: "Organizers" },
    { to: "/previous_editions", label: "Previous Editions" },
    // { to: "/gallery", label: "Gallery" },
    { to: "/local_information", label: "Local Information" },
    // { to: "/submit_proposal", label: "Submit a Proposal" },
  ];

  return (
    <nav className="sticky top-0 bg-[#e9eef7]/85 backdrop-blur-md text-[#2b3442]
border-[#d6dbe3]/70 py-2 shadow-[0_2px_10px_rgba(15,23,42,0.16)] border-b z-40">
      <div className="
    w-full
    mx-auto
    flex
    justify-between
    items-center
    px-6
    lg:px-12
">

        <NavLink to="/" onClick={handleLinkClick} className="flex items-center">
          <img src={logo} alt="RHPL Logo" className="h-8 lg:h-10 w-auto max-w-full object-contain" />
        </NavLink>

        <div className="flex justify-center items-center space-x-6 text-center">

          {/* Tablet & desktop nav links */}
          <div className='hidden md:flex space-x-[26px] items-center'>
            {desktopLinks.map(({ to, label }) => (
              <NavLink key={to} to={to} onClick={handleLinkClick}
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

          {/* Hamburger + dropdowns */}
          <div ref={dropdownRef} className='relative inline-block'>
            <button
              type="button"
              onClick={handleBGClick}
              className={`border-none flex items-center justify-center p-2 rounded-lg transition-all duration-200 text-[#2b3442] hover:text-[#b43d00] hover:bg-[#ff8c00]/10 border ${isBGClicked ? "bg-[#ff8c00]/10 border-[#ff8c00]/30 text-[#cc5500]" : "bg-transparent border-transparent"}`}
            >
              {isBGClicked ? <IoClose className="text-xl" /> : <GiHamburgerMenu className="text-lg" />}
            </button>

            {/* Tablet & desktop hamburger dropdown */}
            <ul
              className={`hidden md:block w-[calc(100vw-32px)] fixed right-4 top-[72px] bg-white/95 backdrop-blur-md border border-black/5 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] p-1.5 transition ease-in-out duration-200 ${isBGClicked
                ? "opacity-100 translate-y-0"
                : "opacity-0 -translate-y-2 pointer-events-none"
                }`}
            >
              {desktopDropdown.map(({ to, label }) => (
                <DropdownItem
                  key={to}
                  to={to}
                  label={label}
                  onClick={handleLinkClick}
                />
              ))}
            </ul>

            {/* Mobile hamburger dropdown */}
            <ul
              className={`block md:hidden w-[calc(100vw-32px)] fixed right-4 top-[72px] bg-white/95 backdrop-blur-md border border-black/5 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] p-1.5 transition ease-in-out duration-200 ${isBGClicked
                ? "opacity-100 translate-y-0"
                : "opacity-0 -translate-y-2 pointer-events-none"
                }`}
            >
              {mobileDropdown.map(({ to, label }) => (
                <DropdownItem
                  key={to}
                  to={to}
                  label={label}
                  mobile
                  onClick={handleLinkClick}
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
