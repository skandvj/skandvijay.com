import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Menu,
  X,
  User,
  Briefcase,
  Code,
  FileText,
  Mail,
  Camera,
  BookOpen,
  GraduationCap,
} from 'lucide-react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    if (!isHome) return;

    const handleScroll = () => {
      setScrollY(window.scrollY);

      const sections = [
        'hero',
        'about',
        'experience',
        'education',
        'skills',
        'projects',
        'blog',
        'gallery',
        'contact',
      ];
      const currentSection = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });

      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  useEffect(() => {
    if (!isHome) {
      const onScroll = () => setScrollY(window.scrollY);
      window.addEventListener('scroll', onScroll);
      return () => window.removeEventListener('scroll', onScroll);
    }
  }, [isHome]);

  const navItems = [
    { href: 'about', label: 'About', icon: User },
    { href: 'experience', label: 'Experience', icon: Briefcase },
    { href: 'education', label: 'Education', icon: GraduationCap },
    { href: 'skills', label: 'Expertise', icon: Code },
    { href: 'projects', label: 'Projects', icon: FileText },
    { href: 'blog', label: 'Blog', icon: BookOpen },
    { href: 'gallery', label: 'Gallery', icon: Camera },
    { href: 'contact', label: 'Contact', icon: Mail },
  ];

  const scrollToSection = (sectionId: string) => {
    if (!isHome) {
      window.location.href = `/#${sectionId}`;
      setIsMenuOpen(false);
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrollY > 40
            ? 'bg-canvas-elevated/90 backdrop-blur-md border-b border-line shadow-soft'
            : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      >
        <div className="section-shell">
          <div className="flex items-center justify-between h-[4.5rem]">
            <Link
              to="/"
              className="flex items-center gap-2.5 group"
              aria-label="Skand Vijay home"
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="inline-flex h-9 w-9 items-center justify-center bg-accent text-white text-[12px] font-semibold tracking-[0.08em]">
                SV
              </span>
              <span className="hidden sm:block text-sm font-semibold text-ink tracking-tight group-hover:text-ink-secondary transition-colors">
                Skand Vijay
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-1">
              {isHome &&
                navItems.map((item) => (
                  <button
                    key={item.href}
                    onClick={() => scrollToSection(item.href)}
                    className={`relative px-3 py-2 text-[13px] font-medium tracking-tight transition-colors duration-200 ${
                      activeSection === item.href
                        ? 'text-ink'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {item.label}
                    {activeSection === item.href && (
                      <motion.div
                        className="absolute bottom-0 left-2 right-2 h-px bg-accent"
                        layoutId="activeSection"
                        initial={false}
                        transition={{
                          type: 'spring',
                          stiffness: 400,
                          damping: 32,
                        }}
                      />
                    )}
                  </button>
                ))}
              <Link
                to="/scopemind"
                className="ml-2 inline-flex items-center gap-1.5 px-3 py-2 text-[13px] font-medium text-ink-secondary hover:text-ink transition-colors"
              >
                The ScopeMind
              </Link>
            </div>

            <div className="lg:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-ink-secondary hover:text-ink transition-colors p-1"
                aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              >
                {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <motion.div
            className="lg:hidden bg-canvas-elevated/95 backdrop-blur-md border-t border-line"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ duration: 0.25 }}
          >
            <div className="section-shell py-3 space-y-0.5">
              {isHome &&
                navItems.map((item) => (
                  <button
                    key={item.href}
                    onClick={() => scrollToSection(item.href)}
                    className="flex items-center gap-3 w-full text-left px-3 py-3 text-ink-secondary hover:text-ink hover:bg-canvas-muted transition-colors"
                  >
                    <item.icon size={16} />
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                ))}
              <Link
                to="/scopemind"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-3 w-full text-left px-3 py-3 text-ink-secondary hover:text-ink hover:bg-canvas-muted transition-colors"
              >
                <span className="text-sm font-medium">The ScopeMind</span>
              </Link>
            </div>
          </motion.div>
        )}
      </motion.nav>

      <main>{children}</main>

      <footer className="bg-ink text-white section-pad border-t border-ink">
        <div className="section-shell">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8">
            <div>
              <p className="font-display text-2xl sm:text-3xl text-white mb-2">
                Skand Vijay
              </p>
              <p className="text-sm text-white/55 max-w-md leading-relaxed">
                Software Engineer · Developer infrastructure & agentic AI
              </p>
              <Link
                to="/scopemind"
                className="inline-block mt-4 text-sm text-accent-muted hover:text-white transition-colors"
              >
                The ScopeMind
              </Link>
            </div>
            <p className="text-xs text-white/35 tracking-wide">
              © {new Date().getFullYear()} Skand Vijay
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
