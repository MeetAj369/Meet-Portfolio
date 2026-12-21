import React, { useRef } from 'react';
import {
  Mail,
  ChevronDown,
  Download,
  ArrowRight,
  Code2,
  Terminal,
  Sparkles,
  Database,
  Rocket,
  GraduationCap,
  Award,
  ShieldCheck,
  Wallet
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../../common/Icons/BrandIcons';
import styles from './Hero.module.css';
import { personalInfo } from '../../../data/personalInfo';
import { useTypewriter } from '../../../hooks/useTypewriter';
import { scrollToSection } from '../../../utils/helpers';

const MARQUEE_ITEMS = [
  { icon: Wallet, label: 'HP Expense Tracker (MERN + PWA)' },
  { icon: Sparkles, label: 'GenOS Live (MERN + AI)' },
  { icon: Code2, label: 'React 19 & Next.js 16' },
  { icon: Rocket, label: 'TechSprint 2.0 Hackathon' },
  { icon: GraduationCap, label: '8.73 / 10 CGPA @ CVMU' },
  { icon: Terminal, label: 'Python FastAPI & Node.js' },
  { icon: Award, label: 'MongoDB Vector Search Certified' },
  { icon: Award, label: 'IIT Bombay AI & ML Certified' },
  { icon: Database, label: 'MongoDB, PostgreSQL & MySQL' },
  { icon: ShieldCheck, label: 'Available for Internships & Jobs' }
];

const Hero = () => {
  const { text } = useTypewriter(personalInfo.roles, { typeSpeed: 80, deleteSpeed: 40, delaySpeed: 1800 });
  const photoCardRef = useRef(null);

  const handlePhotoTilt = (e) => {
    if (typeof window !== 'undefined' && window.matchMedia && !window.matchMedia('(hover: hover)').matches) {
      return;
    }
    const card = photoCardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${(x * 8).toFixed(2)}deg) rotateX(${(-y * 8).toFixed(2)}deg) translateY(-4px)`;
  };

  const resetPhotoTilt = () => {
    if (photoCardRef.current) {
      photoCardRef.current.style.transform = '';
    }
  };

  return (
    <section id="hero" className={styles.hero} aria-label="Introduction">
      <div className={`container ${styles.grid}`}>
        {/* LEFT */}
        <div className={styles.left}>
          <div className={`${styles.badge} ${styles.heroReveal}`} style={{ animationDelay: '0.03s' }}>
            <span className={styles.dot} />
            Available for opportunities
          </div>

          <p className={`${styles.greeting} ${styles.heroReveal}`} style={{ animationDelay: '0.07s' }}>
            Hi there, I'm
          </p>
          <h1 className={`${styles.name} ${styles.heroReveal}`} style={{ animationDelay: '0.11s' }}>
            <span className="gradient-text-animated">Meet</span>{' '}Chauhan
          </h1>

          <div className={`${styles.typeRow} ${styles.heroReveal}`} style={{ animationDelay: '0.15s' }}>
            <span className={styles.typePre}>I'm a </span>
            <span className={styles.typeText}>{text}</span>
            <span className={styles.typeCursor} aria-hidden="true">|</span>
          </div>

          <p className={`${styles.bio} ${styles.heroReveal}`} style={{ animationDelay: '0.19s' }}>
            Full Stack &amp; Frontend Developer passionate about building high-performance
            web applications, enterprise platforms, and AI-powered systems. BCA undergraduate
            (<strong>CGPA: 8.73</strong>) at Charutar Vidya Mandal University, Anand, Gujarat.
          </p>

          {/* Recruiter Context Banner */}
          <div className={`${styles.currentlyBanner} ${styles.heroReveal}`} style={{ animationDelay: '0.23s' }}>
            <div className={styles.currentlyHeader}>
              <span className={styles.currentlyPulse} />
              <span className={styles.currentlyTag}>CURRENT FOCUS</span>
            </div>
            <p className={styles.currentlyText}>
              Shipping full-stack MERN &amp; PWA apps like <strong>HP Expense Tracker</strong> &amp; <strong>GenOS</strong> alongside <strong>CareerSync</strong>, strengthening <strong>React 19, Next.js 16 &amp; Python FastAPI</strong>, and open for <strong>Job opportunities</strong>.
            </p>
          </div>

          <div className={`${styles.cta} ${styles.heroReveal}`} style={{ animationDelay: '0.27s' }}>
            <button type="button" className={styles.btnPrimary} onClick={() => scrollToSection('projects', { transition: true })}>
              <span>View Projects</span>
              <ArrowRight size={17} className={styles.btnArrow} />
            </button>
            <div className={styles.secondaryActionsRow}>
              <a href="/uploads/Meet_Chauhan_Resume.pdf" download="Meet_Chauhan_Resume.pdf" className={styles.btnSecondary}>
                <Download size={17} /> <span>Resume</span>
              </a>
              <button type="button" className={styles.btnGhost} onClick={() => scrollToSection('contact', { transition: true })}>
                <span>Contact Me</span>
              </button>
            </div>
          </div>

          <div className={`${styles.socials} ${styles.heroReveal}`} style={{ animationDelay: '0.31s' }}>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className={styles.socialBtn} aria-label="LinkedIn">
              <LinkedinIcon size={19} />
            </a>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className={styles.socialBtn} aria-label="GitHub">
              <GithubIcon size={19} />
            </a>
            <button
              type="button"
              onClick={() => {
                try { navigator.clipboard?.writeText(personalInfo.email)?.catch(() => {}); } catch (_) {}
                const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personalInfo.email)}&su=${encodeURIComponent('Portfolio Inquiry — Meet Chauhan')}`;
                const win = window.open(gmailUrl, '_blank', 'noopener,noreferrer');
                if (!win || win.closed || typeof win.closed === 'undefined') {
                  window.location.href = `mailto:${personalInfo.email}`;
                }
              }}
              className={styles.socialBtn}
              title="Compose email in Gmail (copies address to clipboard)"
              aria-label="Send Email via Gmail"
            >
              <Mail size={19} />
            </button>
          </div>
        </div>

        {/* RIGHT: COMPLETE FULL PORTRAIT SHOWCASE (DESKTOP + MOBILE) */}
        <div className={styles.right}>
          <div className={styles.showcaseWrap}>
            {/* Complete Framed Portrait Card */}
            <div
              ref={photoCardRef}
              className={styles.photoCard}
              onMouseMove={handlePhotoTilt}
              onMouseLeave={resetPhotoTilt}
            >
              <div className={styles.innerFrame}>
                <picture>
                  <source
                    srcSet="/uploads/Photo-320.webp 320w, /uploads/Photo-640.webp 640w, /uploads/Photo.webp 760w"
                    sizes="(max-width: 480px) 210px, (max-width: 900px) 245px, 320px"
                    type="image/webp"
                  />
                  <img
                    src="/uploads/photo.jpg"
                    alt="Meet Chauhan — Full Stack & Frontend Developer"
                    className={styles.photo}
                    width="380"
                    height="380"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      if (e.target.nextElementSibling) e.target.nextElementSibling.style.display = 'flex';
                    }}
                  />
                </picture>
                <div className={styles.fallback}>
                  <span>MC</span>
                </div>
              </div>
            </div>

            {/* Status Pill Cleanly Below Portrait */}
            <div className={styles.statusBadge}>
              <span className={styles.statusDot} />
              <span className={styles.statusText}>Full Stack Developer</span>
            </div>

            {/* Clean 2x2 Tech Pill Grid Below Portrait */}
            <div className={styles.techPillGrid}>
              <div className={styles.techPill}>
                <Code2 size={15} className={styles.pillIcon} />
                <span>React &amp; Next.js</span>
              </div>
              <div className={styles.techPill}>
                <Terminal size={15} className={styles.pillIcon} />
                <span>Python &amp; FastAPI</span>
              </div>
              <div className={styles.techPill}>
                <Sparkles size={15} className={styles.pillIcon} />
                <span>GenOS &amp; AI</span>
              </div>
              <div className={styles.techPill}>
                <Database size={15} className={styles.pillIcon} />
                <span>MERN &amp; SQL</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Running Tech & Credential Marquee Strip */}
      <div className={styles.marqueeOuter} aria-label="Key Credentials & Tech Highlights">
        <div className={styles.marqueeTrack}>
          {[0, 1].map((dup) => (
            <div key={dup} className={styles.marqueeGroup} aria-hidden={dup === 1}>
              {MARQUEE_ITEMS.map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <div key={`${dup}-${idx}`} className={styles.marqueeChip}>
                    <span className={styles.marqueeIconWrap}>
                      <IconComp size={14} />
                    </span>
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => scrollToSection('about', { transition: false })}
        className={styles.scrollDown}
        aria-label="Scroll down to About section"
      >
        <ChevronDown size={26} />
      </button>
    </section>
  );
};

export default Hero;
