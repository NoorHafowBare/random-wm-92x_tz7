import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X, User, Building2, LogIn, UserPlus, Recycle, Truck } from "lucide-react";
import DarkModeToggle from "./DarkModeToggle";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  const smoothScrollTo = (elementId) => {
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
    setIsOpen(false);
    setActiveDropdown(null);
  };

  const navItems = [
    { name: "Home", path: "/" },
    { 
      name: "About Us", 
      dropdown: [
        { name: "Our Mission", path: "/about/mission" },
        { name: "Our Story", path: "/about/story" },
        { name: "Our Team", path: "/about/team" },
        { name: "Impact Statement", path: "/about/impact" }
      ]
    },
    { 
      name: "Services", 
      dropdown: [
        { name: "Household Pickups", path: "/services/household" },
        { name: "Recycler Services", path: "/services/recycler" },
        { name: "Real-time Tracking", path: "/services/tracking" },
        { name: "Climate Reports", path: "/services/reports" }
      ]
    },
    { name: "Tools", path: "/tools" },
    { 
      name: "Advertising", 
      dropdown: [
        { name: "Overview", path: "/advertising/overview" },
        { name: "For Households", path: "/advertising/households" },
        { name: "For Recyclers", path: "/advertising/recycler" },
        { name: "For City Councils", path: "/advertising/councils" },
        { name: "Impact & Sustainability", path: "/advertising/impact" }
      ]
    },
    { name: "Contact Us", path: "/contact" },
    { 
      name: "Register", 
      icon: UserPlus,
      dropdown: [
        { 
          name: "Join as Household", 
          path: "/auth/register/household",
          icon: User,
          description: "For families and homes"
        },
        { 
          name: "Join as Recycler", 
          path: "/auth/register/recycler",
          icon: Recycle,
          description: "For recycling companies"
        },
        { 
          name: "Join as Driver", 
          path: "/auth/register/driver",
          icon: Truck,
          description: "For waste collection drivers"
        }
      ]
    },
    { 
      name: "Login", 
      path: "/auth/login",
      icon: LogIn
    }
  ];

  const isActivePath = (path) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <nav className="bg-white dark:bg-white shadow-[var(--shadow-medium)] sticky top-0 z-40 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            
            <div className="hidden sm:block">
              <span className="text-xl font-bold text-recycle-green">RecycleSmart</span>
              <p className="text-xs text-muted-foreground leading-tight">
                Smart Waste.<br />Smarter Africa.
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-4">
            {navItems.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => item.dropdown && setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  to={item.path}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    isActivePath(item.path)
                      ? "text-recycle-green bg-recycle-light-green"
                      : "text-foreground dark:text-black hover:text-recycle-goldfish hover:bg-muted"
                  }`}
                >
                  {item.icon && (
                    <item.icon className="w-4 h-4" />
                  )}
                  <span>{item.name}</span>
                  {item.dropdown && (
                    <ChevronDown 
                      className={`w-4 h-4 transition-transform duration-200 ${
                        activeDropdown === item.name ? "rotate-180" : ""
                      }`} 
                    />
                  )}
                </Link>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {item.dropdown && activeDropdown === item.name && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-2 w-64 bg-card rounded-lg shadow-[var(--shadow-large)] border border-border py-2 z-50"
                    >
                      {item.dropdown.map((subItem) => (
                        <Link
                          key={subItem.name}
                          to={subItem.path}
                          className="flex items-center px-4 py-3 text-sm text-foreground hover:bg-recycle-light-goldfish hover:text-recycle-goldfish transition-colors duration-200 group"
                          onClick={() => setActiveDropdown(null)}
                        >
                          {subItem.icon && (
                            <subItem.icon className="w-5 h-5 mr-3 text-recycle-green group-hover:text-recycle-goldfish transition-colors" />
                          )}
                          <div className="flex-1">
                            <div className="font-medium">{subItem.name}</div>
                            {subItem.description && (
                              <div className="text-xs text-muted-foreground mt-0.5">
                                {subItem.description}
                              </div>
                            )}
                          </div>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
            
            {/* Dark Mode Toggle */}
            <DarkModeToggle />
          </div>

          {/* Mobile menu button and dark mode */}
          <div className="lg:hidden flex items-center space-x-2">
            <DarkModeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-foreground hover:text-recycle-goldfish hover:bg-muted"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden py-4 border-t border-border"
            >
              {navItems.map((item) => (
                <div key={item.name} className="mb-2">
                  <div className="flex items-center justify-between">
                    <Link
                      to={item.path}
                      className={`flex-1 flex items-center space-x-2 px-4 py-3 rounded-md text-base font-medium ${
                        isActivePath(item.path)
                          ? "text-recycle-green bg-recycle-light-green"
                          : "text-foreground dark:text-black hover:text-recycle-goldfish hover:bg-muted"
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      {item.icon && (
                        <item.icon className="w-5 h-5" />
                      )}
                      <span>{item.name}</span>
                    </Link>
                    {item.dropdown && (
                      <button
                        onClick={() => setActiveDropdown(activeDropdown === item.name ? null : item.name)}
                        className="p-2 text-muted-foreground hover:text-recycle-goldfish"
                      >
                        <ChevronDown 
                          className={`w-4 h-4 transition-transform duration-200 ${
                            activeDropdown === item.name ? "rotate-180" : ""
                          }`} 
                        />
                      </button>
                    )}
                  </div>
                  {item.dropdown && activeDropdown === item.name && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="ml-4 mt-2 space-y-2 bg-muted/30 rounded-md p-2"
                    >
                      {item.dropdown.map((subItem) => (
                        <Link
                          key={subItem.name}
                          to={subItem.path}
                          className="flex items-center px-4 py-3 text-sm text-muted-foreground hover:text-recycle-goldfish hover:bg-secondary rounded transition-colors group"
                          onClick={() => {
                            setIsOpen(false);
                            setActiveDropdown(null);
                          }}
                        >
                          {subItem.icon && (
                            <subItem.icon className="w-4 h-4 mr-3 text-recycle-green group-hover:text-recycle-goldfish transition-colors" />
                          )}
                          <div className="flex-1">
                            <div className="font-medium">{subItem.name}</div>
                            {subItem.description && (
                              <div className="text-xs text-muted-foreground/70 mt-0.5">
                                {subItem.description}
                              </div>
                            )}
                          </div>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navigation;