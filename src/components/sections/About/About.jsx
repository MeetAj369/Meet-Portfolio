import React, { useState } from 'react';
import { 
  MapPin, 
  GraduationCap, 
  Mail, 
  Briefcase, 
  Terminal as TerminalIcon,
  Zap,
  Award,
  Cpu,
  Database
} from 'lucide-react';
import styles from './About.module.css';
import { personalInfo } from '../../../data/personalInfo';
import { useScrollReveal } from '../../../hooks/useScrollReveal';

const TERMINAL_COMMANDS = [
  {
    cmd: 'meet --whoami',
    output: `{
  "name": "Meet Chauhan",
  "role": "Full Stack & AI Developer",
  "education": "CVMU (BCA)",
  "cgpa": "8.73 / 10.0",
  "stack": ["MERN", "React 19", "Python FastAPI"]
}`
  },
  {
    cmd: 'meet --stack',
    output: `[Frontend]  React 19, Next.js 16, TypeScript
            Tailwind CSS 4, HTML5/CSS3
[Backend]   Node.js, Express, FastAPI, PHP
            SSE Streaming, REST APIs, JWT
[Database]  MongoDB, PostgreSQL, MySQL
[AI Stack]  Gemini API, Claude AI, RAG Vector`
  },
  {
    cmd: 'meet --projects',
    output: `Live:     OmniBridge (WebRTC + Socket.IO, omnibridge.tech)
Live:     HP Expense Tracker (MERN + PWA, Render)
Live:     GenOS (11-era MERN + AI, GitHub Pages)
More:     CareerSync, HP TechPulse, HP Mobile Store`
  },
  {
    cmd: 'meet --status',
    output: `Status:   Available Immediately
Seek:     Internships, Full Stack Roles
Location: Anand, Gujarat (Remote OK)
Email:    contact@meetportfolio.dev`
  }
];

const CORE_STRENGTHS = [
  {
    icon: Zap,
    title: 'Full-Stack Web Apps',
    description: 'React 19 and Next.js 16 frontends paired with Node.js, Express, Python FastAPI, and clean REST APIs.'
  },
  {
    icon: Award,
    title: 'Shipped Projects & Hackathons',
    description: 'Built OmniBridge, HP Expense Tracker, GenOS, and CareerSync (49+ paths across 18 PostgreSQL tables at TechSprint 2.0).'
  },
  {
    icon: Cpu,
    title: 'Search & LLM Workflows',
    description: 'MongoDB Vector Search and IIT Bombay AI/ML certified, with hands-on SSE streaming and RAG fallbacks.'
  },
  {
    icon: Database,
    title: 'MongoDB, PostgreSQL & MySQL',
    description: 'Comfortable modeling document collections with $facet pipelines as well as normalized SQL schemas.'
  }
];

const About = () => {
  const aboutRef = useScrollReveal({ children: true });
  const [activeCmdIdx, setActiveCmdIdx] = useState(0);

  return (
    <section id="about" className={styles.about} ref={aboutRef} aria-label="About Me">
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.title}>About</h2>
          <p className={styles.subtitle}>Background, stack, and how I like to build.</p>
        </div>

        <div className={styles.content}>
          {/* Left Column: Bio Narrative, Highlights Grid & Active R&D */}
          <div className={styles.leftColumn}>
            <div className={styles.aboutText}>
              <p>{personalInfo.about}</p>
            </div>

            <div className={styles.strengthsGrid}>
              {CORE_STRENGTHS.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div key={idx} className={styles.strengthCard}>
                    <div className={styles.strengthHeader}>
                      <div className={styles.strengthIconWrap}>
                        <IconComponent size={18} />
                      </div>
                      <h3 className={styles.strengthTitle}>{item.title}</h3>
                    </div>
                    <p className={styles.strengthDesc}>{item.description}</p>
                  </div>
                );
              })}
            </div>

            {/* Live Active R&D Radar Strip */}
            <div className={styles.radarCard}>
              <div className={styles.radarBeacon}>
                <span className={styles.beaconPing} />
                <span className={styles.beaconDot} />
              </div>
              <div className={styles.radarText}>
                <span className={styles.radarLabel}>Currently learning:</span>
                <span className={styles.radarContent}>Next.js 16, Python FastAPI, MongoDB Vector Search &amp; PostgreSQL</span>
              </div>
            </div>
          </div>

          {/* Right Column: Quick Info & Interactive Terminal */}
          <div className={styles.rightColumn}>
            <div className={styles.infoGrid}>
              <div className={styles.infoCard}>
                <div className={styles.iconWrapper}><MapPin size={18} className={styles.icon} /></div>
                <div className={styles.infoMeta}>
                  <span className={styles.label}>Location</span>
                  <span className={styles.value}>{personalInfo.location}</span>
                </div>
              </div>
              <div className={styles.infoCard}>
                <div className={styles.iconWrapper}><GraduationCap size={18} className={styles.icon} /></div>
                <div className={styles.infoMeta}>
                  <span className={styles.label}>Education</span>
                  <span className={styles.value}>BCA (8.73 CGPA), CVMU</span>
                </div>
              </div>
              <button
                type="button"
                className={styles.infoCard}
                onClick={() => {
                  try { navigator.clipboard?.writeText(personalInfo.email)?.catch(() => {}); } catch (_) {}
                  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personalInfo.email)}&su=${encodeURIComponent('Portfolio Inquiry - Meet Chauhan')}`;
                  const win = window.open(gmailUrl, '_blank', 'noopener,noreferrer');
                  if (!win || win.closed || typeof win.closed === 'undefined') {
                    window.location.href = `mailto:${personalInfo.email}`;
                  }
                }}
                style={{ textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', width: '100%' }}
                title="Click to compose in Gmail (copies address to clipboard)"
              >
                <div className={styles.iconWrapper}><Mail size={18} className={styles.icon} /></div>
                <div className={styles.infoMeta}>
                  <span className={styles.label}>Email</span>
                  <span className={styles.value}>{personalInfo.email}</span>
                </div>
              </button>
              <div className={styles.infoCard}>
                <div className={styles.iconWrapper}><Briefcase size={18} className={styles.icon} /></div>
                <div className={styles.infoMeta}>
                  <span className={styles.label}>Status</span>
                  <span className={styles.value}>
                    <span className={styles.inlineStatusDot} aria-hidden="true" />
                    Available for Internships &amp; Jobs
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Developer Terminal */}
            <div className={styles.terminalCard}>
              <div className={styles.terminalHeader}>
                <div className={styles.terminalControls}>
                  <span className={`${styles.termDot} ${styles.termRed}`} />
                  <span className={`${styles.termDot} ${styles.termYellow}`} />
                  <span className={`${styles.termDot} ${styles.termGreen}`} />
                </div>
                <div className={styles.terminalTitle}>
                  <TerminalIcon size={14} className={styles.termIcon} />
                  <span>meet@cvmu:~ (zsh)</span>
                </div>
                <span className={styles.termTag}>Interactive</span>
              </div>

              <div className={styles.terminalTabs}>
                {TERMINAL_COMMANDS.map((item, idx) => (
                  <button
                    key={idx}
                    className={`${styles.termTabBtn} ${activeCmdIdx === idx ? styles.termTabBtnActive : ''}`}
                    onClick={() => setActiveCmdIdx(idx)}
                  >
                    ${' '}{item.cmd.replace('meet --', '')}
                  </button>
                ))}
              </div>

              <div className={styles.terminalBody}>
                <div className={styles.termPromptLine}>
                  <span className={styles.termPrompt}>meet@cvmu:~$</span>{' '}
                  <span 
                    key={`cmd-${activeCmdIdx}`} 
                    className={`${styles.termCmdText} ${styles.termCmdTextAnimated}`}
                  >
                    {TERMINAL_COMMANDS[activeCmdIdx].cmd}
                  </span>
                </div>
                <pre 
                  key={`out-${activeCmdIdx}`} 
                  className={`${styles.termOutput} ${styles.termOutputAnimated}`}
                >
                  <code>{TERMINAL_COMMANDS[activeCmdIdx].output}</code>
                </pre>
                <div className={styles.termCursorLine}>
                  <span className={styles.termPrompt}>meet@cvmu:~$</span> <span className={styles.termBlinkCursor}>_</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
