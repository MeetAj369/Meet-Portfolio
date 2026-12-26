import React, { useState } from 'react';
import { Mail, Phone, MapPin, Check } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../Icons/BrandIcons';
import { getCurrentYear, scrollToSection } from '../../../utils/helpers';
import { personalInfo, socialLinks } from '../../../data/personalInfo';
import styles from './Footer.module.css';

const Footer = () => {
  const [emailCopied, setEmailCopied] = useState(false);
  const linkedinLink = socialLinks.find(s => s.name === 'LinkedIn');
  const githubLink = socialLinks.find(s => s.name === 'GitHub');

  const handleEmailCopy = () => {
    // Copy to clipboard on click (but let the <a> href do the opening)
    try {
      navigator.clipboard?.writeText(personalInfo.email)?.catch(() => {});
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2500);
    } catch (_) {}
  };

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerGrid}>
          {/* Brand Column */}
          <div className={styles.footerBrand}>
            <button type="button" onClick={() => scrollToSection('hero')} className={styles.footerLogoWrap} aria-label="Go to Home" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
              <img
                src="/uploads/logo-dark.webp"
                alt="Meet Chauhan Logo"
                className={`${styles.footerLogoImg} ${styles.footerLogoDark}`}
                width="124"
                height="34"
                decoding="async"
              />
              <img
                src="/uploads/logo-light.webp"
                alt="Meet Chauhan Logo"
                className={`${styles.footerLogoImg} ${styles.footerLogoLight}`}
                width="124"
                height="34"
                decoding="async"
              />
            </button>
            <p className={styles.tagline}>
              Full-stack developer studying BCA at CVMU, building web apps with React, Node.js, and Python.
            </p>
            <div className={styles.footerSocial}>
              {linkedinLink && (
                <a href={linkedinLink.url} target="_blank" rel="noopener noreferrer" className={styles.footerSocialLink} aria-label="LinkedIn">
                  <LinkedinIcon size={18} />
                </a>
              )}
              {githubLink && (
                <a href={githubLink.url} target="_blank" rel="noopener noreferrer" className={styles.footerSocialLink} aria-label="GitHub">
                  <GithubIcon size={18} />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className={styles.footerLinksCol}>
            <h2 className={styles.footerTitle}>Quick Links</h2>
            <div className={styles.footerLinks}>
              <button onClick={() => scrollToSection('hero')} className={styles.footerLink}>Home</button>
              <button onClick={() => scrollToSection('about')} className={styles.footerLink}>About</button>
              <button onClick={() => scrollToSection('what-i-build')} className={styles.footerLink}>What I Build</button>
              <button onClick={() => scrollToSection('skills')} className={styles.footerLink}>Skills</button>
              <button onClick={() => scrollToSection('projects')} className={styles.footerLink}>Projects</button>
              <button onClick={() => scrollToSection('experience')} className={styles.footerLink}>Experience</button>
              <button onClick={() => scrollToSection('certifications')} className={styles.footerLink}>Certifications</button>
              <button onClick={() => scrollToSection('resume')} className={styles.footerLink}>Resume</button>
              <button onClick={() => scrollToSection('contact')} className={styles.footerLink}>Contact</button>
            </div>
          </div>

          {/* Contact Column */}
          <div className={styles.footerContactCol}>
            <h2 className={styles.footerTitle}>Contact</h2>
            <div className={styles.footerLinks}>
              <a
                href={`mailto:${personalInfo.email}?subject=${encodeURIComponent('Portfolio Inquiry - Meet Chauhan')}`}
                className={styles.footerContactItem}
                onClick={handleEmailCopy}
                title="Click to email Meet Chauhan"
                aria-label={`Email ${personalInfo.email}`}
              >
                <Mail size={16} />
                <span>{personalInfo.email}</span>
                {emailCopied && (
                  <span className={styles.copyBadge}>
                    <Check size={12} /> Copied!
                  </span>
                )}
              </a>
              <a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`} className={styles.footerContactItem}>
                <Phone size={16} />
                <span>{personalInfo.phone}</span>
              </a>
              <div className={styles.footerContactItem}>
                <MapPin size={16} />
                <span>{personalInfo.location}</span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.divider}></div>

        <div className={styles.bottomBar}>
          <div>&copy; {getCurrentYear()} Meet Chauhan. All rights reserved.</div>
          <div>Designed and developed by Meet Chauhan</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
