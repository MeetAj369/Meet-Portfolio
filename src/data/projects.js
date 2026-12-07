export const projects = [
  {
    id: 1,
    title: 'HP Personal Expense Tracker — WealthPulse MERN & PWA Finance OS',
    fileName: 'nlpParser.js',
    codeSnippet: `// One-line NLP Quick Entry + WealthPulse MERN Engine
const tx = parseQuickEntry('₹595 fuel UPI Shell pump', {
  categories, paymentMethods, accounts
}); // Atomic balance update + offline sw.js sync`,
    description: 'Architected a full-stack MERN + PWA personal finance operating system built to help users understand their money in seconds. Features natural-language one-line transaction parsing ("₹595 fuel UPI Shell pump"), multi-wallet atomic accounting across banks, UPI, credit cards, and cash, interactive bill splitting (Paid/Pending), a dynamic WealthPulse Score (0–100), Safe-to-Spend & What-If simulators, 30-day upcoming fixed bills queue, annual statements with CSV/JSON/PDF export, Command Palette (Ctrl+K), adaptive Light/Dark/System branding, Service Worker offline queue (sw.js), Express + Zod + JWT + Mongoose 8 backend (9 models, 11 REST routes with embedded MongoDB persistence), and standalone static engine fallback.',
    shortDescription: 'Full-stack MERN + PWA personal finance OS with 1-line NLP quick entry, multi-wallet atomic accounting, WealthPulse 0–100 health score & offline support.',
    technologies: ['React 19', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS 4', 'Chart.js 4', 'PWA Offline'],
    features: [
      'One-line smart NLP transaction parser ("₹595 fuel UPI Shell pump"), wallet transfers & bill splitting',
      'Multi-wallet atomic accounting unifying bank accounts, UPI wallets, credit cards & cash',
      'Dynamic WealthPulse Score (0–100), Safe-to-Spend daily runway & What-If financial simulator',
      '30-day fixed bills due queue with 1-tap recording & annual subscription reality check',
      'Chart.js 4 cashflow analytics, Command Palette (Ctrl+K) & CSV/JSON/PDF statement export',
      'Express + Mongoose 8 API (9 models, 11 REST routes), Zod, JWT, Helmet & embedded MongoDB persistence',
      'Offline-first PWA Service Worker (sw.js), local tx sync queue & static GitHub Pages engine'
    ],
    github: 'https://github.com/MeetAj369/HP-Expense-Tracker',
    liveDemo: 'https://meetaj369.github.io/HP-Expense-Tracker/#/login',
    image: '/Meet-Portfolio/uploads/live-hp-expensetracker.webp',
    featured: true,
    category: 'Financial / Full Stack'
  },
  {
    id: 2,
    title: 'GenOS — Generational Intelligence & Chrono-Cultural OS',
    fileName: 'GenOS.jsx',
    codeSnippet: `// ChronoShift + CuspLab Unified MERN + AI Engine
const debate = await genOs.streamCouncil({
  eras: ['1989 CRT', 'Gen Z', '2065 Holo'],
  span: '1883-2069 (186 years)',
  model: 'Gemini / Smart Era Vector RAG'
});`,
    description: 'Architected a full-stack MERN + AI generational & cultural platform exploring 11 human generations across 186 years (1883–2069, from Lost Generation through speculative Generation Delta). Features an instant birth-year finder with shareable deep links, scannable timeline & generation cards (defining events, tech, music, slang, values), cited Pew vs. McCrindle boundaries, accessible Light/Dark era accents, offline Service Worker support, plus interactive Mindset Quiz, Generational Roundtable (SSE), Tone Shift Translator, Policy Message Check, and 2025–2069 Future Simulator.',
    shortDescription: 'Full-stack MERN + AI guide to 11 generations (1883–2069) featuring instant birth-year finder, events/tech/music/slang cards, cited Pew/McCrindle boundaries & offline PWA.',
    technologies: ['React 19', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS 4', 'SSE Streaming', 'PWA Offline'],
    features: [
      'Instant Birth-Year Finder (1883–2069) with shareable URLs & Pew/McCrindle cusp boundary notes',
      'Scannable horizontal timeline & 11 generation cards covering events, tech, music, slang & values',
      'Explicit speculative warnings for 2025–2069 projections plus cited Pew, McCrindle & Census sources',
      'WCAG AA high-contrast Light/Dark modes, 2-font clean typography & offline Service Worker caching',
      'Interactive Mindset Quiz with SVG Radar chart, Generational Roundtable (SSE) & Cross-Era Tone Shift',
      'Message & Policy Stress-Tester plus 2025–2069 Future Scenario Simulator',
      'Express + MongoDB REST APIs with Zod validation, Helmet, Rate Limiting & zero-login static fallback'
    ],
    github: 'https://github.com/MeetAj369/GenOS',
    liveDemo: 'https://meetaj369.github.io/GenOS/',
    image: '/Meet-Portfolio/uploads/live-genos.webp',
    featured: true,
    category: 'AI / Full Stack'
  },
  {
    id: 3,
    title: 'CareerSync — AI Career Guidance Platform',
    fileName: 'CareerSync.tsx',
    codeSnippet: `const careerSync = new AIPlatform({
  paths: 49, fields: 11,
  engine: "Next.js 16 + FastAPI"
});
await careerSync.matchMentor(assessment);`,
    description: 'Developed an AI-powered career navigation platform during TechSprint 2.0 Hackathon, providing guided assessments and career matching across 49+ career paths and 11 fields. Engineered responsive frontend in Next.js 16 & React 19 with TypeScript, Tailwind CSS 4, dark/light themes, and per-tab JWT session management. Built high-performance backend using Python (FastAPI, SQLAlchemy) with PostgreSQL (18 tables), automated resume export (Word/PDF), and multi-tier AI mentor fallback.',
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
    github: 'https://github.com/MeetAj369',
    liveDemo: null,
    image: '/Meet-Portfolio/uploads/banner-careersync.svg',
    logo: '/Meet-Portfolio/uploads/careersync-emblem.webp',
    featured: true,
    category: 'AI / Full Stack'
  },
  {
    id: 4,
    title: 'HP TechPulse — Enterprise IT Asset Lifecycle & Gadget Health Intelligence',
    fileName: 'gadget_passport.php',
    codeSnippet: `function calculate_health_score($conn, $gadget_id) {
  $score = 100 - min(30, floor($age_months / 2));
  $score -= min(40, $repairs_count * 8); // -8 pts/repair
  if ($has_warranty) $score += 10;       // active warranty
  if ($has_amc)      $score += 8;        // active AMC
  return ['score' => max(0, min(100, $score)), 'verdict' => 'Excellent'];
}`,
    description: 'Engineered an enterprise-grade IT Asset Management (ITAM) and Hardware Lifecycle platform centralizing devices, users, support tickets, maintenance schedules, stock, and vendors in a unified system. Features verifiable Digital Gadget Passports with QR codes and FPDF printable certificates, dynamic Device Health Scoring (0–100 benchmark), automated Written Down Value (WDV) asset depreciation, and a 5-stage IT support ticket workflow (Open → Assigned → In-Progress → Testing → Resolved). Built Green Pulse sustainability analytics for device carbon footprint and e-waste reduction, backed by a 14-table normalized MySQL schema and secure multi-role RBAC.',
    shortDescription: 'Enterprise IT asset lifecycle platform featuring Digital Gadget Passports with QR/PDF certificates, 0-100 Device Health Scoring, WDV depreciation & Green Pulse carbon analytics.',
    technologies: ['PHP (OOP/BCrypt)', 'MySQL (14 Tables)', 'FPDF Engine', 'JavaScript', 'HTML5', 'CSS3 Glassmorphism'],
    features: [
      'Verifiable Digital Gadget Passport™ with QR codes and FPDF printable PDF certificates',
      'Dynamic Device Health Intelligence (0-100 score) based on age, repairs, and AMC/warranty coverage',
      'Automated Written Down Value (WDV) asset depreciation engine & Total Cost of Ownership (TCO)',
      '5-Stage IT Support Ticket Lifecycle (Open → Assigned → In-Progress → Testing → Resolved)',
      'Real-time spares & inventory catalog with low-stock alerts and vendor management',
      'Green Pulse sustainability analytics calculating device carbon footprint and e-waste reduction',
      '14-table normalized MySQL schema (techpulse369) with comprehensive audit trail logging',
      'Multi-role RBAC with dedicated Administrator, Support Technician, and Employee portals'
    ],
    github: 'https://github.com/MeetAj369/HP-TechPulse',
    liveDemo: null,
    image: '/Meet-Portfolio/uploads/live-hp-techpulse.webp',
    logo: '/Meet-Portfolio/uploads/hp-techpulse-logo.webp',
    featured: true,
    category: 'Enterprise / Full Stack'
  },
  {
    id: 5,
    title: 'HP Mobile Store — Full-Stack E-Commerce & Retail POS Platform',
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
    image: '/Meet-Portfolio/uploads/live-hp-mobilestore.webp',
    featured: true,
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
    technologies: ['FastAPI', 'Python 3.12', 'SSE Streaming', 'JavaScript', 'Speech API', 'Liquid Glass'],
    features: [
      'High-throughput Server-Sent Events (SSE) real-time token streaming engine',
      'Multi-model engine routing supporting Claude 3.5 Sonnet, Gemini 1.5 Pro, GPT-4o & Meet AI',
      'Built-in Web Speech API voice input recognition and text-to-speech audio reader playback',
      'Instant Markdown parser rendering syntax-highlighted code blocks with one-click copy',
      'Persistent multi-chat session management in localStorage with Markdown export capabilities',
      'Dual architecture: Standalone GitHub Pages web client with Python FastAPI & PHP EventStream backends'
    ],
    github: 'https://github.com/MeetAj369/AI-Chat-Assistant',
    liveDemo: null,
    image: '/Meet-Portfolio/uploads/banner-aiassistant.svg',
    featured: true,
    category: 'AI / Full Stack'
  },
  {
    id: 7,
    title: 'Interactive Liquid Glass Portfolio',
    fileName: 'PortfolioShowcase.jsx',
    codeSnippet: `// Multi-View Animated Portfolio Architecture
import { PageTransition, ShowcaseDeck } from './components';
const theme = useTheme();
export default function Portfolio() { return <AnimatedPortfolio />; }`,
    description: 'A personal portfolio engineered with React 19 featuring dark/light adaptive theming, zero-lag multi-page slide transitions, custom interactive CLI terminal, interactive AI assistant, and responsive UI across desktop and mobile.',
    shortDescription: 'Fast multi-page interactive portfolio with slide transitions, AI assistant, CLI & responsive mobile UI.',
    technologies: ['React 19', 'Vite', 'CSS Modules', 'JavaScript', 'Liquid Glass'],
    features: [
      'Hardware-accelerated multi-page horizontal slide transitions',
      'Interactive right slide-in mobile navigation drawer with portal isolation',
      'Interactive developer terminal simulating Unix shell commands',
      'Built-in conversational AI assistant (Ask Meet’s AI) with voice I/O'
    ],
    github: 'https://github.com/MeetAj369/Meet-Portfolio',
    liveDemo: 'https://meetaj369.github.io/Meet-Portfolio/',
    image: '/Meet-Portfolio/uploads/live-meet-portfolio.webp',
    logo: '/Meet-Portfolio/uploads/logo.webp',
    featured: false,
    category: 'Frontend / UI'
  }
];
