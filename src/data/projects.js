export const projects = [
  {
    id: 1,
    title: 'HP Personal Expense Tracker - WealthPulse MERN & PWA Finance OS',
    fileName: 'nlpParser.js',
    codeSnippet: `// One-line NLP Quick Entry + WealthPulse MERN Engine
const tx = parseQuickEntry('₹595 fuel UPI Shell pump', {
  categories, paymentMethods, accounts
}); // Atomic balance update + offline sw.js sync`,
    description: 'Architected a full-stack MERN + PWA personal finance operating system built to help users understand their money in seconds. Features natural-language one-line transaction parsing ("₹595 fuel UPI Shell pump"), multi-wallet atomic accounting across banks, UPI, credit cards, and cash, interactive bill splitting (Paid/Pending), a dynamic WealthPulse Score (0-100), Safe-to-Spend & What-If simulators, 30-day upcoming fixed bills queue, annual statements with CSV/JSON/PDF export, Command Palette (Ctrl+K), adaptive Light/Dark/System branding, Service Worker offline queue (sw.js), and Express + Zod + JWT + Mongoose 8 backend (9 models, 11 REST routes with embedded MongoDB persistence) deployed live on Render.',
    shortDescription: 'Full-stack MERN + PWA personal finance OS with 1-line NLP quick entry, multi-wallet atomic accounting, WealthPulse 0-100 health score & offline support.',
    technologies: ['React 19', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS 4', 'Chart.js 4', 'PWA Offline'],
    features: [
      'One-line smart NLP transaction parser ("₹595 fuel UPI Shell pump"), wallet transfers & bill splitting',
      'Multi-wallet atomic accounting unifying bank accounts, UPI wallets, credit cards & cash',
      'Dynamic WealthPulse Score (0-100), Safe-to-Spend daily runway & What-If financial simulator',
      '30-day fixed bills due queue with 1-tap recording & annual subscription reality check',
      'Chart.js 4 cashflow analytics, Command Palette (Ctrl+K) & CSV/JSON/PDF statement export',
      'Express + Mongoose 8 API (9 models, 11 REST routes), Zod, JWT, Helmet & embedded MongoDB persistence',
      'Offline-first PWA Service Worker (sw.js), local tx sync queue & full-stack Render deployment'
    ],
    github: 'https://github.com/MeetAj369/HP-Expense-Tracker',
    liveDemo: 'https://hp-expense-tracker.onrender.com',
    liveNote: 'Hosted on Render free tier - may take 30-60 seconds to wake up on first visit.',
    image: '/uploads/live-hp-expensetracker.webp',
    featured: true,
    category: 'Financial / Full Stack'
  },
  {
    id: 8,
    title: 'OmniBridge - Phone-to-Laptop Remote, Camera & File Drop',
    fileName: 'omnibridge.js',
    codeSnippet: `// QR-paired real-time room across phone & laptop
socket.emit('room:mode', { roomCode, mode: 'camera' });
// Modes: Presentation | Transfer (SHA-256) | Remote | WebRTC Camera`,
    description: 'Built OmniBridge, a cross-device web ecosystem that turns any phone into a wireless touchpad, presentation clicker, live WebRTC camera (144p to 4K), and SHA-256 verified file drop for a laptop with zero app install on the phone - scan a QR code or enter a pairing code to connect. Supports four synchronized modes (Presentation with talk timer, Transfer with up to 100 MB relay & session clipboard, Remote touchpad with shortcuts & air-mouse, and Camera with Float Mini / PiP / Snapshot), backed by Node.js, Express, Socket.IO, WebRTC, MongoDB, and a Windows helper.',
    shortDescription: 'QR-paired MERN + WebRTC + Socket.IO web app turning your phone into a wireless touchpad, slide clicker, live camera & SHA-256 file drop with no phone install.',
    technologies: ['React 19', 'Socket.IO', 'WebRTC', 'Node.js', 'Express', 'MongoDB', 'PWA'],
    features: [
      'Zero-install phone pairing via QR code or typed room code with clean leave/reset flow',
      'Presentation mode: Next/Back clicker, talk timer with 1-minute buzz alert & blank screen',
      'Transfer mode: two-way SHA-256 verified file drop (up to 100 MB relay) & session clipboard',
      'Remote mode: touchpad, two-finger scroll, keyboard, media controls & air-mouse via Windows helper',
      'Camera mode: live front/back phone camera (144p to 4K) with Stage, Float Mini, PiP & PNG snapshot',
      'Node.js + Express + Socket.IO + MongoDB/Mongoose backend with local Windows helper & Render deploy'
    ],
    github: null,
    liveDemo: 'https://omnibridge.tech',
    liveNote: 'Free hosting (Render) - first visit may take up to a minute while the server wakes up.',
    image: '/uploads/live-omnibridge.webp',
    featured: true,
    category: 'Real-Time / Full Stack'
  },
  {
    id: 2,
    title: 'GenOS - Generational Intelligence & Chrono-Cultural OS',
    fileName: 'GenOS.jsx',
    codeSnippet: `// ChronoShift + CuspLab Unified MERN + AI Engine
const debate = await genOs.streamCouncil({
  eras: ['1989 CRT', 'Gen Z', '2065 Holo'],
  span: '1883-2069 (186 years)',
  model: 'Gemini / Smart Era Vector RAG'
});`,
    description: 'Architected a full-stack MERN + AI generational & cultural platform exploring 11 human generations across 186 years (1883-2069, from Lost Generation through speculative Generation Delta). Features an instant birth-year finder with shareable deep links, scannable timeline & generation cards (defining events, tech, music, slang, values), cited Pew vs. McCrindle boundaries, accessible Light/Dark era accents, offline Service Worker support, plus interactive Mindset Quiz, Generational Roundtable (SSE), Tone Shift Translator, Policy Message Check, and 2025-2069 Future Simulator.',
    shortDescription: 'Full-stack MERN + AI guide to 11 generations (1883-2069) featuring instant birth-year finder, events/tech/music/slang cards, cited Pew/McCrindle boundaries & offline PWA.',
    technologies: ['React 19', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS 4', 'SSE Streaming', 'PWA Offline'],
    features: [
      'Instant Birth-Year Finder (1883-2069) with shareable URLs & Pew/McCrindle cusp boundary notes',
      'Scannable horizontal timeline & 11 generation cards covering events, tech, music, slang & values',
      'Explicit speculative warnings for 2025-2069 projections plus cited Pew, McCrindle & Census sources',
      'WCAG AA high-contrast Light/Dark modes, 2-font clean typography & offline Service Worker caching',
      'Interactive Mindset Quiz with SVG Radar chart, Generational Roundtable (SSE) & Cross-Era Tone Shift',
      'Message & Policy Stress-Tester plus 2025-2069 Future Scenario Simulator',
      'Express + MongoDB REST APIs with Zod validation, Helmet, Rate Limiting & zero-login static fallback'
    ],
    github: 'https://github.com/MeetAj369/GenOS',
    liveDemo: 'https://meetaj369.github.io/GenOS/',
    image: '/uploads/live-genos.webp',
    featured: true,
    category: 'AI / Full Stack'
  },
  {
    id: 3,
    title: 'CareerSync - AI Career Guidance Platform',
    fileName: 'CareerSync.tsx',
    codeSnippet: `const careerSync = new AIPlatform({
  paths: 49, fields: 11,
  engine: "Next.js 16 + FastAPI"
});
await careerSync.matchMentor(assessment);`,
    description: 'Developed an AI-powered career navigation platform during TechSprint 2.0 Hackathon, providing guided assessments and career matching across 49+ career paths and 11 fields. Engineered responsive frontend in Next.js 16 & React 19 with TypeScript, Tailwind CSS 4, dark/light themes, and per-tab JWT session management. Built backend using Python (FastAPI, SQLAlchemy) with PostgreSQL (18 tables), automated resume export (Word/PDF), and multi-tier AI mentor fallback.',
    shortDescription: 'AI-powered career navigation platform developed during TechSprint 2.0 with guided assessments across 49+ career paths & 11 fields.',
    technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Python 3.12', 'FastAPI', 'PostgreSQL', 'Tailwind CSS 4'],
    features: [
      'Guided assessments & career matching across 49+ paths & 11 fields',
      'Next.js 16 & React 19 UI with TypeScript and Tailwind CSS 4',
      'Python FastAPI & SQLAlchemy backend with 18-table PostgreSQL schema',
      'Per-tab JWT session management & secure multi-auth workflows',
      'Multi-tier AI mentor fallback architecture for high reliability',
      'Automated resume export engine in Word and PDF formats'
    ],
    github: null,
    liveDemo: null,
    image: '/uploads/banner-careersync.svg',
    logo: '/uploads/careersync-emblem.webp',
    featured: false,
    category: 'AI / Full Stack'
  },
  {
    id: 4,
    title: 'HP TechPulse - IT Asset Lifecycle & Gadget Health Tracker',
    fileName: 'gadget_passport.php',
    codeSnippet: `function calculate_health_score($conn, $gadget_id) {
  $score = 100 - min(30, floor($age_months / 2));
  $score -= min(40, $repairs_count * 8); // -8 pts/repair
  if ($has_warranty) $score += 10;       // active warranty
  if ($has_amc)      $score += 8;        // active AMC
  return ['score' => max(0, min(100, $score)), 'verdict' => 'Excellent'];
}`,
    description: 'Engineered an IT Asset Management (ITAM) and Hardware Lifecycle platform centralizing devices, users, support tickets, maintenance schedules, stock, and vendors in a unified system. Features verifiable Digital Gadget Passports with QR codes and FPDF printable certificates, dynamic Device Health Scoring (0-100 benchmark), automated Written Down Value (WDV) asset depreciation, and a 5-stage IT support ticket workflow (Open -> Assigned -> In-Progress -> Testing -> Resolved). Built Green Pulse sustainability analytics for device carbon footprint and e-waste reduction, backed by a 14-table normalized MySQL schema and multi-role RBAC.',
    shortDescription: 'IT asset lifecycle platform featuring Digital Gadget Passports with QR/PDF certificates, 0-100 Device Health Scoring, WDV depreciation & Green Pulse carbon analytics.',
    technologies: ['PHP (OOP/BCrypt)', 'MySQL (14 Tables)', 'FPDF Engine', 'JavaScript', 'HTML5', 'CSS3'],
    features: [
      'Verifiable Digital Gadget Passport with QR codes and FPDF printable PDF certificates',
      'Dynamic Device Health Intelligence (0-100 score) based on age, repairs, and AMC/warranty coverage',
      'Automated Written Down Value (WDV) asset depreciation engine & Total Cost of Ownership (TCO)',
      '5-Stage IT Support Ticket Lifecycle (Open -> Assigned -> In-Progress -> Testing -> Resolved)',
      'Real-time spares & inventory catalog with low-stock alerts and vendor management',
      'Green Pulse sustainability analytics calculating device carbon footprint and e-waste reduction',
      '14-table normalized MySQL schema (techpulse369) with audit trail logging',
      'Multi-role RBAC with dedicated Administrator, Support Technician, and Employee portals'
    ],
    github: 'https://github.com/MeetAj369/HP-TechPulse',
    liveDemo: null,
    image: '/uploads/live-hp-techpulse.webp',
    logo: '/uploads/hp-techpulse-logo.webp',
    featured: false,
    category: 'Enterprise / Full Stack'
  },
  {
    id: 5,
    title: 'HP Mobile Store - Full-Stack E-Commerce & Retail POS Platform',
    fileName: 'invoice.php',
    codeSnippet: `// Pure PHP PDF Tax Invoice & POS Billing Engine
$items = mysqli_query($conn, "SELECT m.name, oi.quantity, oi.price 
  FROM order_items oi JOIN mobiles m ON oi.mobile_id = m.id 
  WHERE oi.order_id = $order_id");
$pdf->drawInvoice($order, $items, $grand_total, $gst_18);`,
    description: 'Full-stack e-commerce and retail Point-of-Sale (POS) management platform designed for consumer electronics retail. Features a 25+ flagship smartphone catalog across Apple, Samsung, OnePlus, Xiaomi, and Realme, an interactive shopping cart and checkout pipeline with COD, UPI and Card simulations, automated printable PDF GST tax invoice generation (invoice.php), real-time inventory reconciliation with low-stock warnings, and an administrative sales analytics suite.',
    shortDescription: 'Full-stack retail e-commerce portal with 25+ smartphone catalog, POS checkout, stock management & automated PDF GST invoicing.',
    technologies: ['PHP', 'MySQL (7 Tables)', 'FPDF / PDF Engine', 'JavaScript', 'HTML5', 'CSS3'],
    features: [
      'Multi-brand flagship smartphone catalog with detailed hardware specs (RAM, Storage, Optics)',
      'Interactive shopping cart & express checkout supporting COD, UPI QR, and Card payments',
      'Automated printable PDF tax invoice generation with GST breakdown and order stamps',
      'Real-time inventory and warehouse stock monitoring with low-stock threshold alerts',
      'Admin command center with revenue analytics, sales reporting, and order status tracking',
      'Customer portal for order history tracking and re-downloading tax invoices'
    ],
    github: 'https://github.com/MeetAj369/HP_MobileStore_Final',
    liveDemo: 'https://meetaj369.github.io/HP_MobileStore_Final/',
    image: '/uploads/live-hp-mobilestore.webp',
    featured: false,
    category: 'E-Commerce / Full Stack'
  },
  {
    id: 6,
    title: 'AI Chat Assistant',
    fileName: 'ChatAssistant.jsx',
    codeSnippet: `// Real-Time Server-Sent Events (SSE) Streaming Engine
const response = await fetch('/api/chat/stream', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ model: 'claude-3-5-sonnet', prompt })
});
const reader = response.body.getReader();
while (true) {
  const { done, value } = await reader.read();
  if (done) break;
  streamTokenToBuffer(decoder.decode(value));
}`,
    description: 'A full-stack conversational AI assistant engineered with real-time SSE token streaming, multi-model engine routing (Claude 3.5 Sonnet, Gemini 1.5 Pro, GPT-4o), dynamic Markdown code syntax rendering with one-click clipboard copy, Web Speech voice input and voice synthesis audio playback, and persistent localStorage session history.',
    shortDescription: 'Intelligent AI chat interface with real-time token streaming, speech synthesis & multi-model routing.',
    technologies: ['FastAPI', 'Python 3.12', 'SSE Streaming', 'JavaScript', 'Speech API'],
    features: [
      'Server-Sent Events (SSE) real-time token streaming engine',
      'Multi-model engine routing supporting Claude 3.5 Sonnet, Gemini 1.5 Pro, GPT-4o & Meet AI',
      'Built-in Web Speech API voice input recognition and text-to-speech audio reader playback',
      'Instant Markdown parser rendering syntax-highlighted code blocks with one-click copy',
      'Persistent multi-chat session management in localStorage with Markdown export capabilities',
      'Python FastAPI & PHP EventStream backends paired with a lightweight web client'
    ],
    github: 'https://github.com/MeetAj369/AI-Chat-Assistant',
    liveDemo: null,
    image: '/uploads/banner-aiassistant.svg',
    featured: false,
    category: 'AI / Full Stack'
  },
  {
    id: 7,
    title: 'Personal Developer Portfolio',
    fileName: 'PortfolioShowcase.jsx',
    codeSnippet: `// Multi-section React 18 + Vite 8 Portfolio
import { Navbar, Hero, Projects, Contact } from './components';
const { theme, toggleTheme } = useTheme();`,
    description: 'My personal portfolio built with React 18 and Vite 8, featuring warm editorial dark/light themes, Newsreader + DM Sans typography, a scroll-locked mobile drawer, interactive CLI card, Ask about Meet assistant with voice I/O, Cloudflare Web Analytics, and automated GitHub Actions deployment.',
    shortDescription: 'Personal portfolio built with React 18 & Vite 8 featuring editorial dark/light themes, interactive CLI card & CI/CD deploy to meetportfolio.dev.',
    technologies: ['React 18', 'Vite 8', 'CSS Modules', 'JavaScript', 'GitHub Actions'],
    features: [
      'Warm obsidian dark & ivory light themes persisted in localStorage (Alt+T shortcut)',
      'Scroll-locked mobile navigation drawer and responsive layouts across phone and desktop',
      'Interactive CLI card and built-in Ask about Meet assistant with voice input/readout',
      'Automated GitHub Actions CI/CD deployment to custom domain meetportfolio.dev'
    ],
    github: 'https://github.com/MeetAj369/Meet-Portfolio',
    liveDemo: 'https://meetportfolio.dev/',
    image: '/uploads/live-meet-portfolio.webp',
    logo: '/uploads/logo.webp',
    featured: false,
    category: 'Frontend / UI'
  }
];
