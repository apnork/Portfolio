import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';

/**
 * Navigation bar component with responsive mobile menu
 * Clean, minimal navigation focused on conversion
 */
const Navbar = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { path: '/about', label: 'About' },
    { path: '/skills', label: 'Skills' },
    { path: '/projects', label: 'Projects' },
    { path: '/blogs', label: 'Blogs' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-bgCard shadow-sm sticky top-0 z-50 border-b border-borderSubtle">
      <div className="container-custom">
        <div className="flex justify-between items-center h-16">
          {/* Brand / Home Link */}
          <Link to="/" className="text-xl font-bold text-textPrimary hover:text-primary transition-colors duration-200">
            Sudhanshu Singh
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {/* Navigation Links */}
            <div className="flex space-x-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 text-sm font-medium transition-colors duration-200 relative ${
                    isActive(link.path)
                      ? 'text-primary'
                      : 'text-textSecondary hover:text-primary'
                  }`}
                >
                  {link.label}
                  {isActive(link.path) && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-primary" />
                  )}
                </Link>
              ))}
            </div>

            {/* CTA Button */}
            <Link
              to="/contact"
              className="btn-primary"
            >
              Book a Call
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-textSecondary hover:text-primary transition-colors duration-200"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-borderSubtle">
            {/* Navigation Links */}
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive(link.path)
                    ? 'text-primary bg-bgSoft'
                    : 'text-textSecondary hover:text-primary hover:bg-bgPage'
                }`}
              >
                {link.label}
              </Link>
            ))}
            
            {/* Mobile CTA Button */}
            <div className="px-3 pt-4">
              <Link
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="btn-primary w-full text-center block"
              >
                Book a Call
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

