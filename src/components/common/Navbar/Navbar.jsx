import React, { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  Menu,
  X,
  ChevronRight,
  Home,
  User,
  Code2,
  FolderGit2,
  Briefcase,
  Award,
  GraduationCap,
  FileText,
  Mail,
  Download,
  Bot
} from 'lucide-react';
import styles from './Navbar.module.css';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import { scrollToSection } from '../../../utils/helpers';
import { personalInfo } from '../../../data/personalInfo';

const NAV_LINKS = [
  { id: 'hero', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'skills', label: 'Skills', icon: Code2 },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'certifications', label: 'Certifications', icon: Award },
  { id: 'education', label: 'Education', icon: GraduationCap, mobileOnly: true },
  { id: 'resume', label: 'Resume', icon: FileText },
  { id: 'contact', label: 'Contact', icon: Mail },
];

const Navbar = ({ theme, toggleTheme, activeSection, onOpenAI }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const closeTimerRef = useRef(null);
  const navTimerRef = useRef(null);
  const savedScrollYRef = useRef(0);
  const skipRestoreScrollRef = useRef(false);

  const desktopLinks = NAV_LINKS.filter((l) => !l.mobileOnly);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      if (navTimerRef.current) clearTimeout(navTimerRef.current);
    };
  }, []);

  const openMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setIsClosing(false);
    setMenuOpen(true);
  };

  const closeMenu = useCallback(() => {
    if (!menuOpen || isClosing) return;
    setIsClosing(true);
    closeTimerRef.current = setTimeout(() => {
      setMenuOpen(false);
      setIsClosing(false);
      closeTimerRef.current = null;
    }, 240);
  }, [menuOpen, isClosing]);

  // Track scrolled state for glass backdrop styling without re-rendering parent tree
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY > 40;
          setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
          ticking = false;
        });
        ticking = true;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Hard scroll & horizontal-drag lock on both <html> and <body> when drawer is open (fixes mobile & WebView scroll-through)
  useEffect(() => {
    if (!menuOpen) return undefined;

    const scrollY = window.scrollY;
    savedScrollYRef.current = scrollY;
    skipRestoreScrollRef.current = false;

    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevHtmlOverscroll = html.style.overscrollBehavior;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPosition = body.style.position;
    const prevBodyTop = body.style.top;
    const prevBodyLeft = body.style.left;
    const prevBodyRight = body.style.right;
    const prevBodyWidth = body.style.width;
    const prevBodyOverscroll = body.style.overscrollBehavior;

    html.style.overflow = 'hidden';
    html.style.overscrollBehavior = 'none';
    body.style.overflow = 'hidden';
    body.style.position = 'fixed';
    body.style.top = `-${scrollY}px`;
    body.style.left = '0';
    body.style.right = '0';
    body.style.width = '100%';
    body.style.overscrollBehavior = 'none';

    return () => {
      html.style.overflow = prevHtmlOverflow;
      html.style.overscrollBehavior = prevHtmlOverscroll;
      body.style.overflow = prevBodyOverflow;
      body.style.position = prevBodyPosition;
      body.style.top = prevBodyTop;
      body.style.left = prevBodyLeft;
      body.style.right = prevBodyRight;
      body.style.width = prevBodyWidth;
      body.style.overscrollBehavior = prevBodyOverscroll;
      if (!skipRestoreScrollRef.current) {
        window.scrollTo(0, savedScrollYRef.current);
      }
    };
  }, [menuOpen]);

  // Close on Escape or window resize to desktop
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeMenu();
    };
    const handleResize = () => {
      if (window.innerWidth > 900 && menuOpen) {
        setMenuOpen(false);
        setIsClosing(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen, closeMenu]);

  const handleNav = (id) => {
    const wasDrawerOpen = menuOpen;
    if (wasDrawerOpen) {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      if (navTimerRef.current) clearTimeout(navTimerRef.current);
      skipRestoreScrollRef.current = true;
      setIsClosing(true);
      navTimerRef.current = setTimeout(() => {
        setMenuOpen(false);
        setIsClosing(false);
        navTimerRef.current = null;
        requestAnimationFrame(() => scrollToSection(id, { transition: true }));
      }, 170);
    } else {
      scrollToSection(id, { transition: true });
    }
  };

  return (
    <header className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''} ${menuOpen ? styles.menuIsOpen : ''}`}>
      <div className={`container ${styles.inner}`}>
        <button type="button" className={styles.logo} onClick={() => handleNav('hero')} aria-label="Go to top">
          <img
            src="/uploads/logo-dark.webp"
            alt="Meet Chauhan Logo"
            className={`${styles.logoImage} ${styles.logoDark}`}
            width="124"
            height="34"
            decoding="async"
          />
          <img
            src="/uploads/logo-light.webp"
            alt="Meet Chauhan Logo"
            className={`${styles.logoImage} ${styles.logoLight}`}
            width="124"
            height="34"
            decoding="async"
          />
        </button>

        <nav className={styles.desktopNav} aria-label="Primary Navigation">
          {desktopLinks.map(({ id, label }) => (
            <button
              type="button"
              key={id}
              className={`${styles.navLink} ${activeSection === id ? styles.active : ''}`}
              onClick={() => handleNav(id)}
            >
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className={styles.actions}>
          {onOpenAI && (
            <button
              type="button"
              className={styles.mobileAiBtn}
              onClick={onOpenAI}
              aria-label="Ask about Meet"
              title="Ask about Meet"
            >
              <Bot size={19} />
            </button>
          )}
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          <button
            type="button"
            className={`${styles.menuBtn} ${menuOpen ? styles.menuBtnActive : ''}`}
            onClick={() => (menuOpen ? closeMenu() : openMenu())}
            aria-label={menuOpen ? 'Close navigation drawer' : 'Open navigation drawer'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {/* Right Slide-In Mobile Navigation Drawer rendered via Portal to escape header stacking context */}
      {menuOpen && createPortal(
        <div
          className={`${styles.drawerOverlay} ${isClosing ? styles.drawerOverlayClosing : ''}`}
          onClick={closeMenu}
          onTouchMove={(e) => {
            if (e.target === e.currentTarget) e.preventDefault();
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <aside
            className={`${styles.drawerPanel} ${isClosing ? styles.drawerPanelClosing : ''}`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header: Brand Logo + Rounded Glass Close Button */}
            <div className={styles.drawerHeader}>
              <button
                className={styles.logo}
                onClick={() => handleNav('hero')}
                aria-label="Go to Home"
              >
                <img
                  src="/uploads/logo-dark.webp"
                  alt="Meet Chauhan Logo"
                  className={`${styles.logoImage} ${styles.logoDark}`}
                  width="124"
                  height="34"
                  decoding="async"
                />
                <img
                  src="/uploads/logo-light.webp"
                  alt="Meet Chauhan Logo"
                  className={`${styles.logoImage} ${styles.logoLight}`}
                  width="124"
                  height="34"
                  decoding="async"
                />
              </button>

              <button
                type="button"
                className={styles.drawerCloseBtn}
                onClick={closeMenu}
                aria-label="Close navigation menu"
              >
                <X size={20} />
              </button>
            </div>

            {/* Staggered Nav Item Cards with Chevrons & Active Pill State */}
            <nav className={styles.drawerNav} aria-label="Mobile sections">
              {NAV_LINKS.map(({ id, label, icon: Icon }, i) => {
                const isActive = activeSection === id;
                return (
                  <button
                    key={id}
                    className={`${styles.drawerItem} ${isActive ? styles.drawerItemActive : ''}`}
                    onClick={() => handleNav(id)}
                    style={{ animationDelay: `${0.04 + i * 0.032}s` }}
                  >
                    <span className={styles.drawerItemLeft}>
                      <span className={styles.drawerItemIcon}>
                        <Icon size={17} />
                      </span>
                      <span className={styles.drawerItemLabel}>{label}</span>
                    </span>
                    <ChevronRight size={17} className={styles.drawerChevron} />
                  </button>
                );
              })}
            </nav>

            {/* Drawer Footer CTA */}
            <div className={styles.drawerFooter}>
              <div className={styles.drawerStatus}>
                <span className={styles.drawerStatusDot} />
                <span>Available for Internships &amp; Full-Stack Roles</span>
              </div>
              <a
                href={personalInfo.resumePath}
                download="Meet_Chauhan_Resume.pdf"
                className={styles.drawerResumeBtn}
                onClick={() => closeMenu()}
              >
                <Download size={17} />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </aside>
        </div>,
        document.body
      )}
    </header>
  );
};

export default Navbar;
