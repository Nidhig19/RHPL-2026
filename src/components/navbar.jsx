import { NavLink, useLocation } from 'react-router-dom';
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";
import { useEffect, useRef, useState } from 'react';
import logo from '../images/logo.png';


const navLinkClass = (isActive, mobile = false) =>
  `block px-4 py-2.5 font-medium tracking-[0.04em] uppercase no-underline transition-colors whitespace-nowrap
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
    { to: "/panel_discussion", label: "Panel Discussion" },
    { to: "/schedule", label: "Schedule" },
    { to: "/registration", label: "Registration" },
    { to: "/poster_competition", label: "Poster Competition" },
    { to: "/local_information", label: "Local Information" },
    { to: "/organizers", label: "Organizers" },
  ];


  const desktopDropdown = [
    { to: "/submit_proposal", label: "Submit a Proposal" },
    { to: "/important_dates", label: "Important Dates" },
    { to: "/venue", label: "Venue" },
    { to: "/previous_editions", label: "Previous Editions" },
  ];


  const mobileDropdown = [
    ...desktopLinks,
    ...desktopDropdown,
  ];


  return (
    <nav className="sticky top-0 bg-[#e9eef7]/85 backdrop-blur-md text-[#2b3442]
border-[#d6dbe3]/70 py-2 shadow-[0_2px_10px_rgba(15,23,42,0.16)] border-b z-50">
      <div className="
    w-full
    mx-auto
    flex
    justify-between
    items-center
    px-4
    xl:px-10
    gap-4
    xl:gap-6
">


        <NavLink to="/" onClick={handleLinkClick} className="flex items-center shrink-0">
          <img src={logo} alt="RHPL Logo" className="h-7 xl:h-8 2xl:h-10 w-auto max-w-full object-contain" />
        </NavLink>


        {/* Spacing between the links block and hamburger button tightens on smaller laptops */}
        <div className="flex flex-1 justify-end items-center gap-3 xl:gap-6 2xl:gap-8 min-w-0">


          {/* The 7 links: visible from 1024px (lg) up. Gaps scale with screen width. */}
          <div className="hidden lg:flex flex-1 justify-evenly items-center gap-4 xl:gap-5 2xl:gap-8 min-w-0">
            {desktopLinks.map(({ to, label }) => (
              <NavLink key={to} to={to} onClick={handleLinkClick}
                className={({ isActive }) => {
                  const active = fromProposalDetail
                    ? to === "/accepted_proposals"
                    : isActive;
                  return `nav-link-rhpl${active ? " active" : ""}`;
                }}
              >
                {label}
              </NavLink>
            ))}
          </div>


          {/* Hamburger + dropdowns */}
          <div ref={dropdownRef} className='relative inline-block shrink-0'>
            <button
              type="button"
              onClick={handleBGClick}
              aria-label="Toggle Menu"
              className={`w-9 h-9 flex items-center justify-center rounded-lg transition-all duration-200 text-[#2b3442] hover:text-[#b43d00] hover:bg-[#ff8c00]/10 border ${isBGClicked ? "bg-[#ff8c00]/10 border-[#ff8c00]/30 text-[#cc5500]" : "bg-transparent border-transparent"}`}
            >
              {isBGClicked ? <IoClose className="text-xl shrink-0" /> : <GiHamburgerMenu className="text-lg shrink-0" />}
            </button>


            {/* Below 1024px (phones + portrait tablets): all 11 links, wide on phones, w-64 on tablets */}
            <ul
              className={`max-h-[calc(100dvh-88px)] overflow-y-auto block lg:hidden w-[calc(100vw-32px)] md:w-64 md:max-w-[16rem] fixed right-4 xl:right-10 top-[64px] bg-white/95 backdrop-blur-md border border-black/10 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.12)] p-1.5 transition ease-in-out duration-200 ${isBGClicked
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

            {/* 1024px and up (landscape tablets / laptops / desktops): only the 4 extra links, compact w-64 */}
            <ul
              className={`max-h-[calc(100dvh-88px)] overflow-y-auto hidden lg:block w-64 fixed right-4 xl:right-10 top-[64px] bg-white/95 backdrop-blur-md border border-black/10 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.12)] p-1.5 transition ease-in-out duration-200 ${isBGClicked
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
          </div>


        </div>
      </div>
    </nav>
  );
};


export default Navbar;