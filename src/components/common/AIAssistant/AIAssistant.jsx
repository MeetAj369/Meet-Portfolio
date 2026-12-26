import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Send, 
  Bot, 
  Sparkles, 
  ExternalLink, 
  Download, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX 
} from 'lucide-react';
import { scrollToSection } from '../../../utils/helpers';
import { personalInfo } from '../../../data/personalInfo';
import styles from './AIAssistant.module.css';

const QUICK_PROMPTS = [
  { label: "📱 OmniBridge (WebRTC + Socket.IO)", query: "Tell me about OmniBridge - his phone-to-laptop remote, camera & file drop app." },
  { label: "💰 HP Expense Tracker (MERN+PWA)", query: "Tell me about HP Personal Expense Tracker - his WealthPulse MERN + PWA finance app." },
  { label: "🌐 GenOS (MERN + AI)", query: "Tell me about GenOS - his generational intelligence platform." },
  { label: "🚀 CareerSync (Hackathon)", query: "What did Meet build in the TechSprint 2.0 Hackathon?" },
  { label: "💡 Why Hire Meet?", query: "Why should we hire Meet for a Full-Stack developer role?" },
  { label: "🛠️ Tech Stack & MERN/Python", query: "What are his strongest database & backend skills?" },
  { label: "📄 Download Resume (PDF)", query: "Where can I view & download Meet's Resume?" },
  { label: "🎓 Education & CGPA", query: "What is Meet's academic history & CGPA?" }
];

// Conversational AI Engine for Meet Chauhan's Portfolio
const getAIResponse = (query) => {
  const rawQ = query.trim();
  const q = rawQ.toLowerCase();

  // 1. Natural Greetings (hi, hii, hello, hey, etc.)
  const isGreeting = /^(hi|hii|hiii|hello|hey|heyy|helo|hola|howdy|namaste|good\s*(morning|afternoon|evening|day))[\s!.]*$/i.test(q) ||
    ['hi', 'hii', 'hiii', 'hello', 'hey', 'heyy', 'hola'].includes(q);

  if (isGreeting) {
    return {
      text: `Hello there! 👋 How can I help you today?\n\nI'm Meet's portfolio assistant. I can walk you through his latest web apps (**OmniBridge**, **HP Personal Expense Tracker**, **GenOS**), **CareerSync** (TechSprint 2.0), **HP TechPulse**, his stack (**React 19, MERN, Next.js 16, Python FastAPI**), or how to get in touch!`,
      actions: [
        { label: 'Open OmniBridge (Live)', url: 'https://omnibridge.tech' },
        { label: 'Open Expense Tracker (Live)', url: 'https://hp-expense-tracker.onrender.com' },
        { label: 'Open GenOS (Live)', url: 'https://meetaj369.github.io/GenOS/' },
        { label: 'View All Projects', onClick: () => scrollToSection('projects') }
      ]
    };
  }

  // 2. Casual Inquiries (how are you, what's up, etc.)
  if (
    q.includes('how are you') ||
    q.includes('how r u') ||
    q.includes('whats up') ||
    q.includes("what's up") ||
    q.includes('how are u') ||
    q.includes('how do you do')
  ) {
    return {
      text: `I'm doing great, thank you for asking! 😊 I'm fully up to date on Meet Chauhan's software engineering background and projects. What would you like to know about him?`,
      actions: [
        { label: 'Meet’s Qualifications', onClick: () => scrollToSection('education') },
        { label: 'Featured Projects', onClick: () => scrollToSection('projects') },
        { label: 'Download Resume', url: personalInfo.resumePath, download: true }
      ]
    };
  }

  // 3. Who are you / What can you do?
  if (
    q.includes('who are you') ||
    q.includes('what are you') ||
    q.includes('what can you do') ||
    q.includes('your name') ||
    q.includes('introduce yourself')
  ) {
    return {
      text: `I'm **Ask Meet's AI** 🧠, a conversational assistant trained on Meet Chauhan's verified resume, academic history, and engineering projects.\n\nHere's what I can do for you:\n• Walk you through his **key engineering projects** like CareerSync & HP TechPulse\n• Detail his technical stack in **React 19, Next.js 16, Python FastAPI, and PostgreSQL**\n• Share his academic achievements (**8.73 CGPA** at CVMU & LSBU foundation)\n• Provide instant links to **download his verified PDF resume** or contact him directly!`,
      actions: [
        { label: 'Download Resume (PDF)', url: personalInfo.resumePath, download: true },
        { label: 'Get in Touch', onClick: () => scrollToSection('contact') }
      ]
    };
  }

  // 4. Polite Acknowledgments / Compliments (thanks, thank you, cool, great, bye)
  if (
    q.includes('thank') ||
    q.includes('thx') ||
    q.includes('awesome') ||
    q.includes('great') ||
    q.includes('cool') ||
    q.includes('nice') ||
    q.includes('good job')
  ) {
    return {
      text: `You're very welcome! 😊 Feel free to ask if there's anything else you'd like to explore about Meet's work, or reach out to him directly through the Contact section below. Have a wonderful day! 🚀`,
      actions: [
        { label: 'Send Direct Message', onClick: () => scrollToSection('contact') },
        { label: 'View LinkedIn Profile', url: personalInfo.linkedin }
      ]
    };
  }

  if (q.includes('bye') || q.includes('goodbye') || q.includes('see you') || q.includes('cya')) {
    return {
      text: `Goodbye! 👋 Thanks for visiting Meet Chauhan's portfolio. Feel free to connect with him on LinkedIn or GitHub anytime!`,
      actions: [
        { label: 'Meet’s LinkedIn', url: personalInfo.linkedin },
        { label: 'Meet’s GitHub', url: personalInfo.github }
      ]
    };
  }

  // 5. Why Hire Meet / Strengths / Fit
  if (
    q.includes('hire') ||
    q.includes('why meet') ||
    q.includes('why should') ||
    q.includes('strength') ||
    q.includes('recommend')
  ) {
    return {
      text: `Here is why Meet Chauhan is a strong addition to any engineering team:\n\n1. **Full-Stack Execution**: Builds fast, responsive React 19 & Next.js 16 user interfaces backed by async Python FastAPI & Node.js microservices.\n2. **Hackathon Proven**: Architected **CareerSync** during the TechSprint 2.0 Hackathon across 49+ career paths and 18 normalized PostgreSQL tables under tight deadlines.\n3. **Academic Excellence**: Holds an **8.73 / 10.0 CGPA** in BCA at Charutar Vidya Mandal University and completed a Foundation Programme in Computing at London South Bank University.\n4. **AI-Native Engineering**: Certified in AI/ML (Techfest @IIT Bombay); utilizes Claude AI and modern LLMs to accelerate developer velocity and clean code.\n\n🟢 **Status**: Available immediately for technical internships and entry-level developer roles!`,
      actions: [
        { label: 'Download Verified Resume', url: personalInfo.resumePath, download: true },
        { label: 'Contact Meet Directly', onClick: () => scrollToSection('contact') }
      ]
    };
  }

  // 5b. What Meet Can Build / Core Capabilities
  if (
    q.includes('what can meet build') ||
    q.includes('what can you build') ||
    q.includes('what can he build') ||
    q.includes('what i build') ||
    q.includes('capabilities') ||
    q.includes('deliverables')
  ) {
    return {
      text: `Meet transforms design & requirements into production-ready software across 4 primary domains:\n\n1. 🌐 **Responsive Web Applications**: High-performance React 19 & Next.js 16 frontends with TypeScript, Tailwind CSS, and Apple-grade Liquid Glass design systems.\n2. 🛒 **E-Commerce & Retail POS Platforms**: End-to-end multi-brand catalogs, shopping carts, express checkout, inventory reconciliation, and automated GST PDF tax invoicing (e.g., **HP Mobile Store**).\n3. 🗄️ **Enterprise & Database Systems**: Complex relational database schemas (PostgreSQL & MySQL up to 18 tables), 5-stage IT service ticket pipelines, and verifiable Digital Passports (e.g., **HP TechPulse**).\n4. ⚡ **Automation, AI & Python Tools**: Asynchronous FastAPI microservices, real-time SSE streaming, LLM integrations, and automated PDF/Word export engines.\n\nExplore live code demonstrations across his portfolio!`,
      actions: [
        { label: 'View What I Build', onClick: () => scrollToSection('what-i-build') },
        { label: 'Explore All Projects', onClick: () => scrollToSection('projects') }
      ]
    };
  }

  // 6. Specific Technologies (Python, React, FastAPI, Next.js, Databases)
  if (q.includes('python') || q.includes('fastapi')) {
    return {
      text: `Yes, absolutely! Meet has deep hands-on experience with **Python** and **FastAPI**.\n\n• **Microservices**: Built asynchronous, high-throughput REST APIs with auto-generated Swagger documentation.\n• **ORM & Relational Schemas**: Utilizes SQLAlchemy with PostgreSQL (18 tables in CareerSync) and MySQL.\n• **AI Integrations**: Leverages Python for AI/ML workflows and automated document generation engines.`,
      actions: [
        { label: 'View CareerSync Project', onClick: () => scrollToSection('projects') },
        { label: 'Skills Breakdown', onClick: () => scrollToSection('skills') }
      ]
    };
  }

  if (q.includes('react') || q.includes('next') || q.includes('frontend')) {
    return {
      text: `React and Next.js are the foundation of Meet's frontend engineering stack!\n\n• **Modern Tech**: Builds with **React 19** and **Next.js 16** with TypeScript, Vite 6, React Router 7, and Tailwind CSS 4.\n• **Live MERN & PWA Apps**: Delivered **HP Personal Expense Tracker** (WealthPulse PWA with Service Worker offline queue & Ctrl+K Command Palette) and **GenOS** on React 19 + Tailwind CSS 4.\n• **Hackathon Impact**: Delivered complete responsive UI for CareerSync in Next.js 16 during TechSprint 2.0.`,
      actions: [
        { label: 'Explore Frontend Projects', onClick: () => scrollToSection('projects') },
        { label: 'Skills Section', onClick: () => scrollToSection('skills') }
      ]
    };
  }

  if (q.includes('database') || q.includes('sql') || q.includes('postgres') || q.includes('mysql') || q.includes('mongodb') || q.includes('mern') || q.includes('backend')) {
    return {
      text: `Meet has strong full-stack database and backend architecture skills:\n\n• **MERN & NoSQL**: Architected **HP Personal Expense Tracker** (9 Mongoose 8 models, 11 Express REST routes, embedded MongoDB persistence, Zod, JWT, Helmet) and **GenOS** (6 models, \`$facet\` analytics, SSE streaming), and holds the official **MongoDB Vector Search** skill badge.\n• **Relational SQL**: **PostgreSQL** (18 normalized tables in CareerSync via SQLAlchemy), **MySQL** (14 tables in HP TechPulse), and SQLite.\n• **Python & PHP Backends**: Async **FastAPI** microservices and OOP PHP/PDO systems.`,
      actions: [
        { label: 'Open Live Expense Tracker', url: 'https://hp-expense-tracker.onrender.com' },
        { label: 'Open Live GenOS App', url: 'https://meetaj369.github.io/GenOS/' },
        { label: 'View Database Skills', onClick: () => scrollToSection('skills') }
      ]
    };
  }

  // 7. Qualifications / Education / Degree / Marks / CGPA / University
  if (
    q.includes('qualif') ||
    q.includes('degree') ||
    q.includes('education') ||
    q.includes('cgpa') ||
    q.includes('gpa') ||
    q.includes('marks') ||
    q.includes('score') ||
    q.includes('grade') ||
    q.includes('bca') ||
    q.includes('cvmu') ||
    q.includes('charutar') ||
    q.includes('university') ||
    q.includes('college') ||
    q.includes('study') ||
    q.includes('studied') ||
    q.includes('studying') ||
    q.includes('academic') ||
    q.includes('school') ||
    q.includes('lsbu') ||
    q.includes('london')
  ) {
    return {
      text: `🎓 **Meet's Qualifications & Education**:\n\n• **Bachelor of Computer Applications (BCA)**\n  Institution: **Charutar Vidya Mandal University (CVMU)**, Anand, Gujarat\n  Duration: June 2024 – June 2027\n  Academic Score: **8.73 / 10.0 CGPA**\n\n• **Foundation Programme in Computing**\n  Institution: **London South Bank University (LSBU)**, London, UK (2023)\n\n• **Core Disciplines**: Full Stack Software Architecture, Data Structures & Algorithms, Relational Database Modeling (MySQL / PostgreSQL), and Scalable Distributed Systems.`,
      actions: [
        { label: 'Download Verified CV (PDF)', url: personalInfo.resumePath, download: true },
        { label: 'View Education Section', onClick: () => scrollToSection('education') }
      ]
    };
  }

  // 7b. GenOS (Generational Intelligence & Chrono-Cultural OS)
  if (
    q.includes('genos') ||
    q.includes('chronoshift') ||
    q.includes('cusplab') ||
    q.includes('generational') ||
    q.includes('1883') ||
    q.includes('2069') ||
    q.includes('council of 11')
  ) {
    return {
      text: `🌐 **GenOS - Generational Intelligence & Chrono-Cultural OS (Live Flagship)**:\n\n• **Overview**: Unites **ChronoShift + CuspLab** into a full-stack **MERN + AI** platform exploring **11 human generations across 186 years (1883–2069)**.\n• **ChronoShift 11-Era Engine**: Dynamically transforms CSS design tokens, typography, and textures across 11 eras (from 1890s broadsheet to 2065 holographic HUD).\n• **Council of 11 & Translator**: Real-time SSE AI debate arena between generations plus Cross-Era Message Translator (1918 Telegraph -> 2062 Shared Node).\n• **CuspLab DNA & Stress-Tester**: 6D behavioral DNA profiler with SVG Radar Charts, MongoDB \`$facet\` analytics, Policy Stress-Tester & 2025–2069 Future Scenario Lab.\n• **Stack**: React 19, Node.js, Express, MongoDB, Tailwind v4, Gemini/OpenAI + local RAG fallback.`,
      actions: [
        { label: 'Open Live GenOS App', url: 'https://meetaj369.github.io/GenOS/' },
        { label: 'View GitHub Repo', url: 'https://github.com/MeetAj369/GenOS' },
        { label: 'View in Projects', onClick: () => scrollToSection('projects') }
      ]
    };
  }

  // 8. CareerSync / Hackathon
  if (
    q.includes('careersync') ||
    q.includes('career sync') ||
    q.includes('hackathon') ||
    q.includes('techsprint') ||
    q.includes('tech sprint') ||
    q.includes('competition')
  ) {
    return {
      text: `🚀 **CareerSync (TechSprint 2.0 Hackathon Project)**:\n\n• **Overview**: An AI-powered career navigation platform engineered by Meet during the **TechSprint 2.0 Hackathon**.\n• **Scope**: Maps **49+ career paths** across 11 distinct industries with intelligent assessment tests.\n• **Frontend**: Built with **Next.js 16 & React 19**, TypeScript, Tailwind CSS 4, and dark/light adaptive theming.\n• **Backend**: High-performance **Python FastAPI** & SQLAlchemy with **18 normalized PostgreSQL tables**, automated Word/PDF resume export, and a multi-tier AI mentor fallback.`,
      actions: [
        { label: 'Explore CareerSync in Projects', onClick: () => scrollToSection('projects') },
        { label: 'GitHub Profile', url: personalInfo.github }
      ]
    };
  }

  // 9. HP TechPulse & Enterprise Systems
  if (q.includes('techpulse') || q.includes('asset') || q.includes('lifecycle') || q.includes('gadget') || q.includes('passport')) {
    return {
      text: `⚡ **HP TechPulse (Enterprise IT Asset Lifecycle & Gadget Intelligence)**:\n\n• **Platform Scope**: Centralizes enterprise hardware devices, user assignments, multi-tier support tickets, maintenance schedules, spares stock, and vendor contracts in a 14-table MySQL schema (\`techpulse369\`).\n• **Digital Gadget Passport™**: Generates verifiable cryptographic QR codes and official printable PDF certificates via FPDF engine.\n• **Device Health Intelligence**: Algorithmic 0–100 score dynamically calculated from operational age decay, repair frequency, active critical faults, and AMC/warranty coverage.\n• **Financial Compliance**: Automated Written Down Value (WDV) asset depreciation schedules and Total Cost of Ownership (TCO) tracking.\n• **5-Stage IT Ticket Pipeline**: Open → Assigned → In-Progress → Testing → Resolved with full audit trail logging (\`audit_log\`).\n• **Green Pulse**: Sustainability analytics tracking carbon footprint and e-waste prevention.\n• **Tech Stack**: PHP (OOP & BCrypt security), MySQL (14 tables), FPDF Engine, JavaScript, HTML5/CSS3.`,
      actions: [
        { label: 'View GitHub Repository', url: 'https://github.com/MeetAj369/HP-TechPulse' },
        { label: 'Explore in Projects', onClick: () => scrollToSection('projects') }
      ]
    };
  }

  // 10. HP Mobile Store
  if (q.includes('mobile store') || q.includes('mobile selling') || q.includes('ecommerce') || q.includes('e-commerce') || q.includes('shopping')) {
    return {
      text: `📱 **HP Mobile Store (E-Commerce & Retail POS Platform)**:\n\n• **Flagship Catalog**: Houses 25+ smartphone models across Apple (iPhone 16 Pro Max), Samsung (S25 Ultra), OnePlus (13), Xiaomi, and Realme with verified hardware specifications.\n• **POS Invoicing Engine**: Automated printable PDF tax invoice generation (\`invoice.php\`) with full 18% GST calculations and official order stamps.\n• **Checkout Pipeline**: Interactive shopping cart with express checkout supporting COD, Instant UPI QR, and Card payments.\n• **Retail Operations**: 7-table MySQL schema (\`mobile_store.sql\`) tracking live stock quantities, order dispatch stages, and customer feedback.`,
      actions: [
        { label: 'Open Live Mobile Store', url: 'https://meetaj369.github.io/HP_MobileStore_Final/' },
        { label: 'View GitHub Repository', url: 'https://github.com/MeetAj369/HP_MobileStore_Final' },
        { label: 'View in Projects', onClick: () => scrollToSection('projects') }
      ]
    };
  }

  // 11. HP Personal Expense Tracker
  if (
    q.includes('expense') ||
    q.includes('wealthpulse') ||
    q.includes('budget') ||
    q.includes('ledger') ||
    q.includes('wallet') ||
    q.includes('spending') ||
    q.includes('finance') ||
    q.includes('money')
  ) {
    return {
      text: `💰 **HP Personal Expense Tracker (WealthPulse MERN & PWA Finance OS - Live)**:\n\n• **Core Concept**: Built around **"understand your money in seconds"** - one-line smart NLP transaction parsing (\`"₹595 fuel UPI Shell pump"\`), wallet transfers, custom categories & bill splitting (\`Paid / Pending\`).\n• **Multi-Wallet & Intelligence**: Atomic balance tracking across Bank Accounts, UPI Wallets, Credit Cards & Cash, dynamic **WealthPulse Score (0–100)**, Safe-to-Spend daily runway & What-If financial simulator.\n• **Fixed Bills & Statements**: 30-day upcoming due queue with 1-tap recording, annual subscription reality check, Chart.js 4 analytics, Command Palette (\`Ctrl+K\`), and CSV/JSON/PDF export.\n• **MERN + Offline PWA Stack**: React 19, Vite 6, Tailwind CSS 4, React Router 7, Express, MongoDB + Mongoose 8 (9 models, 11 API routes, Zod, JWT, Helmet, embedded MongoDB persistence), Service Worker (\`sw.js\`) offline queue & live Render cloud deployment.`,
      actions: [
        { label: 'Open Live Expense Tracker', url: 'https://hp-expense-tracker.onrender.com' },
        { label: 'View GitHub Repository', url: 'https://github.com/MeetAj369/HP-Expense-Tracker' },
        { label: 'View in Projects', onClick: () => scrollToSection('projects') }
      ]
    };
  }

  // AI Chat Assistant
  if (
    q.includes('chat assistant') ||
    q.includes('ai chat') ||
    q.includes('ai assistant') ||
    q.includes('chatbot') ||
    q.includes('streaming') ||
    q.includes('token stream') ||
    q.includes('chat-assistant') ||
    q.includes('voice input') ||
    q.includes('speech')
  ) {
    return {
      text: `🤖 **AI Chat Assistant (Real-Time LLM Token Streaming Platform)**:\n\n• **Core Scope**: An intelligent conversational interface featuring real-time Server-Sent Events (SSE) token streaming, multi-model engine routing, speech synthesis & voice input, and syntax-highlighted code blocks with instant copy.\n• **Multi-Model Routing**: Supports switching between Claude 3.5 Sonnet, Gemini 1.5 Pro, GPT-4o, and Meet AI with custom temperature and system instruction tuning.\n• **Voice & Speech**: Interactive Web Speech API microphone voice recognition and natural text-to-speech audio reader playback.\n• **Architecture**: Fully self-contained liquid glass client hosted live on GitHub Pages with FastAPI (Python 3.12 async) and PHP EventStream backends.\n• **Tech Stack**: FastAPI, Python 3.12, SSE Streaming, JavaScript, Web Speech API & Liquid Glass UI.`,
      actions: [
        { label: 'View GitHub Repository', url: 'https://github.com/MeetAj369/AI-Chat-Assistant' },
        { label: 'View in Projects', onClick: () => scrollToSection('projects') }
      ]
    };
  }

  // 11b. OmniBridge
  if (
    q.includes('omnibridge') ||
    q.includes('omni bridge') ||
    q.includes('touchpad') ||
    q.includes('webrtc') ||
    q.includes('remote') ||
    q.includes('camera') ||
    q.includes('file drop')
  ) {
    return {
      text: `📱 **OmniBridge (Phone-to-Laptop Remote, Camera & File Drop)**:\n\n• **Zero phone install**: Scan a QR code or enter a pairing code to connect your phone to your laptop.\n• **4 modes**: Presentation clicker + talk timer, Transfer (two-way SHA-256 verified files up to 100 MB + session clipboard), Remote touchpad/keyboard/air-mouse, and live WebRTC Camera (144p to 4K with PiP & snapshot).\n• **Stack**: React 19, Socket.IO, WebRTC, Node.js, Express, MongoDB, PWA, plus Windows helper.\n• **Note**: Hosted on Render free tier - first visit may take up to a minute while the server wakes up.`,
      actions: [
        { label: 'Open OmniBridge (Live)', url: 'https://omnibridge.tech' },
        { label: 'View in Projects', onClick: () => scrollToSection('projects') }
      ]
    };
  }

  // 12. Projects Overview
  if (
    q.includes('project') ||
    q.includes('built') ||
    q.includes('work') ||
    q.includes('portfolio') ||
    q.includes('selling') ||
    q.includes('app')
  ) {
    return {
      text: `💻 **Meet's 8 Projects**:\n\n1. **OmniBridge (Live WebRTC + Socket.IO)**: QR-paired phone-to-laptop touchpad, slide clicker, live camera & SHA-256 file drop *(Render free tier: ~30-60s wake-up)*.\n2. **HP Personal Expense Tracker (Live MERN + PWA)**: WealthPulse finance OS with 1-line NLP entry, multi-wallet ledgers & offline support *(Render free tier: ~30-60s wake-up)*.\n3. **GenOS (Live MERN + AI)**: Generational guide across 11 eras (1883-2069) with SSE debates & cited Pew/McCrindle boundaries.\n4. **CareerSync**: TechSprint 2.0 platform (Next.js 16, FastAPI, PostgreSQL, 49+ career paths).\n5. **HP TechPulse, HP Mobile Store, AI Chat Assistant & Developer Portfolio**.`,
      actions: [
        { label: 'Open OmniBridge (Live)', url: 'https://omnibridge.tech' },
        { label: 'Open Expense Tracker (Live)', url: 'https://hp-expense-tracker.onrender.com' },
        { label: 'View All 8 Projects', onClick: () => scrollToSection('projects') }
      ]
    };
  }

  // 11. Certifications (MongoDB, IIT Bombay, Anthropic)
  if (
    q.includes('certif') ||
    q.includes('course') ||
    q.includes('credential') ||
    q.includes('credly') ||
    q.includes('vector') ||
    q.includes('iit') ||
    q.includes('bombay') ||
    q.includes('anthropic') ||
    q.includes('claude') ||
    q.includes('machine learning') ||
    q.includes('data science')
  ) {
    return {
      text: `🏆 **Meet's 4 Verified Certifications**:\n\n1. **Building AI-Powered Search with MongoDB Vector Search** - MongoDB, Inc. (Dec 2026 · Credly Verified)\n2. **Artificial Intelligence (AI)** - Techfest @IIT Bombay (2026)\n3. **Machine Learning (ML)** - Techfest @IIT Bombay (2026)\n4. **Claude AI** - AI-Assisted Coding, Debugging & Development Workflows - Anthropic (2025)`,
      actions: [
        { label: 'Verify MongoDB Credly Badge', url: 'https://www.credly.com/badges/9c86e183-0701-462c-b0cc-f588eddd556d' },
        { label: 'View Certifications', onClick: () => scrollToSection('certifications') }
      ]
    };
  }

  // 12. Contact / Resume / Availability
  if (
    q.includes('contact') ||
    q.includes('email') ||
    q.includes('mail') ||
    q.includes('phone') ||
    q.includes('call') ||
    q.includes('whatsapp') ||
    q.includes('reach') ||
    q.includes('message') ||
    q.includes('resume') ||
    q.includes('cv') ||
    q.includes('available') ||
    q.includes('availability') ||
    q.includes('job') ||
    q.includes('intern') ||
    q.includes('location') ||
    q.includes('anand')
  ) {
    return {
      text: `📬 **Contact Information & Availability**:\n\n• **Status**: 🟢 **Available Immediately** for Full-Stack / Frontend Developer internships and entry-level engineering roles!\n• **Email**: ${personalInfo.email}\n• **Phone / WhatsApp**: ${personalInfo.phone}\n• **Location**: Anand, Gujarat, India (Open to Remote, Hybrid, & Relocation)\n• **Official Resume**: Verified PDF CV available for direct download.`,
      actions: [
        { label: 'Download Resume (PDF)', url: personalInfo.resumePath, download: true },
        { label: 'Send Direct Message', onClick: () => scrollToSection('contact') }
      ]
    };
  }

  // 13. General / Natural Fallback Response
  return {
    text: `Thanks for asking about that! 😊\n\nMeet Chauhan is a **Full Stack & Frontend Developer** with expertise in ReactJS, Next.js 16, Python FastAPI, and PostgreSQL. He maintains an **8.73 CGPA** at Charutar Vidya Mandal University and is best known for architecting **CareerSync** (TechSprint 2.0 Hackathon) and **HP TechPulse**.\n\nYou can ask me specifically about his **qualifications**, **projects**, **tech stack**, **certifications**, or **how to contact him**!`,
    actions: [
      { label: 'Download Resume PDF', url: personalInfo.resumePath, download: true },
      { label: 'Explore Projects', onClick: () => scrollToSection('projects') },
      { label: 'Get In Touch', onClick: () => scrollToSection('contact') }
    ]
  };
};

// Formats inline markdown (**bold** and `code`) cleanly without raw markdown artifacts
const renderInlineTokens = (str) => {
  if (!str) return null;
  const tokens = str.split(/(\*\*.*?\*\*|`.*?`)/g);
  return tokens.map((tok, idx) => {
    if (tok.startsWith('**') && tok.endsWith('**') && tok.length >= 4) {
      return (
        <strong key={idx} className={styles.boldText}>
          {tok.slice(2, -2)}
        </strong>
      );
    }
    if (tok.startsWith('`') && tok.endsWith('`') && tok.length >= 2) {
      return (
        <code key={idx} className={styles.inlineCode}>
          {tok.slice(1, -1)}
        </code>
      );
    }
    return tok;
  });
};

const renderFormattedText = (text) => {
  if (!text) return null;
  return text.split('\n').map((line, lineIdx) => {
    if (!line.trim()) {
      return <span key={lineIdx} className={styles.blankLine} />;
    }
    return (
      <span key={lineIdx} className={styles.textLine}>
        {renderInlineTokens(line)}
      </span>
    );
  });
};

const AIAssistant = ({ initialOpen = false }) => {
  const [isOpen, setIsOpen] = useState(initialOpen);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hi there! 👋 I'm Meet's personal AI assistant. How can I help you? Ask me anything about his qualifications, projects, skills, education at CVMU, or hackathons!",
      actions: []
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showQuestions, setShowQuestions] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [speakingId, setSpeakingId] = useState(null);
  const [voiceFeedback, setVoiceFeedback] = useState(null);
  const chatEndRef = useRef(null);
  const inputRef = useRef(null);
  const recognitionRef = useRef(null);
  const transcriptRef = useRef('');
  const utteranceRef = useRef(null);
  const speechTimerRef = useRef(null);
  const resumeIntervalRef = useRef(null);
  const activeSpeakTokenRef = useRef(0);
  const voicesRef = useRef([]);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const handleOpenEvent = () => setIsOpen(true);
    window.addEventListener('open-ai-assistant', handleOpenEvent);
    return () => window.removeEventListener('open-ai-assistant', handleOpenEvent);
  }, []);

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping, showQuestions]);

  // Preload browser SpeechSynthesis voices so iOS Safari, Android Chrome, and Desktop have voices ready
  useEffect(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    const synth = window.speechSynthesis;
    const updateVoices = () => {
      try {
        const loaded = synth.getVoices();
        if (loaded && loaded.length > 0) voicesRef.current = loaded;
      } catch (_) {}
    };
    updateVoices();
    if ('onvoiceschanged' in synth) {
      synth.addEventListener?.('voiceschanged', updateVoices);
    }
    return () => {
      synth.removeEventListener?.('voiceschanged', updateVoices);
    };
  }, []);

  // Hard scroll lock on both <html> and <body> when chat is open
  useEffect(() => {
    if (!isOpen) return undefined;
    const scrollY = window.scrollY;
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevHtmlOverscroll = html.style.overscrollBehavior;
    const prevOverflow = body.style.overflow;
    const prevPosition = body.style.position;
    const prevTop = body.style.top;
    const prevLeft = body.style.left;
    const prevRight = body.style.right;
    const prevWidth = body.style.width;
    const prevOverscroll = body.style.overscrollBehavior;

    html.style.overflow = 'hidden';
    html.style.overscrollBehavior = 'none';
    body.style.overflow = 'hidden';
    body.style.position = 'fixed';
    body.style.top = `-${scrollY}px`;
    body.style.left = '0';
    body.style.right = '0';
    body.style.width = '100%';
    body.style.overscrollBehavior = 'none';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      html.style.overflow = prevHtmlOverflow;
      html.style.overscrollBehavior = prevHtmlOverscroll;
      body.style.overflow = prevOverflow;
      body.style.position = prevPosition;
      body.style.top = prevTop;
      body.style.left = prevLeft;
      body.style.right = prevRight;
      body.style.width = prevWidth;
      body.style.overscrollBehavior = prevOverscroll;
      window.scrollTo(0, scrollY);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const stopSpeaking = () => {
    activeSpeakTokenRef.current += 1;
    if (speechTimerRef.current) {
      clearTimeout(speechTimerRef.current);
      speechTimerRef.current = null;
    }
    if (resumeIntervalRef.current) {
      clearInterval(resumeIntervalRef.current);
      resumeIntervalRef.current = null;
    }
    utteranceRef.current = null;
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
    setSpeakingId(null);
  };

  // Cancel any active speech or microphone recognition when window closes or unmounts
  useEffect(() => {
    if (!isOpen) {
      stopSpeaking();
      setVoiceFeedback(null);
      if (recognitionRef.current) {
        try { recognitionRef.current.abort?.(); } catch (_) {}
        recognitionRef.current = null;
      }
      setIsListening(false);
    }
    return () => {
      if (!isOpen) return;
      stopSpeaking();
      if (recognitionRef.current) {
        try { recognitionRef.current.abort?.(); } catch (_) {}
      }
    };
  }, [isOpen]);

  const showVoiceStatus = (msg, autoHideMs = 6000) => {
    setVoiceFeedback(msg);
    if (autoHideMs > 0) {
      setTimeout(() => {
        setVoiceFeedback((curr) => (curr === msg ? null : curr));
      }, autoHideMs);
    }
  };

  // Voice Input (Web Speech Recognition with live interim feedback & clear error messages)
  const toggleListening = () => {
    setVoiceFeedback(null);

    if (isListening) {
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch (_) {}
      }
      setIsListening(false);
      return;
    }

    const SpeechRecognition =
      typeof window !== 'undefined' &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);

    if (!SpeechRecognition) {
      showVoiceStatus(
        "Live browser voice recognition isn't supported in this browser. Tap the text box and use your keyboard's mic button, or type your question."
      );
      inputRef.current?.focus();
      return;
    }

    if (typeof window !== 'undefined' && window.isSecureContext === false) {
      showVoiceStatus('Microphone input requires HTTPS or localhost.');
      return;
    }

    // Stop active TTS playback so the microphone doesn't record the assistant's voice
    stopSpeaking();

    try {
      if (recognitionRef.current) {
        try { recognitionRef.current.abort?.(); } catch (_) {}
      }

      const recognition = new SpeechRecognition();
      const browserLang = typeof navigator !== 'undefined' ? navigator.language : '';
      recognition.lang = browserLang && browserLang.toLowerCase().startsWith('en') ? browserLang : 'en-US';
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      transcriptRef.current = '';
      let hadFinalResult = false;
      let errored = false;

      recognition.onstart = () => {
        setIsListening(true);
        setVoiceFeedback('Listening… speak your question clearly.');
      };

      recognition.onresult = (event) => {
        let finalStr = '';
        let interimStr = '';
        for (let i = 0; i < event.results.length; i += 1) {
          const piece = event.results[i][0]?.transcript || '';
          if (event.results[i].isFinal) {
            finalStr += piece;
          } else {
            interimStr += piece;
          }
        }
        const combined = (finalStr || interimStr).trim();
        transcriptRef.current = combined;
        if (combined) {
          setInput(combined);
        }
        if (finalStr.trim()) {
          hadFinalResult = true;
          setVoiceFeedback(null);
          handleSend(finalStr.trim());
        }
      };

      recognition.onnomatch = () => {
        showVoiceStatus("Didn't catch that clearly - tap the mic and speak a bit closer.");
      };

      recognition.onerror = (event) => {
        errored = true;
        setIsListening(false);
        const code = event?.error;
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          showVoiceStatus(
            'Microphone access is blocked. Allow mic permission in browser settings, or tap the text box to type or use your keyboard mic.'
          );
          inputRef.current?.focus();
        } else if (code === 'audio-capture') {
          showVoiceStatus('No active microphone found on this device. You can type your question below.');
        } else if (code === 'network') {
          showVoiceStatus(
            'This browser could not reach its online speech service (common in Brave/Firefox/iOS Chrome). Tap the text box to use your keyboard mic or type.'
          );
          inputRef.current?.focus();
        } else if (code === 'no-speech') {
          showVoiceStatus('No speech detected. Tap the mic and speak right away.');
        } else if (code !== 'aborted') {
          showVoiceStatus('Voice input stopped unexpectedly. You can tap the mic again or type below.');
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        recognitionRef.current = null;
        if (!errored && !hadFinalResult && transcriptRef.current) {
          const leftover = transcriptRef.current.trim();
          transcriptRef.current = '';
          if (leftover) {
            setVoiceFeedback(null);
            handleSend(leftover);
          }
        } else if (!errored && !transcriptRef.current) {
          setVoiceFeedback((curr) => (curr?.startsWith('Listening') ? null : curr));
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (e) {
      setIsListening(false);
      showVoiceStatus(
        'Could not start voice recognition in this browser. Tap the text box to type or use your device keyboard mic.'
      );
      inputRef.current?.focus();
    }
  };

  // Text-to-Speech (Cross-browser safe Web Speech Synthesis with chunking & user-gesture preservation)
  const cleanSpeechText = (text) => {
    if (!text) return '';
    return text
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
      .replace(/\*\*(.*?)\*\*/g, '$1')
      .replace(/`(.*?)`/g, '$1')
      .replace(/[#•*_]/g, ' ')
      .replace(/https?:\/\/[^\s]+/g, '')
      .replace(/\s+/g, ' ')
      .replace(/\n+/g, '. ')
      .trim();
  };

  const splitSpeechChunks = (text) => {
    if (!text) return [];
    const parts = text.match(/[^.!?]+[.!?]*/g) || [text];
    const chunks = [];
    let current = '';
    for (const part of parts) {
      const trimmed = part.trim();
      if (!trimmed) continue;
      if ((current + ' ' + trimmed).trim().length <= 165) {
        current = (current ? `${current} ${trimmed}` : trimmed);
      } else {
        if (current) chunks.push(current);
        current = trimmed;
      }
    }
    if (current) chunks.push(current);
    return chunks;
  };

  const handleSpeak = (text, id) => {
    if (typeof window === 'undefined' || !window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') {
      showVoiceStatus('Text-to-speech playback is not supported in this browser.');
      return;
    }

    if (speakingId === id) {
      stopSpeaking();
      return;
    }

    const synth = window.speechSynthesis;
    const wasBusy = synth.speaking || synth.pending;

    stopSpeaking();
    const token = activeSpeakTokenRef.current;

    const clean = cleanSpeechText(text);
    const chunks = splitSpeechChunks(clean);
    if (chunks.length === 0) return;

    const voices = voicesRef.current.length ? voicesRef.current : (synth.getVoices?.() || []);
    const preferredVoice =
      voices.find((v) => v.default && /^en/i.test(v.lang)) ||
      voices.find((v) => /^en-US/i.test(v.lang)) ||
      voices.find((v) => /^en/i.test(v.lang)) ||
      null;

    setSpeakingId(id);

    // Chrome pause bug workaround for long messages
    resumeIntervalRef.current = setInterval(() => {
      try {
        if (synth.paused) synth.resume();
      } catch (_) {}
    }, 7000);

    const speakChunkAt = (index) => {
      if (activeSpeakTokenRef.current !== token) return;
      if (index >= chunks.length) {
        stopSpeaking();
        return;
      }

      const utterance = new SpeechSynthesisUtterance(chunks[index]);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.lang = preferredVoice?.lang || 'en-US';
      if (preferredVoice) utterance.voice = preferredVoice;
      utteranceRef.current = utterance;

      utterance.onend = () => {
        if (activeSpeakTokenRef.current !== token) return;
        speakChunkAt(index + 1);
      };

      utterance.onerror = (ev) => {
        if (activeSpeakTokenRef.current !== token) return;
        const errType = ev?.error;
        stopSpeaking();
        if (errType && errType !== 'canceled' && errType !== 'interrupted') {
          showVoiceStatus('Audio playback could not play on this browser (check silent switch or browser audio permissions).');
        }
      };

      try {
        synth.resume?.();
        synth.speak(utterance);
      } catch (_) {
        stopSpeaking();
        showVoiceStatus('Audio playback is unavailable in this browser.');
      }
    };

    // Keep first .speak() synchronous when idle (required by iOS Safari user gesture)
    // and only wait 60ms if we had to cancel an active utterance (avoids Chromium cancel+speak race).
    if (wasBusy) {
      speechTimerRef.current = setTimeout(() => {
        speakChunkAt(0);
      }, 65);
    } else {
      speakChunkAt(0);
    }
  };

  const handleSend = (textToSend) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: query.trim()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    setShowQuestions(false);

    // Dynamic latency: natural AI thinking cadence
    const latency = Math.min(300 + query.length * 8, 650);

    setTimeout(() => {
      const response = getAIResponse(query);
      const botMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        text: response.text,
        actions: response.actions || []
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, latency);
  };

  return (
    <>
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          className={styles.fabBtn}
          onClick={() => setIsOpen(true)}
          title="Ask about Meet"
          aria-label="Ask about Meet"
        >
          <div className={styles.fabIconWrap}>
            <Bot size={18} className={styles.botIcon} />
          </div>
          <span className={styles.fabLabel}>
            <span className={styles.liveDot} />
            Ask about Meet
          </span>
        </button>
      )}

      {/* Floating Chat Panel & Backdrop */}
      {isOpen && (
        <>
          <div
            className={styles.backdropOverlay}
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          <div className={styles.chatWindow} role="dialog" aria-modal="true" aria-label="Meet's AI Assistant">
            {/* Header */}
            <div className={styles.chatHeader}>
              <div className={styles.headerLeft}>
                <div className={styles.avatar}>
                  <Bot size={20} color="#ffffff" />
                  <span className={styles.onlineDot} />
                </div>
                <div>
                  <h3 className={styles.headerTitle}>
                    Ask about Meet
                  </h3>
                  <p className={styles.headerSubtitle}>Quick answers on projects, stack, education, and contact info.</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className={styles.closeBtn}
                title="Close Assistant"
                aria-label="Close Assistant"
              >
                <X size={18} />
              </button>
            </div>

          {/* Messages Area */}
          <div className={styles.messagesContainer}>
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`${styles.messageRow} ${msg.sender === 'user' ? styles.userRow : styles.botRow}`}
              >
                {msg.sender === 'bot' && (
                  <div className={styles.botAvatar}>
                    <Sparkles size={14} color="#d98a5b" />
                  </div>
                )}
                <div className={`${styles.bubble} ${msg.sender === 'user' ? styles.userBubble : styles.botBubble}`}>
                  <div className={styles.messageText}>
                    {renderFormattedText(msg.text)}
                  </div>

                  {/* Action Pills inside Bot Messages */}
                  {msg.actions && msg.actions.length > 0 && (
                    <div className={styles.actionPills}>
                      {msg.actions.map((act, idx) => (
                        act.url ? (
                          <a
                            key={idx}
                            href={act.url}
                            target={act.download ? '_self' : '_blank'}
                            rel="noopener noreferrer"
                            download={act.download ? 'Meet_Chauhan_Resume.pdf' : undefined}
                            className={styles.actionPill}
                            onClick={() => { if (!act.download) setIsOpen(false); }}
                          >
                            {act.download ? <Download size={13} /> : <ExternalLink size={13} />}
                            <span>{act.label}</span>
                          </a>
                        ) : (
                          <button
                            key={idx}
                            onClick={() => {
                              act.onClick?.();
                              setIsOpen(false);
                            }}
                            className={styles.actionPill}
                          >
                            <span>{act.label}</span>
                          </button>
                        )
                      ))}
                    </div>
                  )}

                  {/* Audio Speech Readout for Bot Responses */}
                  {msg.sender === 'bot' && (
                    <div className={styles.msgMetaRow}>
                      <button
                        type="button"
                        onClick={() => handleSpeak(msg.text, msg.id)}
                        className={`${styles.speakBtn} ${speakingId === msg.id ? styles.speakBtnActive : ''}`}
                        title={speakingId === msg.id ? "Stop audio playback" : "Listen to this response"}
                        aria-label="Listen to response"
                      >
                        {speakingId === msg.id ? <VolumeX size={13} /> : <Volume2 size={13} />}
                        <span>{speakingId === msg.id ? 'Stop Audio' : 'Listen'}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className={`${styles.messageRow} ${styles.botRow}`}>
                <div className={styles.botAvatar}>
                  <Sparkles size={14} color="#d98a5b" />
                </div>
                <div className={`${styles.bubble} ${styles.botBubble}`}>
                  <div className={styles.typingIndicator}>
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Sleek Horizontal Suggested Prompts Ribbon */}
          {showQuestions && (
            <div className={styles.bottomTray}>
              <div className={styles.trayHeader}>
                <span className={styles.trayLabel}>
                  <Sparkles size={12} className={styles.traySparkle} /> Suggested Prompts
                </span>
                <button
                  type="button"
                  className={styles.dismissChipsBtn}
                  onClick={() => setShowQuestions(false)}
                  title="Hide suggestions"
                  aria-label="Hide suggested prompts"
                >
                  <X size={13} />
                </button>
              </div>
              <div className={styles.questionsList}>
                {QUICK_PROMPTS.map((item, i) => (
                  <button
                    key={i}
                    onClick={() => handleSend(item.query)}
                    className={styles.questionChip}
                  >
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Voice Status / Helpful Microphone Feedback Banner */}
          {voiceFeedback && (
            <div className={styles.voiceNoticeBar} role="status" aria-live="polite">
              <span>{voiceFeedback}</span>
              <button
                type="button"
                onClick={() => setVoiceFeedback(null)}
                className={styles.voiceNoticeClose}
                aria-label="Dismiss voice notice"
              >
                <X size={13} />
              </button>
            </div>
          )}

          {/* Input Bar with Voice Input & Text Submission */}
          <form
            className={styles.inputBar}
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isListening ? "Listening... Speak now..." : "Ask a question about Meet..."}
              className={styles.inputField}
              aria-label="Ask a question"
            />
            <button
              type="button"
              onClick={toggleListening}
              className={isListening ? styles.micBtnActive : styles.micBtn}
              title={isListening ? "Listening... click to stop recording" : "Voice input (Microphone)"}
              aria-label={isListening ? "Stop voice input" : "Start voice input"}
              aria-pressed={isListening}
            >
              {isListening ? <MicOff size={16} /> : <Mic size={16} />}
            </button>
            <button
              type="submit"
              disabled={!input.trim()}
              className={styles.sendBtn}
              aria-label="Send message"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      </>
    )}
    </>
  );
};

export default AIAssistant;
