import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import './ComponentsStyles/Navbar02.css';
import ServiceList from "../DB/AllServicesList";
import clogo from '../Assets/logo.png';
import { IoClose } from "react-icons/io5";
import { IoMdArrowDropdown, IoMdArrowDropup } from "react-icons/io";

const SecondaryNavbar = ({ inDashboard }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [showPrimary, setShowPrimary] = useState(true);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isTabletView, setIsTabletView] = useState(
    window.innerWidth >= 769 && window.innerWidth <= 1024
  );

  const [isMidScreen, setIsMidScreen] = useState(window.innerWidth >= 1024 && window.innerWidth <= 1430);

  useEffect(() => {
    const handleResize = () => {
      setIsMidScreen(window.innerWidth >= 1024 && window.innerWidth <= 1430);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);


  const location = useLocation();

  const toggleMenu = () => setMenuOpen(prev => !prev);

  const closeMenu = () => {
    setMenuOpen(false);
    setIsServicesOpen(false);
    setOpenDropdown(null);
  };

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : 'auto';
  }, [menuOpen]);

  
  useEffect(() => {
    closeMenu();
  }, [location.pathname]);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY <= 0) {
        setShowPrimary(true);
        setIsSticky(false);
      } else if (currentScrollY > lastScrollY) {
        setShowPrimary(false);
        setIsSticky(true);
      } else {
        setShowPrimary(true);
        setIsSticky(true);
      }
      lastScrollY = currentScrollY;
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsTabletView(window.innerWidth >= 769 && window.innerWidth <= 1024);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      const navbar = document.querySelector(".secondary-navbar");
      if (navbar && !navbar.contains(event.target)) {
        closeMenu();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleServicesToggle = () => {
    setIsServicesOpen(prev => !prev);
  };

  const handleDropdownToggle = (menuName) => {
    setOpenDropdown(prev => (prev === menuName ? null : menuName));
  };

  const ServiceItem = ({ service, parentPath = "" }) => {
    const [isOpen, setIsOpen] = useState(false);
    const fullPath = `${parentPath}/${service.path}`;
    const hasChildren = service.children && service.children.length > 0;

    return (
      <li className="dropdown-item">
        {hasChildren ? (
          <>
            <span
              onClick={() => setIsOpen(prev => !prev)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "5px",
                cursor: "pointer",
                marginLeft: "6px"
              }}
            >
              {service.name} {isOpen ? <IoMdArrowDropup /> : <IoMdArrowDropdown />}
            </span>

            {isOpen && (
              <ul className="sub-dropdown">
                {service.children.map((child, i) => (
                  <ServiceItem key={i} service={child} parentPath={fullPath} />
                ))}
              </ul>
            )}
          </>
        ) : (
          <Link
            to={`/service${fullPath}`}
            className={location.pathname === `/service${fullPath}` ? "active" : ""}
            onClick={closeMenu}
          >
            {service.name}
          </Link>
        )}
      </li>
    );
  };

  const renderServices = (services) => (
    <ul className="dropdown-menu">
      {services.map((service, i) => (
        <ServiceItem key={i} service={service} />
      ))}
    </ul>
  );

  const coreTabs = [
    { path: "/", label: "Home" },
     // { path: "/collection", label: "Home Collection" },
    {path: "/home-collection", label: "Home Collection"},
    { path: "/view-reports", label: "View Report" },
    { path: "/test-packages", label: "Tests" },
    { path: "/OurPackagesPage", label: "Health Package" },
    { label: "Services", dropdown: true },
    { path: "/corporate-wellness", label: "Corporate Wellness" }
  ];


  const aboutDropdownItems = [
    { path: "/about-us", label: "About Us" },
    { path: "/all-members", label: "Our Key Members" },
    { path: "/contact-us", label: "Our Branches" },
  ];

  // if (isMidScreen) {
  //   aboutDropdownItems.push({ path: "/corporate-wellness", label: "Corporate Wellness" });
  // }

  const otherTabs = [
    { path: "/doctors-grid", label: "OPD" },
    { path: "/faqs", label: "FAQs" },
    { path: "https://rbdiagnostic.com/rbmembership/", label: "Membership" },
    {
      label: "About Us",
      dropdown: true,
      children: aboutDropdownItems,
    },
    ...(!isMidScreen ? [{ path: "/corporate-wellness", label: "Corporate Wellness" }] : []),
    { path: "/login", label: "Login" },
  ];


  const DropdownItem = ({ item, parentPath = "" }) => {
    const [isOpen, setIsOpen] = useState(false);
    const fullPath = `${parentPath}${item.path || ""}`;
    const hasChildren = item.children && item.children.length > 0;

    return (
      <li className="dropdown-item">
        {hasChildren ? (
          <>
            <span
              onClick={() => setIsOpen(prev => !prev)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "5px",
                cursor: "pointer",
                marginLeft: "6px"
              }}
            >
              {item.label} {isOpen ? <IoMdArrowDropup /> : <IoMdArrowDropdown />}
            </span>

            {isOpen && (
              <ul className="sub-dropdown">
                {item.children.map((child, i) => (
                  <DropdownItem key={i} item={child} parentPath={fullPath} />
                ))}
              </ul>
            )}
          </>
        ) : (
          <Link
            to={fullPath}
            className={location.pathname === fullPath ? "active" : ""}
            onClick={closeMenu}
          >
            {item.label}
          </Link>
        )}
      </li>
    );
  };

  const renderDropdown = (items) => (
    <ul className="dropdown-menu">
      {items.map((item, i) => (
        <DropdownItem key={i} item={item} />
      ))}
    </ul>
  );
  return (
    <div className={`secondary-navbar ${isSticky ? (showPrimary ? 'sticky with-primary' : 'sticky no-primary') : 'below-primary'}`}>
      <div className="menu-toggle-wrapper">
        <div className="toggle-logo" style={{ visibility: inDashboard ? "hidden" : '' }}>
          <img src={clogo} alt="Company Logo" />
        </div>
        <div className="menu-toggle" onClick={toggleMenu} role="button" tabIndex={0}>
          {menuOpen ? <IoClose /> : <div className="bar-div">
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>}
        </div>
      </div>

      <ul className={`nav-menu ${menuOpen ? "open" : ""} ${isSticky ? "scrolled" : ""}`}>
        {coreTabs.map((tab, idx) => (
          <li key={idx} className={tab.dropdown ? "dropdown" : ""}>
            {!tab.dropdown ? (
              <Link to={tab.path} className={location.pathname === tab.path ? "active" : ""} onClick={closeMenu}>
                {tab.label}
              </Link>
            ) : (
              <>
                <span onClick={handleServicesToggle} style={{ display: "flex", alignItems: "center", gap: "5px", cursor: "pointer" }}>
                  {tab.label} {isServicesOpen ? <IoMdArrowDropup /> : <IoMdArrowDropdown />}
                </span>
                {isServicesOpen && renderServices(ServiceList)}
              </>
            )}
          </li>
        ))}

        {otherTabs.map((tab, idx) => (
          <li key={idx} className={tab.dropdown ? "dropdown" : ""}>
            {!tab.dropdown ? (
              <Link
                to={tab.path}
                className={location.pathname === tab.path ? "active" : ""}
                onClick={closeMenu}
              >
                {tab.label}
              </Link>
            ) : (
              <>
                <span
                  onClick={() => handleDropdownToggle(tab.label)}
                  style={{ display: "flex", alignItems: "center", gap: "5px", cursor: "pointer" }}
                >
                  {tab.label} {openDropdown === tab.label ? <IoMdArrowDropup /> : <IoMdArrowDropdown />}
                </span>
                {openDropdown === tab.label && renderDropdown(tab.children)}
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SecondaryNavbar;