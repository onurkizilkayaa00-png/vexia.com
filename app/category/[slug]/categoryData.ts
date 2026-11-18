// Kategori içerikleri + menü kategorileri.
// Yeni bir ortak kategori eklemek için aşağıdaki "categoryContent" içine bir kayıt eklenir.

export type Story = {
  articleId: string; // /article/[id] adresinde kullanılır
  date: string;      // "2026-11-19T14:30"
  title: string;
  tag: string;
  img: string;
  alt?: string;
};

export type Video = {
  id: number;
  title: string;
  badge: string;
  img: string;
  bg: string;
  embedUrl: string;
  date: string;
};

export type CategoryContent = {
  slug: string;
  title: string;        // sayfa başlığı (SEO)
  description: string;  // meta description (SEO)
  footerName: string;
  videos: Video[];
  top: {
    leftA: Story; leftB: Story;
    hero: Story & { subtitle: string };
    rightA: Story; rightB: Story;
  };
  spotlight: Story;
  trending: Story[];
  person: { label: string; img: string; alt: string; name: string; role: string; bio: string };
  blocks: { key: string; reverse: boolean; big: Story[]; small: Story[] }[];
};

// Menü ve footer'daki kategori listesi
export const categories = [
  { label: "World", href: "/category/world" },
  { label: "Politics", href: "/category/politics" },
  { label: "Tech", href: "/category/tech" },
  { label: "Sports", href: "https://vexiasports.com" },
  { label: "Lifestyle", href: "/category/lifestyle" },
  { label: "Art-Culture", href: "/category/art-culture" },
  { label: "Biographies", href: "/category/biographies" },
  { label: "Economy", href: "/category/economy" },
  { label: "Tv-series", href: "/category/tv-series" },
  { label: "Tv-shows", href: "/category/tv-shows" },
  { label: "Poetry", href: "/category/poetry" },
  { label: "Gastronomy", href: "/category/gastronomy" },
  { label: "Travel", href: "/category/travel" },
  { label: "AI", href: "/category/ai" },
  { label: "Human-Stories", href: "/category/human-stories" },
  { label: "Movies", href: "/category/movies" },
  { label: "Poems", href: "/category/poems" },
  { label: "Poets", href: "/category/poets" },
  { label: "The Feed", href: "/category/the-feed" }
];


// Site genelindeki sayfa adresleri. Sayfayı oluşturunca adres burada hazır, sadece klasörü açman yeterli.
// Adresi değiştirmek istersen sadece buradan değiştir; header ve footer otomatik güncellenir.
export const siteLinks = {
  popular: "/category/popular",        // app/category/popular/page.tsx
  latest: "/category/latest",          // app/category/latest/page.tsx
  search: "/search",                   // app/search/page.tsx  (?q=aranan-kelime ile gelir)
  signIn: "/sign-in",                  // app/sign-in/page.tsx
  about: "/about",                     // app/about/page.tsx
  editorial: "/editorial-standards",   // app/editorial-standards/page.tsx
  contact: "/contact",                 // app/contact/page.tsx
  privacy: "/privacy-policy",          // app/privacy-policy/page.tsx
  terms: "/terms-of-service",          // app/terms-of-service/page.tsx
  cookies: "/cookie-preferences",      // app/cookie-preferences/page.tsx
  shorts: "/category/shorts-video"     // app/category/shorts-video/page.tsx
};

// "Follow us" menüsü ve footer'daki sosyal medya linkleri.
// DİKKAT: Aşağıdakiler geçici ana sayfa adresleri. Kendi hesap adreslerinle değiştir
// (örnek: "https://x.com/thevexia").
export const socialLinks = [
  { label: "X (Twitter)", href: "https://x.com" },
  { label: "Instagram", href: "https://www.instagram.com" },
  { label: "YouTube", href: "https://www.youtube.com" },
  { label: "Facebook", href: "https://www.facebook.com" },
  { label: "TikTok", href: "https://www.tiktok.com" }
];

export const categoryContent: Record<string, CategoryContent> = {
  "tech": {
    "slug": "tech",
    "title": "Tech",
    "description": "Latest technology news on AI, semiconductors, quantum computing, cybersecurity and consumer hardware from The Vexia.",
    "footerName": "Tech Group",
    "videos": [
      {
        "id": 1,
        "title": "Next-Gen Quantum Processors Achieve Record Quantum Coherence Times",
        "badge": "QUANTUM",
        "img": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T06:55"
      },
      {
        "id": 2,
        "title": "Autonomous AI Agents Reshape Enterprise Software Workflows Globally",
        "badge": "AI AGENTS",
        "img": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T05:32"
      },
      {
        "id": 3,
        "title": "Next-Gen Semiconductor Fabrication Plants Shift to 1nm Node Tech",
        "badge": "CHIPS",
        "img": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T04:09"
      },
      {
        "id": 4,
        "title": "Spatial Computing Headsets Reach Consumer Mass Market Adoption",
        "badge": "HARDWARE",
        "img": "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T02:46"
      },
      {
        "id": 5,
        "title": "Satellite Internet Constellations Expand High-Speed Global Coverage",
        "badge": "TELECOM",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T01:23"
      },
      {
        "id": 6,
        "title": "Cybersecurity Infrastructure Upgrades Address Neural Net Exploits",
        "badge": "SECURITY",
        "img": "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T00:00"
      }
    ],
    "top": {
      "leftA": {
        "articleId": "tech-quantum-processors-break-coherence-records-paving-way-for-commercial-scale",
        "date": "2026-11-19T13:50",
        "img": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
        "alt": "Quantum Hardware",
        "title": "Quantum Processors Break Coherence Records, Paving Way for Commercial Scale",
        "tag": "QUANTUM TECH"
      },
      "leftB": {
        "articleId": "tech-next-gen-fab-plants-begin-pilot-production-on-sub-nanometer-transistor-arrays",
        "date": "2026-11-19T12:27",
        "img": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80",
        "alt": "Semiconductor Fab",
        "title": "Next-Gen Fab Plants Begin Pilot Production on Sub-Nanometer Transistor Arrays",
        "tag": "SEMICONDUCTORS"
      },
      "hero": {
        "articleId": "tech-the-frontiers-of-ai-reasoning-how-autonomous-multi-agent-architectures-redefine",
        "date": "2026-11-19T11:04",
        "img": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
        "alt": "Artificial General Intelligence Infrastructure",
        "title": "The Frontiers of AI Reasoning: How Autonomous Multi-Agent Architectures Redefine Computing",
        "subtitle": "Deep dive into how neural synthesis, real-time reasoning models, and massive compute clusters are transforming software engineering.",
        "tag": "TECH SPECIAL REPORT"
      },
      "rightA": {
        "articleId": "tech-autonomous-zero-trust-networks-defense-against-automated-cyber-threats",
        "date": "2026-11-19T09:41",
        "img": "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80",
        "alt": "Cybersecurity Code",
        "title": "Autonomous Zero-Trust Networks Defense Against Automated Cyber Threats",
        "tag": "CYBERSECURITY"
      },
      "rightB": {
        "articleId": "tech-spatial-computing-displays-achieve-unprecedented-micro-oled-pixel-density",
        "date": "2026-11-19T08:18",
        "img": "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=600&q=80",
        "alt": "VR VR Hardware",
        "title": "Spatial Computing Displays Achieve Unprecedented Micro-OLED Pixel Density",
        "tag": "HARDWARE"
      }
    },
    "spotlight": {
      "articleId": "tech-generative-reasoning-models-how-next-gen-neural-architectures-are-outperforming",
      "date": "2026-11-18T22:37",
      "tag": "ARTIFICIAL INTELLIGENCE",
      "title": "Generative Reasoning Models: How Next-Gen Neural Architectures Are Outperforming Human Benchmarks",
      "img": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80"
    },
    "trending": [
      {
        "articleId": "tech-quantum-supremacy-milestones-reached-in-european-research-labs",
        "date": "2026-11-18T21:14",
        "title": "Quantum Supremacy Milestones Reached in European Research Labs",
        "tag": "QUANTUM",
        "img": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "tech-open-source-ai-foundation-models-gain-enterprise-traction",
        "date": "2026-11-18T19:51",
        "title": "Open-Source AI Foundation Models Gain Enterprise Traction",
        "tag": "OPEN SOURCE",
        "img": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "tech-solid-state-battery-breakthrough-promises-longer-tech-device-lifespans",
        "date": "2026-11-18T18:28",
        "title": "Solid-State Battery Breakthrough Promises Longer Tech Device Lifespans",
        "tag": "HARDWARE",
        "img": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "person": {
      "label": "VISIONARY OF THE WEEK",
      "img": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
      "alt": "AI Researcher",
      "name": "Dr. Aris Thorne",
      "role": "Chief AI Architect",
      "bio": "Pioneering autonomous multi-agent reasoning models and next-generation quantum computing integration..."
    },
    "blocks": [
      {
        "key": "ai",
        "reverse": false,
        "big": [
          {
            "articleId": "tech-multimodal-foundation-models-open-new-frontiers-in-scientific-discovery",
            "date": "2026-11-18T17:05",
            "tag": "NEURAL NETS",
            "title": "Multimodal Foundation Models Open New Frontiers in Scientific Discovery",
            "img": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "tech-humanoid-robotics-integrate-neural-real-time-decision-engines",
            "date": "2026-11-18T15:42",
            "tag": "ROBOTICS",
            "title": "Humanoid Robotics Integrate Neural Real-Time Decision Engines",
            "img": "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "tech-autonomous-coding-assistants-reshape-software-development-cycles",
            "date": "2026-11-18T14:19",
            "tag": "AGENTS",
            "title": "Autonomous Coding Assistants Reshape Software Development Cycles",
            "img": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tech-global-ai-governance-frameworks-standardize-transparency-benchmarks",
            "date": "2026-11-18T12:56",
            "tag": "ETHICS",
            "title": "Global AI Governance Frameworks Standardize Transparency Benchmarks",
            "img": "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tech-energy-efficient-ai-chips-reduce-data-center-power-draw",
            "date": "2026-11-18T11:33",
            "tag": "COMPUTE",
            "title": "Energy-Efficient AI Chips Reduce Data Center Power Draw",
            "img": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tech-generative-audio-models-achieve-photorealistic-fidelity",
            "date": "2026-11-18T10:10",
            "tag": "SYNTHESIS",
            "title": "Generative Audio Models Achieve Photorealistic Fidelity",
            "img": "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tech-hyperscalers-expand-liquid-cooled-infrastructure-to-support-ai-loads",
            "date": "2026-11-18T08:47",
            "tag": "CLOUD",
            "title": "Hyperscalers Expand Liquid-Cooled Infrastructure to Support AI Loads",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tech-community-driven-llms-outperform-proprietary-models-on-key-tests",
            "date": "2026-11-18T07:24",
            "tag": "OPEN SOURCE",
            "title": "Community-Driven LLMs Outperform Proprietary Models on Key Tests",
            "img": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tech-ai-protein-folding-predictors-accelerate-biotech-drug-discovery",
            "date": "2026-11-18T06:01",
            "tag": "HEALTHCARE",
            "title": "AI Protein Folding Predictors Accelerate Biotech Drug Discovery",
            "img": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tech-computer-vision-systems-achieve-zero-shot-industrial-quality-control",
            "date": "2026-11-18T04:38",
            "tag": "VISION",
            "title": "Computer Vision Systems Achieve Zero-Shot Industrial Quality Control",
            "img": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80"
          }
        ]
      },
      {
        "key": "hardware",
        "reverse": true,
        "big": [
          {
            "articleId": "tech-next-gen-extreme-ultraviolet-lithography-enables-1nm-chips",
            "date": "2026-11-18T03:15",
            "tag": "SEMICONDUCTORS",
            "title": "Next-Gen Extreme Ultraviolet Lithography Enables 1nm Chips",
            "img": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "tech-fault-tolerant-quantum-systems-advance-cryptographic-defenses",
            "date": "2026-11-18T01:52",
            "tag": "QUANTUM",
            "title": "Fault-Tolerant Quantum Systems Advance Cryptographic Defenses",
            "img": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "tech-lightweight-ar-glasses-replace-mobile-displays-for-enterprise-users",
            "date": "2026-11-18T00:29",
            "tag": "SPATIAL",
            "title": "Lightweight AR Glasses Replace Mobile Displays for Enterprise Users",
            "img": "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tech-solid-state-battery-tech-enters-mass-vehicle-and-tech-production",
            "date": "2026-11-17T23:06",
            "tag": "BATTERIES",
            "title": "Solid-State Battery Tech Enters Mass Vehicle & Tech Production",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tech-dna-data-storage-prototype-demonstrates-petabyte-level-density",
            "date": "2026-11-17T21:43",
            "tag": "STORAGE",
            "title": "DNA Data Storage Prototype Demonstrates Petabyte-Level Density",
            "img": "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tech-hardware-level-encryption-enclaves-adopted-by-consumer-devices",
            "date": "2026-11-17T20:20",
            "tag": "SECURITY",
            "title": "Hardware-Level Encryption Enclaves Adopted by Consumer Devices",
            "img": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tech-6g-testbeds-reach-1-terabit-per-second-wireless-transmission",
            "date": "2026-11-17T18:57",
            "tag": "TELECOM",
            "title": "6G Testbeds Reach 1 Terabit Per Second Wireless Transmission",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tech-non-invasive-biometric-sensors-monitor-health-via-smart-fabrics",
            "date": "2026-11-17T17:34",
            "tag": "WEARABLES",
            "title": "Non-Invasive Biometric Sensors Monitor Health via Smart Fabrics",
            "img": "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tech-optical-interconnects-replace-copper-in-ai-compute-clusters",
            "date": "2026-11-17T16:11",
            "tag": "PHOTONICS",
            "title": "Optical Interconnects Replace Copper in AI Compute Clusters",
            "img": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tech-solar-cell-efficiencies-surpass-35-using-perovskite-tandem-tech",
            "date": "2026-11-17T14:48",
            "tag": "GREEN TECH",
            "title": "Solar Cell Efficiencies Surpass 35% Using Perovskite Tandem Tech",
            "img": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80"
          }
        ]
      }
    ]
  },
  "world": {
    "slug": "world",
    "title": "World",
    "description": "Breaking world news, geopolitics, diplomacy and global affairs analysis from The Vexia.",
    "footerName": "World News Group",
    "videos": [
      {
        "id": 1,
        "title": "Global Climate Summit Reaches Historic Agreement on Emission Targets",
        "badge": "CLIMATE",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T06:55"
      },
      {
        "id": 2,
        "title": "International Trade Negotiations Shift Dynamics in Trans-Atlantic Markets",
        "badge": "TRADE",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T05:32"
      },
      {
        "id": 3,
        "title": "Diplomatic Breakthrough Achieved in Regional Peace Talks",
        "badge": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T04:09"
      },
      {
        "id": 4,
        "title": "Global Supply Chain Resilience Tested by New Maritime Logistics Rules",
        "badge": "LOGISTICS",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T02:46"
      },
      {
        "id": 5,
        "title": "Cross-Border Energy Grids Expand Across European and Asian Corridors",
        "badge": "ENERGY",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T01:23"
      },
      {
        "id": 6,
        "title": "Metropolitan Megacities Invest Heavily in Sustainable Urban Infrastructure",
        "badge": "URBAN",
        "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T00:00"
      }
    ],
    "top": {
      "leftA": {
        "articleId": "world-global-alliances-shift-as-diplomatic-summits-address-security-concerns",
        "date": "2026-11-19T13:50",
        "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Geopolitics",
        "title": "Global Alliances Shift as Diplomatic Summits Address Security Concerns",
        "tag": "GEOPOLITICS"
      },
      "leftB": {
        "articleId": "world-international-negotiators-reach-consensus-on-regional-trade-pacts",
        "date": "2026-11-19T12:27",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "alt": "Diplomacy",
        "title": "International Negotiators Reach Consensus on Regional Trade Pacts",
        "tag": "DIPLOMACY"
      },
      "hero": {
        "articleId": "world-the-new-global-architecture-navigating-economic-shifts-and-cross-border-security",
        "date": "2026-11-19T11:04",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        "alt": "World Affairs",
        "title": "The New Global Architecture: Navigating Economic Shifts and Cross-Border Security",
        "subtitle": "An in-depth look at how international institutions and leaders are confronting complex geopolitical challenges in 2026.",
        "tag": "WORLD SPECIAL REPORT"
      },
      "rightA": {
        "articleId": "world-global-markets-respond-to-multilateral-financial-coordination",
        "date": "2026-11-19T09:41",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "alt": "Economy",
        "title": "Global Markets Respond to Multilateral Financial Coordination",
        "tag": "ECONOMY"
      },
      "rightB": {
        "articleId": "world-maritime-trade-routes-adapt-to-modern-logistics-protocols",
        "date": "2026-11-19T08:18",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "alt": "Supply Chain",
        "title": "Maritime Trade Routes Adapt to Modern Logistics Protocols",
        "tag": "LOGISTICS"
      }
    },
    "spotlight": {
      "articleId": "world-shifting-alliances-how-modern-geopolitical-strategy-is-reshaping-international-b",
      "date": "2026-11-18T22:37",
      "tag": "GEOPOLITICS",
      "title": "Shifting Alliances: How Modern Geopolitical Strategy Is Reshaping International Borders and Trade Routes",
      "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80"
    },
    "trending": [
      {
        "articleId": "world-international-maritime-corridors-face-increased-security-oversight",
        "date": "2026-11-18T21:14",
        "title": "International Maritime Corridors Face Increased Security Oversight",
        "tag": "MARITIME",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "world-global-foreign-ministers-meet-to-address-regional-stability",
        "date": "2026-11-18T19:51",
        "title": "Global Foreign Ministers Meet to Address Regional Stability",
        "tag": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "world-cross-border-infrastructure-investments-reach-record-highs",
        "date": "2026-11-18T18:28",
        "title": "Cross-Border Infrastructure Investments Reach Record Highs",
        "tag": "INFRASTRUCTURE",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "person": {
      "label": "ANALYST OF THE WEEK",
      "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      "alt": "Geopolitics Expert",
      "name": "Dr. Henrik Lindqvist",
      "role": "Global Affairs Analyst",
      "bio": "Specializing in transatlantic security frameworks, international trade pacts, and diplomatic strategy..."
    },
    "blocks": [
      {
        "key": "geopolitics",
        "reverse": false,
        "big": [
          {
            "articleId": "world-global-summits-focus-on-long-term-stability-and-regional-security",
            "date": "2026-11-18T17:05",
            "tag": "DIPLOMACY",
            "title": "Global Summits Focus on Long-Term Stability and Regional Security",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "world-cross-border-defense-frameworks-modernize-for-digital-era-threats",
            "date": "2026-11-18T15:42",
            "tag": "SECURITY",
            "title": "Cross-Border Defense Frameworks Modernize for Digital Era Threats",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "world-new-bilateral-pacts-signed-in-european-capital-talks",
            "date": "2026-11-18T14:19",
            "tag": "TREATIES",
            "title": "New Bilateral Pacts Signed in European Capital Talks",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "world-tariff-adjustments-impact-trans-atlantic-manufacturing-sectors",
            "date": "2026-11-18T12:56",
            "tag": "TRADE",
            "title": "Tariff Adjustments Impact Trans-Atlantic Manufacturing Sectors",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "world-cross-border-pipelines-secure-alternative-supplies-for-winter",
            "date": "2026-11-18T11:33",
            "tag": "ENERGY",
            "title": "Cross-Border Pipelines Secure Alternative Supplies for Winter",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "world-global-accord-sets-ambitious-benchmarks-for-carbon-reduction",
            "date": "2026-11-18T10:10",
            "tag": "CLIMATE",
            "title": "Global Accord Sets Ambitious Benchmarks for Carbon Reduction",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "world-strategic-partnerships-formed-to-counter-maritime-piracy",
            "date": "2026-11-18T08:47",
            "tag": "ALLIANCES",
            "title": "Strategic Partnerships Formed to Counter Maritime Piracy",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "world-inflation-trends-diverge-across-major-global-economies",
            "date": "2026-11-18T07:24",
            "tag": "ECONOMY",
            "title": "Inflation Trends Diverge Across Major Global Economies",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "world-g20-ministers-outline-priorities-for-financial-resilience",
            "date": "2026-11-18T06:01",
            "tag": "LEADERSHIP",
            "title": "G20 Ministers Outline Priorities for Financial Resilience",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "world-immigration-frameworks-revised-across-western-nations",
            "date": "2026-11-18T04:38",
            "tag": "POLICY",
            "title": "Immigration Frameworks Revised Across Western Nations",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          }
        ]
      },
      {
        "key": "economy",
        "reverse": true,
        "big": [
          {
            "articleId": "world-central-banks-balance-interest-rates-against-growth-projections",
            "date": "2026-11-18T03:15",
            "tag": "ECONOMY",
            "title": "Central Banks Balance Interest Rates Against Growth Projections",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "world-megaprojects-connect-transcontinental-freight-and-passenger-lines",
            "date": "2026-11-18T01:52",
            "tag": "INFRASTRUCTURE",
            "title": "Megaprojects Connect Transcontinental Freight and Passenger Lines",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "world-tech-stocks-stabilize-following-global-regulatory-reviews",
            "date": "2026-11-18T00:29",
            "tag": "MARKETS",
            "title": "Tech Stocks Stabilize Following Global Regulatory Reviews",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "world-port-authorities-upgrade-automation-to-ease-congestion",
            "date": "2026-11-17T23:06",
            "tag": "LOGISTICS",
            "title": "Port Authorities Upgrade Automation to Ease Congestion",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "world-foreign-exchange-reserves-shift-amid-diversification-push",
            "date": "2026-11-17T21:43",
            "tag": "CURRENCY",
            "title": "Foreign Exchange Reserves Shift Amid Diversification Push",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "world-renewable-energy-investments-outpace-fossil-fuels-globally",
            "date": "2026-11-17T20:20",
            "tag": "ENERGY",
            "title": "Renewable Energy Investments Outpace Fossil Fuels Globally",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "world-semiconductor-manufacturing-hubs-spread-across-three-continents",
            "date": "2026-11-17T18:57",
            "tag": "TECH",
            "title": "Semiconductor Manufacturing Hubs Spread Across Three Continents",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "world-economic-forum-highlights-need-for-resilient-supply-chains",
            "date": "2026-11-17T17:34",
            "tag": "SUMMIT",
            "title": "Economic Forum Highlights Need for Resilient Supply Chains",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "world-remote-cross-border-work-policies-standardize-globally",
            "date": "2026-11-17T16:11",
            "tag": "LABOR",
            "title": "Remote Cross-Border Work Policies Standardize Globally",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "world-economists-predict-moderate-growth-heading-into-next-year",
            "date": "2026-11-17T14:48",
            "tag": "FUTURE",
            "title": "Economists Predict Moderate Growth Heading Into Next Year",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          }
        ]
      }
    ]
  },
  "politics": {
    "slug": "politics",
    "title": "Politics",
    "description": "Political news, elections, policy and government analysis from The Vexia.",
    "footerName": "Politics Group",
    "videos": [
      {
        "id": 1,
        "title": "Global Climate Summit Reaches Historic Agreement on Emission Targets",
        "badge": "CLIMATE",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T06:55"
      },
      {
        "id": 2,
        "title": "International Trade Negotiations Shift Dynamics in Trans-Atlantic Markets",
        "badge": "TRADE",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T05:32"
      },
      {
        "id": 3,
        "title": "Diplomatic Breakthrough Achieved in Regional Peace Talks",
        "badge": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T04:09"
      },
      {
        "id": 4,
        "title": "Global Supply Chain Resilience Tested by New Maritime Logistics Rules",
        "badge": "LOGISTICS",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T02:46"
      },
      {
        "id": 5,
        "title": "Cross-Border Energy Grids Expand Across European and Asian Corridors",
        "badge": "ENERGY",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T01:23"
      },
      {
        "id": 6,
        "title": "Metropolitan Megacities Invest Heavily in Sustainable Urban Infrastructure",
        "badge": "URBAN",
        "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T00:00"
      }
    ],
    "top": {
      "leftA": {
        "articleId": "politics-global-alliances-shift-as-diplomatic-summits-address-security-concerns",
        "date": "2026-11-19T13:50",
        "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Geopolitics",
        "title": "Global Alliances Shift as Diplomatic Summits Address Security Concerns",
        "tag": "GEOPOLITICS"
      },
      "leftB": {
        "articleId": "politics-international-negotiators-reach-consensus-on-regional-trade-pacts",
        "date": "2026-11-19T12:27",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "alt": "Diplomacy",
        "title": "International Negotiators Reach Consensus on Regional Trade Pacts",
        "tag": "DIPLOMACY"
      },
      "hero": {
        "articleId": "politics-the-new-global-architecture-navigating-economic-shifts-and-cross-border-security",
        "date": "2026-11-19T11:04",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        "alt": "World Affairs",
        "title": "The New Global Architecture: Navigating Economic Shifts and Cross-Border Security",
        "subtitle": "An in-depth look at how international institutions and leaders are confronting complex geopolitical challenges in 2026.",
        "tag": "WORLD SPECIAL REPORT"
      },
      "rightA": {
        "articleId": "politics-global-markets-respond-to-multilateral-financial-coordination",
        "date": "2026-11-19T09:41",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "alt": "Economy",
        "title": "Global Markets Respond to Multilateral Financial Coordination",
        "tag": "ECONOMY"
      },
      "rightB": {
        "articleId": "politics-maritime-trade-routes-adapt-to-modern-logistics-protocols",
        "date": "2026-11-19T08:18",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "alt": "Supply Chain",
        "title": "Maritime Trade Routes Adapt to Modern Logistics Protocols",
        "tag": "LOGISTICS"
      }
    },
    "spotlight": {
      "articleId": "politics-shifting-alliances-how-modern-geopolitical-strategy-is-reshaping-international-b",
      "date": "2026-11-18T22:37",
      "tag": "GEOPOLITICS",
      "title": "Shifting Alliances: How Modern Geopolitical Strategy Is Reshaping International Borders and Trade Routes",
      "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80"
    },
    "trending": [
      {
        "articleId": "politics-international-maritime-corridors-face-increased-security-oversight",
        "date": "2026-11-18T21:14",
        "title": "International Maritime Corridors Face Increased Security Oversight",
        "tag": "MARITIME",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "politics-global-foreign-ministers-meet-to-address-regional-stability",
        "date": "2026-11-18T19:51",
        "title": "Global Foreign Ministers Meet to Address Regional Stability",
        "tag": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "politics-cross-border-infrastructure-investments-reach-record-highs",
        "date": "2026-11-18T18:28",
        "title": "Cross-Border Infrastructure Investments Reach Record Highs",
        "tag": "INFRASTRUCTURE",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "person": {
      "label": "ANALYST OF THE WEEK",
      "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      "alt": "Geopolitics Expert",
      "name": "Dr. Henrik Lindqvist",
      "role": "Global Affairs Analyst",
      "bio": "Specializing in transatlantic security frameworks, international trade pacts, and diplomatic strategy..."
    },
    "blocks": [
      {
        "key": "geopolitics",
        "reverse": false,
        "big": [
          {
            "articleId": "politics-global-summits-focus-on-long-term-stability-and-regional-security",
            "date": "2026-11-18T17:05",
            "tag": "DIPLOMACY",
            "title": "Global Summits Focus on Long-Term Stability and Regional Security",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "politics-cross-border-defense-frameworks-modernize-for-digital-era-threats",
            "date": "2026-11-18T15:42",
            "tag": "SECURITY",
            "title": "Cross-Border Defense Frameworks Modernize for Digital Era Threats",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "politics-new-bilateral-pacts-signed-in-european-capital-talks",
            "date": "2026-11-18T14:19",
            "tag": "TREATIES",
            "title": "New Bilateral Pacts Signed in European Capital Talks",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "politics-tariff-adjustments-impact-trans-atlantic-manufacturing-sectors",
            "date": "2026-11-18T12:56",
            "tag": "TRADE",
            "title": "Tariff Adjustments Impact Trans-Atlantic Manufacturing Sectors",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "politics-cross-border-pipelines-secure-alternative-supplies-for-winter",
            "date": "2026-11-18T11:33",
            "tag": "ENERGY",
            "title": "Cross-Border Pipelines Secure Alternative Supplies for Winter",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "politics-global-accord-sets-ambitious-benchmarks-for-carbon-reduction",
            "date": "2026-11-18T10:10",
            "tag": "CLIMATE",
            "title": "Global Accord Sets Ambitious Benchmarks for Carbon Reduction",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "politics-strategic-partnerships-formed-to-counter-maritime-piracy",
            "date": "2026-11-18T08:47",
            "tag": "ALLIANCES",
            "title": "Strategic Partnerships Formed to Counter Maritime Piracy",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "politics-inflation-trends-diverge-across-major-global-economies",
            "date": "2026-11-18T07:24",
            "tag": "ECONOMY",
            "title": "Inflation Trends Diverge Across Major Global Economies",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "politics-g20-ministers-outline-priorities-for-financial-resilience",
            "date": "2026-11-18T06:01",
            "tag": "LEADERSHIP",
            "title": "G20 Ministers Outline Priorities for Financial Resilience",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "politics-immigration-frameworks-revised-across-western-nations",
            "date": "2026-11-18T04:38",
            "tag": "POLICY",
            "title": "Immigration Frameworks Revised Across Western Nations",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          }
        ]
      },
      {
        "key": "economy",
        "reverse": true,
        "big": [
          {
            "articleId": "politics-central-banks-balance-interest-rates-against-growth-projections",
            "date": "2026-11-18T03:15",
            "tag": "ECONOMY",
            "title": "Central Banks Balance Interest Rates Against Growth Projections",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "politics-megaprojects-connect-transcontinental-freight-and-passenger-lines",
            "date": "2026-11-18T01:52",
            "tag": "INFRASTRUCTURE",
            "title": "Megaprojects Connect Transcontinental Freight and Passenger Lines",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "politics-tech-stocks-stabilize-following-global-regulatory-reviews",
            "date": "2026-11-18T00:29",
            "tag": "MARKETS",
            "title": "Tech Stocks Stabilize Following Global Regulatory Reviews",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "politics-port-authorities-upgrade-automation-to-ease-congestion",
            "date": "2026-11-17T23:06",
            "tag": "LOGISTICS",
            "title": "Port Authorities Upgrade Automation to Ease Congestion",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "politics-foreign-exchange-reserves-shift-amid-diversification-push",
            "date": "2026-11-17T21:43",
            "tag": "CURRENCY",
            "title": "Foreign Exchange Reserves Shift Amid Diversification Push",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "politics-renewable-energy-investments-outpace-fossil-fuels-globally",
            "date": "2026-11-17T20:20",
            "tag": "ENERGY",
            "title": "Renewable Energy Investments Outpace Fossil Fuels Globally",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "politics-semiconductor-manufacturing-hubs-spread-across-three-continents",
            "date": "2026-11-17T18:57",
            "tag": "TECH",
            "title": "Semiconductor Manufacturing Hubs Spread Across Three Continents",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "politics-economic-forum-highlights-need-for-resilient-supply-chains",
            "date": "2026-11-17T17:34",
            "tag": "SUMMIT",
            "title": "Economic Forum Highlights Need for Resilient Supply Chains",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "politics-remote-cross-border-work-policies-standardize-globally",
            "date": "2026-11-17T16:11",
            "tag": "LABOR",
            "title": "Remote Cross-Border Work Policies Standardize Globally",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "politics-economists-predict-moderate-growth-heading-into-next-year",
            "date": "2026-11-17T14:48",
            "tag": "FUTURE",
            "title": "Economists Predict Moderate Growth Heading Into Next Year",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          }
        ]
      }
    ]
  },
  "lifestyle": {
    "slug": "lifestyle",
    "title": "Lifestyle",
    "description": "Lifestyle trends, wellness, home and everyday living stories from The Vexia.",
    "footerName": "Lifestyle Group",
    "videos": [
      {
        "id": 1,
        "title": "Global Climate Summit Reaches Historic Agreement on Emission Targets",
        "badge": "CLIMATE",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T06:55"
      },
      {
        "id": 2,
        "title": "International Trade Negotiations Shift Dynamics in Trans-Atlantic Markets",
        "badge": "TRADE",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T05:32"
      },
      {
        "id": 3,
        "title": "Diplomatic Breakthrough Achieved in Regional Peace Talks",
        "badge": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T04:09"
      },
      {
        "id": 4,
        "title": "Global Supply Chain Resilience Tested by New Maritime Logistics Rules",
        "badge": "LOGISTICS",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T02:46"
      },
      {
        "id": 5,
        "title": "Cross-Border Energy Grids Expand Across European and Asian Corridors",
        "badge": "ENERGY",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T01:23"
      },
      {
        "id": 6,
        "title": "Metropolitan Megacities Invest Heavily in Sustainable Urban Infrastructure",
        "badge": "URBAN",
        "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T00:00"
      }
    ],
    "top": {
      "leftA": {
        "articleId": "lifestyle-global-alliances-shift-as-diplomatic-summits-address-security-concerns",
        "date": "2026-11-19T13:50",
        "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Geopolitics",
        "title": "Global Alliances Shift as Diplomatic Summits Address Security Concerns",
        "tag": "GEOPOLITICS"
      },
      "leftB": {
        "articleId": "lifestyle-international-negotiators-reach-consensus-on-regional-trade-pacts",
        "date": "2026-11-19T12:27",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "alt": "Diplomacy",
        "title": "International Negotiators Reach Consensus on Regional Trade Pacts",
        "tag": "DIPLOMACY"
      },
      "hero": {
        "articleId": "lifestyle-the-new-global-architecture-navigating-economic-shifts-and-cross-border-security",
        "date": "2026-11-19T11:04",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        "alt": "World Affairs",
        "title": "The New Global Architecture: Navigating Economic Shifts and Cross-Border Security",
        "subtitle": "An in-depth look at how international institutions and leaders are confronting complex geopolitical challenges in 2026.",
        "tag": "WORLD SPECIAL REPORT"
      },
      "rightA": {
        "articleId": "lifestyle-global-markets-respond-to-multilateral-financial-coordination",
        "date": "2026-11-19T09:41",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "alt": "Economy",
        "title": "Global Markets Respond to Multilateral Financial Coordination",
        "tag": "ECONOMY"
      },
      "rightB": {
        "articleId": "lifestyle-maritime-trade-routes-adapt-to-modern-logistics-protocols",
        "date": "2026-11-19T08:18",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "alt": "Supply Chain",
        "title": "Maritime Trade Routes Adapt to Modern Logistics Protocols",
        "tag": "LOGISTICS"
      }
    },
    "spotlight": {
      "articleId": "lifestyle-shifting-alliances-how-modern-geopolitical-strategy-is-reshaping-international-b",
      "date": "2026-11-18T22:37",
      "tag": "GEOPOLITICS",
      "title": "Shifting Alliances: How Modern Geopolitical Strategy Is Reshaping International Borders and Trade Routes",
      "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80"
    },
    "trending": [
      {
        "articleId": "lifestyle-international-maritime-corridors-face-increased-security-oversight",
        "date": "2026-11-18T21:14",
        "title": "International Maritime Corridors Face Increased Security Oversight",
        "tag": "MARITIME",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "lifestyle-global-foreign-ministers-meet-to-address-regional-stability",
        "date": "2026-11-18T19:51",
        "title": "Global Foreign Ministers Meet to Address Regional Stability",
        "tag": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "lifestyle-cross-border-infrastructure-investments-reach-record-highs",
        "date": "2026-11-18T18:28",
        "title": "Cross-Border Infrastructure Investments Reach Record Highs",
        "tag": "INFRASTRUCTURE",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "person": {
      "label": "ANALYST OF THE WEEK",
      "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      "alt": "Geopolitics Expert",
      "name": "Dr. Henrik Lindqvist",
      "role": "Global Affairs Analyst",
      "bio": "Specializing in transatlantic security frameworks, international trade pacts, and diplomatic strategy..."
    },
    "blocks": [
      {
        "key": "geopolitics",
        "reverse": false,
        "big": [
          {
            "articleId": "lifestyle-global-summits-focus-on-long-term-stability-and-regional-security",
            "date": "2026-11-18T17:05",
            "tag": "DIPLOMACY",
            "title": "Global Summits Focus on Long-Term Stability and Regional Security",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "lifestyle-cross-border-defense-frameworks-modernize-for-digital-era-threats",
            "date": "2026-11-18T15:42",
            "tag": "SECURITY",
            "title": "Cross-Border Defense Frameworks Modernize for Digital Era Threats",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "lifestyle-new-bilateral-pacts-signed-in-european-capital-talks",
            "date": "2026-11-18T14:19",
            "tag": "TREATIES",
            "title": "New Bilateral Pacts Signed in European Capital Talks",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "lifestyle-tariff-adjustments-impact-trans-atlantic-manufacturing-sectors",
            "date": "2026-11-18T12:56",
            "tag": "TRADE",
            "title": "Tariff Adjustments Impact Trans-Atlantic Manufacturing Sectors",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "lifestyle-cross-border-pipelines-secure-alternative-supplies-for-winter",
            "date": "2026-11-18T11:33",
            "tag": "ENERGY",
            "title": "Cross-Border Pipelines Secure Alternative Supplies for Winter",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "lifestyle-global-accord-sets-ambitious-benchmarks-for-carbon-reduction",
            "date": "2026-11-18T10:10",
            "tag": "CLIMATE",
            "title": "Global Accord Sets Ambitious Benchmarks for Carbon Reduction",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "lifestyle-strategic-partnerships-formed-to-counter-maritime-piracy",
            "date": "2026-11-18T08:47",
            "tag": "ALLIANCES",
            "title": "Strategic Partnerships Formed to Counter Maritime Piracy",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "lifestyle-inflation-trends-diverge-across-major-global-economies",
            "date": "2026-11-18T07:24",
            "tag": "ECONOMY",
            "title": "Inflation Trends Diverge Across Major Global Economies",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "lifestyle-g20-ministers-outline-priorities-for-financial-resilience",
            "date": "2026-11-18T06:01",
            "tag": "LEADERSHIP",
            "title": "G20 Ministers Outline Priorities for Financial Resilience",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "lifestyle-immigration-frameworks-revised-across-western-nations",
            "date": "2026-11-18T04:38",
            "tag": "POLICY",
            "title": "Immigration Frameworks Revised Across Western Nations",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          }
        ]
      },
      {
        "key": "economy",
        "reverse": true,
        "big": [
          {
            "articleId": "lifestyle-central-banks-balance-interest-rates-against-growth-projections",
            "date": "2026-11-18T03:15",
            "tag": "ECONOMY",
            "title": "Central Banks Balance Interest Rates Against Growth Projections",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "lifestyle-megaprojects-connect-transcontinental-freight-and-passenger-lines",
            "date": "2026-11-18T01:52",
            "tag": "INFRASTRUCTURE",
            "title": "Megaprojects Connect Transcontinental Freight and Passenger Lines",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "lifestyle-tech-stocks-stabilize-following-global-regulatory-reviews",
            "date": "2026-11-18T00:29",
            "tag": "MARKETS",
            "title": "Tech Stocks Stabilize Following Global Regulatory Reviews",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "lifestyle-port-authorities-upgrade-automation-to-ease-congestion",
            "date": "2026-11-17T23:06",
            "tag": "LOGISTICS",
            "title": "Port Authorities Upgrade Automation to Ease Congestion",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "lifestyle-foreign-exchange-reserves-shift-amid-diversification-push",
            "date": "2026-11-17T21:43",
            "tag": "CURRENCY",
            "title": "Foreign Exchange Reserves Shift Amid Diversification Push",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "lifestyle-renewable-energy-investments-outpace-fossil-fuels-globally",
            "date": "2026-11-17T20:20",
            "tag": "ENERGY",
            "title": "Renewable Energy Investments Outpace Fossil Fuels Globally",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "lifestyle-semiconductor-manufacturing-hubs-spread-across-three-continents",
            "date": "2026-11-17T18:57",
            "tag": "TECH",
            "title": "Semiconductor Manufacturing Hubs Spread Across Three Continents",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "lifestyle-economic-forum-highlights-need-for-resilient-supply-chains",
            "date": "2026-11-17T17:34",
            "tag": "SUMMIT",
            "title": "Economic Forum Highlights Need for Resilient Supply Chains",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "lifestyle-remote-cross-border-work-policies-standardize-globally",
            "date": "2026-11-17T16:11",
            "tag": "LABOR",
            "title": "Remote Cross-Border Work Policies Standardize Globally",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "lifestyle-economists-predict-moderate-growth-heading-into-next-year",
            "date": "2026-11-17T14:48",
            "tag": "FUTURE",
            "title": "Economists Predict Moderate Growth Heading Into Next Year",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          }
        ]
      }
    ]
  },
  "art-culture": {
    "slug": "art-culture",
    "title": "Art & Culture",
    "description": "Art, culture, exhibitions and creative life coverage from The Vexia.",
    "footerName": "Art & Culture Group",
    "videos": [
      {
        "id": 1,
        "title": "Global Climate Summit Reaches Historic Agreement on Emission Targets",
        "badge": "CLIMATE",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T06:55"
      },
      {
        "id": 2,
        "title": "International Trade Negotiations Shift Dynamics in Trans-Atlantic Markets",
        "badge": "TRADE",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T05:32"
      },
      {
        "id": 3,
        "title": "Diplomatic Breakthrough Achieved in Regional Peace Talks",
        "badge": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T04:09"
      },
      {
        "id": 4,
        "title": "Global Supply Chain Resilience Tested by New Maritime Logistics Rules",
        "badge": "LOGISTICS",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T02:46"
      },
      {
        "id": 5,
        "title": "Cross-Border Energy Grids Expand Across European and Asian Corridors",
        "badge": "ENERGY",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T01:23"
      },
      {
        "id": 6,
        "title": "Metropolitan Megacities Invest Heavily in Sustainable Urban Infrastructure",
        "badge": "URBAN",
        "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T00:00"
      }
    ],
    "top": {
      "leftA": {
        "articleId": "art-culture-global-alliances-shift-as-diplomatic-summits-address-security-concerns",
        "date": "2026-11-19T13:50",
        "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Geopolitics",
        "title": "Global Alliances Shift as Diplomatic Summits Address Security Concerns",
        "tag": "GEOPOLITICS"
      },
      "leftB": {
        "articleId": "art-culture-international-negotiators-reach-consensus-on-regional-trade-pacts",
        "date": "2026-11-19T12:27",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "alt": "Diplomacy",
        "title": "International Negotiators Reach Consensus on Regional Trade Pacts",
        "tag": "DIPLOMACY"
      },
      "hero": {
        "articleId": "art-culture-the-new-global-architecture-navigating-economic-shifts-and-cross-border-security",
        "date": "2026-11-19T11:04",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        "alt": "World Affairs",
        "title": "The New Global Architecture: Navigating Economic Shifts and Cross-Border Security",
        "subtitle": "An in-depth look at how international institutions and leaders are confronting complex geopolitical challenges in 2026.",
        "tag": "WORLD SPECIAL REPORT"
      },
      "rightA": {
        "articleId": "art-culture-global-markets-respond-to-multilateral-financial-coordination",
        "date": "2026-11-19T09:41",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "alt": "Economy",
        "title": "Global Markets Respond to Multilateral Financial Coordination",
        "tag": "ECONOMY"
      },
      "rightB": {
        "articleId": "art-culture-maritime-trade-routes-adapt-to-modern-logistics-protocols",
        "date": "2026-11-19T08:18",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "alt": "Supply Chain",
        "title": "Maritime Trade Routes Adapt to Modern Logistics Protocols",
        "tag": "LOGISTICS"
      }
    },
    "spotlight": {
      "articleId": "art-culture-shifting-alliances-how-modern-geopolitical-strategy-is-reshaping-international-b",
      "date": "2026-11-18T22:37",
      "tag": "GEOPOLITICS",
      "title": "Shifting Alliances: How Modern Geopolitical Strategy Is Reshaping International Borders and Trade Routes",
      "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80"
    },
    "trending": [
      {
        "articleId": "art-culture-international-maritime-corridors-face-increased-security-oversight",
        "date": "2026-11-18T21:14",
        "title": "International Maritime Corridors Face Increased Security Oversight",
        "tag": "MARITIME",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "art-culture-global-foreign-ministers-meet-to-address-regional-stability",
        "date": "2026-11-18T19:51",
        "title": "Global Foreign Ministers Meet to Address Regional Stability",
        "tag": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "art-culture-cross-border-infrastructure-investments-reach-record-highs",
        "date": "2026-11-18T18:28",
        "title": "Cross-Border Infrastructure Investments Reach Record Highs",
        "tag": "INFRASTRUCTURE",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "person": {
      "label": "ANALYST OF THE WEEK",
      "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      "alt": "Geopolitics Expert",
      "name": "Dr. Henrik Lindqvist",
      "role": "Global Affairs Analyst",
      "bio": "Specializing in transatlantic security frameworks, international trade pacts, and diplomatic strategy..."
    },
    "blocks": [
      {
        "key": "geopolitics",
        "reverse": false,
        "big": [
          {
            "articleId": "art-culture-global-summits-focus-on-long-term-stability-and-regional-security",
            "date": "2026-11-18T17:05",
            "tag": "DIPLOMACY",
            "title": "Global Summits Focus on Long-Term Stability and Regional Security",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "art-culture-cross-border-defense-frameworks-modernize-for-digital-era-threats",
            "date": "2026-11-18T15:42",
            "tag": "SECURITY",
            "title": "Cross-Border Defense Frameworks Modernize for Digital Era Threats",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "art-culture-new-bilateral-pacts-signed-in-european-capital-talks",
            "date": "2026-11-18T14:19",
            "tag": "TREATIES",
            "title": "New Bilateral Pacts Signed in European Capital Talks",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "art-culture-tariff-adjustments-impact-trans-atlantic-manufacturing-sectors",
            "date": "2026-11-18T12:56",
            "tag": "TRADE",
            "title": "Tariff Adjustments Impact Trans-Atlantic Manufacturing Sectors",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "art-culture-cross-border-pipelines-secure-alternative-supplies-for-winter",
            "date": "2026-11-18T11:33",
            "tag": "ENERGY",
            "title": "Cross-Border Pipelines Secure Alternative Supplies for Winter",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "art-culture-global-accord-sets-ambitious-benchmarks-for-carbon-reduction",
            "date": "2026-11-18T10:10",
            "tag": "CLIMATE",
            "title": "Global Accord Sets Ambitious Benchmarks for Carbon Reduction",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "art-culture-strategic-partnerships-formed-to-counter-maritime-piracy",
            "date": "2026-11-18T08:47",
            "tag": "ALLIANCES",
            "title": "Strategic Partnerships Formed to Counter Maritime Piracy",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "art-culture-inflation-trends-diverge-across-major-global-economies",
            "date": "2026-11-18T07:24",
            "tag": "ECONOMY",
            "title": "Inflation Trends Diverge Across Major Global Economies",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "art-culture-g20-ministers-outline-priorities-for-financial-resilience",
            "date": "2026-11-18T06:01",
            "tag": "LEADERSHIP",
            "title": "G20 Ministers Outline Priorities for Financial Resilience",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "art-culture-immigration-frameworks-revised-across-western-nations",
            "date": "2026-11-18T04:38",
            "tag": "POLICY",
            "title": "Immigration Frameworks Revised Across Western Nations",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          }
        ]
      },
      {
        "key": "economy",
        "reverse": true,
        "big": [
          {
            "articleId": "art-culture-central-banks-balance-interest-rates-against-growth-projections",
            "date": "2026-11-18T03:15",
            "tag": "ECONOMY",
            "title": "Central Banks Balance Interest Rates Against Growth Projections",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "art-culture-megaprojects-connect-transcontinental-freight-and-passenger-lines",
            "date": "2026-11-18T01:52",
            "tag": "INFRASTRUCTURE",
            "title": "Megaprojects Connect Transcontinental Freight and Passenger Lines",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "art-culture-tech-stocks-stabilize-following-global-regulatory-reviews",
            "date": "2026-11-18T00:29",
            "tag": "MARKETS",
            "title": "Tech Stocks Stabilize Following Global Regulatory Reviews",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "art-culture-port-authorities-upgrade-automation-to-ease-congestion",
            "date": "2026-11-17T23:06",
            "tag": "LOGISTICS",
            "title": "Port Authorities Upgrade Automation to Ease Congestion",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "art-culture-foreign-exchange-reserves-shift-amid-diversification-push",
            "date": "2026-11-17T21:43",
            "tag": "CURRENCY",
            "title": "Foreign Exchange Reserves Shift Amid Diversification Push",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "art-culture-renewable-energy-investments-outpace-fossil-fuels-globally",
            "date": "2026-11-17T20:20",
            "tag": "ENERGY",
            "title": "Renewable Energy Investments Outpace Fossil Fuels Globally",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "art-culture-semiconductor-manufacturing-hubs-spread-across-three-continents",
            "date": "2026-11-17T18:57",
            "tag": "TECH",
            "title": "Semiconductor Manufacturing Hubs Spread Across Three Continents",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "art-culture-economic-forum-highlights-need-for-resilient-supply-chains",
            "date": "2026-11-17T17:34",
            "tag": "SUMMIT",
            "title": "Economic Forum Highlights Need for Resilient Supply Chains",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "art-culture-remote-cross-border-work-policies-standardize-globally",
            "date": "2026-11-17T16:11",
            "tag": "LABOR",
            "title": "Remote Cross-Border Work Policies Standardize Globally",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "art-culture-economists-predict-moderate-growth-heading-into-next-year",
            "date": "2026-11-17T14:48",
            "tag": "FUTURE",
            "title": "Economists Predict Moderate Growth Heading Into Next Year",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          }
        ]
      }
    ]
  },
  "biographies": {
    "slug": "biographies",
    "title": "Biographies",
    "description": "In-depth biographies and profiles of notable people from The Vexia.",
    "footerName": "Biographies Group",
    "videos": [
      {
        "id": 1,
        "title": "Global Climate Summit Reaches Historic Agreement on Emission Targets",
        "badge": "CLIMATE",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T06:55"
      },
      {
        "id": 2,
        "title": "International Trade Negotiations Shift Dynamics in Trans-Atlantic Markets",
        "badge": "TRADE",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T05:32"
      },
      {
        "id": 3,
        "title": "Diplomatic Breakthrough Achieved in Regional Peace Talks",
        "badge": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T04:09"
      },
      {
        "id": 4,
        "title": "Global Supply Chain Resilience Tested by New Maritime Logistics Rules",
        "badge": "LOGISTICS",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T02:46"
      },
      {
        "id": 5,
        "title": "Cross-Border Energy Grids Expand Across European and Asian Corridors",
        "badge": "ENERGY",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T01:23"
      },
      {
        "id": 6,
        "title": "Metropolitan Megacities Invest Heavily in Sustainable Urban Infrastructure",
        "badge": "URBAN",
        "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T00:00"
      }
    ],
    "top": {
      "leftA": {
        "articleId": "biographies-global-alliances-shift-as-diplomatic-summits-address-security-concerns",
        "date": "2026-11-19T13:50",
        "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Geopolitics",
        "title": "Global Alliances Shift as Diplomatic Summits Address Security Concerns",
        "tag": "GEOPOLITICS"
      },
      "leftB": {
        "articleId": "biographies-international-negotiators-reach-consensus-on-regional-trade-pacts",
        "date": "2026-11-19T12:27",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "alt": "Diplomacy",
        "title": "International Negotiators Reach Consensus on Regional Trade Pacts",
        "tag": "DIPLOMACY"
      },
      "hero": {
        "articleId": "biographies-the-new-global-architecture-navigating-economic-shifts-and-cross-border-security",
        "date": "2026-11-19T11:04",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        "alt": "World Affairs",
        "title": "The New Global Architecture: Navigating Economic Shifts and Cross-Border Security",
        "subtitle": "An in-depth look at how international institutions and leaders are confronting complex geopolitical challenges in 2026.",
        "tag": "WORLD SPECIAL REPORT"
      },
      "rightA": {
        "articleId": "biographies-global-markets-respond-to-multilateral-financial-coordination",
        "date": "2026-11-19T09:41",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "alt": "Economy",
        "title": "Global Markets Respond to Multilateral Financial Coordination",
        "tag": "ECONOMY"
      },
      "rightB": {
        "articleId": "biographies-maritime-trade-routes-adapt-to-modern-logistics-protocols",
        "date": "2026-11-19T08:18",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "alt": "Supply Chain",
        "title": "Maritime Trade Routes Adapt to Modern Logistics Protocols",
        "tag": "LOGISTICS"
      }
    },
    "spotlight": {
      "articleId": "biographies-shifting-alliances-how-modern-geopolitical-strategy-is-reshaping-international-b",
      "date": "2026-11-18T22:37",
      "tag": "GEOPOLITICS",
      "title": "Shifting Alliances: How Modern Geopolitical Strategy Is Reshaping International Borders and Trade Routes",
      "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80"
    },
    "trending": [
      {
        "articleId": "biographies-international-maritime-corridors-face-increased-security-oversight",
        "date": "2026-11-18T21:14",
        "title": "International Maritime Corridors Face Increased Security Oversight",
        "tag": "MARITIME",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "biographies-global-foreign-ministers-meet-to-address-regional-stability",
        "date": "2026-11-18T19:51",
        "title": "Global Foreign Ministers Meet to Address Regional Stability",
        "tag": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "biographies-cross-border-infrastructure-investments-reach-record-highs",
        "date": "2026-11-18T18:28",
        "title": "Cross-Border Infrastructure Investments Reach Record Highs",
        "tag": "INFRASTRUCTURE",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "person": {
      "label": "ANALYST OF THE WEEK",
      "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      "alt": "Geopolitics Expert",
      "name": "Dr. Henrik Lindqvist",
      "role": "Global Affairs Analyst",
      "bio": "Specializing in transatlantic security frameworks, international trade pacts, and diplomatic strategy..."
    },
    "blocks": [
      {
        "key": "geopolitics",
        "reverse": false,
        "big": [
          {
            "articleId": "biographies-global-summits-focus-on-long-term-stability-and-regional-security",
            "date": "2026-11-18T17:05",
            "tag": "DIPLOMACY",
            "title": "Global Summits Focus on Long-Term Stability and Regional Security",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "biographies-cross-border-defense-frameworks-modernize-for-digital-era-threats",
            "date": "2026-11-18T15:42",
            "tag": "SECURITY",
            "title": "Cross-Border Defense Frameworks Modernize for Digital Era Threats",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "biographies-new-bilateral-pacts-signed-in-european-capital-talks",
            "date": "2026-11-18T14:19",
            "tag": "TREATIES",
            "title": "New Bilateral Pacts Signed in European Capital Talks",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "biographies-tariff-adjustments-impact-trans-atlantic-manufacturing-sectors",
            "date": "2026-11-18T12:56",
            "tag": "TRADE",
            "title": "Tariff Adjustments Impact Trans-Atlantic Manufacturing Sectors",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "biographies-cross-border-pipelines-secure-alternative-supplies-for-winter",
            "date": "2026-11-18T11:33",
            "tag": "ENERGY",
            "title": "Cross-Border Pipelines Secure Alternative Supplies for Winter",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "biographies-global-accord-sets-ambitious-benchmarks-for-carbon-reduction",
            "date": "2026-11-18T10:10",
            "tag": "CLIMATE",
            "title": "Global Accord Sets Ambitious Benchmarks for Carbon Reduction",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "biographies-strategic-partnerships-formed-to-counter-maritime-piracy",
            "date": "2026-11-18T08:47",
            "tag": "ALLIANCES",
            "title": "Strategic Partnerships Formed to Counter Maritime Piracy",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "biographies-inflation-trends-diverge-across-major-global-economies",
            "date": "2026-11-18T07:24",
            "tag": "ECONOMY",
            "title": "Inflation Trends Diverge Across Major Global Economies",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "biographies-g20-ministers-outline-priorities-for-financial-resilience",
            "date": "2026-11-18T06:01",
            "tag": "LEADERSHIP",
            "title": "G20 Ministers Outline Priorities for Financial Resilience",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "biographies-immigration-frameworks-revised-across-western-nations",
            "date": "2026-11-18T04:38",
            "tag": "POLICY",
            "title": "Immigration Frameworks Revised Across Western Nations",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          }
        ]
      },
      {
        "key": "economy",
        "reverse": true,
        "big": [
          {
            "articleId": "biographies-central-banks-balance-interest-rates-against-growth-projections",
            "date": "2026-11-18T03:15",
            "tag": "ECONOMY",
            "title": "Central Banks Balance Interest Rates Against Growth Projections",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "biographies-megaprojects-connect-transcontinental-freight-and-passenger-lines",
            "date": "2026-11-18T01:52",
            "tag": "INFRASTRUCTURE",
            "title": "Megaprojects Connect Transcontinental Freight and Passenger Lines",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "biographies-tech-stocks-stabilize-following-global-regulatory-reviews",
            "date": "2026-11-18T00:29",
            "tag": "MARKETS",
            "title": "Tech Stocks Stabilize Following Global Regulatory Reviews",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "biographies-port-authorities-upgrade-automation-to-ease-congestion",
            "date": "2026-11-17T23:06",
            "tag": "LOGISTICS",
            "title": "Port Authorities Upgrade Automation to Ease Congestion",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "biographies-foreign-exchange-reserves-shift-amid-diversification-push",
            "date": "2026-11-17T21:43",
            "tag": "CURRENCY",
            "title": "Foreign Exchange Reserves Shift Amid Diversification Push",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "biographies-renewable-energy-investments-outpace-fossil-fuels-globally",
            "date": "2026-11-17T20:20",
            "tag": "ENERGY",
            "title": "Renewable Energy Investments Outpace Fossil Fuels Globally",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "biographies-semiconductor-manufacturing-hubs-spread-across-three-continents",
            "date": "2026-11-17T18:57",
            "tag": "TECH",
            "title": "Semiconductor Manufacturing Hubs Spread Across Three Continents",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "biographies-economic-forum-highlights-need-for-resilient-supply-chains",
            "date": "2026-11-17T17:34",
            "tag": "SUMMIT",
            "title": "Economic Forum Highlights Need for Resilient Supply Chains",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "biographies-remote-cross-border-work-policies-standardize-globally",
            "date": "2026-11-17T16:11",
            "tag": "LABOR",
            "title": "Remote Cross-Border Work Policies Standardize Globally",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "biographies-economists-predict-moderate-growth-heading-into-next-year",
            "date": "2026-11-17T14:48",
            "tag": "FUTURE",
            "title": "Economists Predict Moderate Growth Heading Into Next Year",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          }
        ]
      }
    ]
  },
  "tv-series": {
    "slug": "tv-series",
    "title": "TV Series",
    "description": "TV series news, reviews and streaming guides from The Vexia.",
    "footerName": "TV Series Group",
    "videos": [
      {
        "id": 1,
        "title": "Global Climate Summit Reaches Historic Agreement on Emission Targets",
        "badge": "CLIMATE",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T06:55"
      },
      {
        "id": 2,
        "title": "International Trade Negotiations Shift Dynamics in Trans-Atlantic Markets",
        "badge": "TRADE",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T05:32"
      },
      {
        "id": 3,
        "title": "Diplomatic Breakthrough Achieved in Regional Peace Talks",
        "badge": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T04:09"
      },
      {
        "id": 4,
        "title": "Global Supply Chain Resilience Tested by New Maritime Logistics Rules",
        "badge": "LOGISTICS",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T02:46"
      },
      {
        "id": 5,
        "title": "Cross-Border Energy Grids Expand Across European and Asian Corridors",
        "badge": "ENERGY",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T01:23"
      },
      {
        "id": 6,
        "title": "Metropolitan Megacities Invest Heavily in Sustainable Urban Infrastructure",
        "badge": "URBAN",
        "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T00:00"
      }
    ],
    "top": {
      "leftA": {
        "articleId": "tv-series-global-alliances-shift-as-diplomatic-summits-address-security-concerns",
        "date": "2026-11-19T13:50",
        "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Geopolitics",
        "title": "Global Alliances Shift as Diplomatic Summits Address Security Concerns",
        "tag": "GEOPOLITICS"
      },
      "leftB": {
        "articleId": "tv-series-international-negotiators-reach-consensus-on-regional-trade-pacts",
        "date": "2026-11-19T12:27",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "alt": "Diplomacy",
        "title": "International Negotiators Reach Consensus on Regional Trade Pacts",
        "tag": "DIPLOMACY"
      },
      "hero": {
        "articleId": "tv-series-the-new-global-architecture-navigating-economic-shifts-and-cross-border-security",
        "date": "2026-11-19T11:04",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        "alt": "World Affairs",
        "title": "The New Global Architecture: Navigating Economic Shifts and Cross-Border Security",
        "subtitle": "An in-depth look at how international institutions and leaders are confronting complex geopolitical challenges in 2026.",
        "tag": "WORLD SPECIAL REPORT"
      },
      "rightA": {
        "articleId": "tv-series-global-markets-respond-to-multilateral-financial-coordination",
        "date": "2026-11-19T09:41",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "alt": "Economy",
        "title": "Global Markets Respond to Multilateral Financial Coordination",
        "tag": "ECONOMY"
      },
      "rightB": {
        "articleId": "tv-series-maritime-trade-routes-adapt-to-modern-logistics-protocols",
        "date": "2026-11-19T08:18",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "alt": "Supply Chain",
        "title": "Maritime Trade Routes Adapt to Modern Logistics Protocols",
        "tag": "LOGISTICS"
      }
    },
    "spotlight": {
      "articleId": "tv-series-shifting-alliances-how-modern-geopolitical-strategy-is-reshaping-international-b",
      "date": "2026-11-18T22:37",
      "tag": "GEOPOLITICS",
      "title": "Shifting Alliances: How Modern Geopolitical Strategy Is Reshaping International Borders and Trade Routes",
      "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80"
    },
    "trending": [
      {
        "articleId": "tv-series-international-maritime-corridors-face-increased-security-oversight",
        "date": "2026-11-18T21:14",
        "title": "International Maritime Corridors Face Increased Security Oversight",
        "tag": "MARITIME",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "tv-series-global-foreign-ministers-meet-to-address-regional-stability",
        "date": "2026-11-18T19:51",
        "title": "Global Foreign Ministers Meet to Address Regional Stability",
        "tag": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "tv-series-cross-border-infrastructure-investments-reach-record-highs",
        "date": "2026-11-18T18:28",
        "title": "Cross-Border Infrastructure Investments Reach Record Highs",
        "tag": "INFRASTRUCTURE",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "person": {
      "label": "ANALYST OF THE WEEK",
      "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      "alt": "Geopolitics Expert",
      "name": "Dr. Henrik Lindqvist",
      "role": "Global Affairs Analyst",
      "bio": "Specializing in transatlantic security frameworks, international trade pacts, and diplomatic strategy..."
    },
    "blocks": [
      {
        "key": "geopolitics",
        "reverse": false,
        "big": [
          {
            "articleId": "tv-series-global-summits-focus-on-long-term-stability-and-regional-security",
            "date": "2026-11-18T17:05",
            "tag": "DIPLOMACY",
            "title": "Global Summits Focus on Long-Term Stability and Regional Security",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "tv-series-cross-border-defense-frameworks-modernize-for-digital-era-threats",
            "date": "2026-11-18T15:42",
            "tag": "SECURITY",
            "title": "Cross-Border Defense Frameworks Modernize for Digital Era Threats",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "tv-series-new-bilateral-pacts-signed-in-european-capital-talks",
            "date": "2026-11-18T14:19",
            "tag": "TREATIES",
            "title": "New Bilateral Pacts Signed in European Capital Talks",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-series-tariff-adjustments-impact-trans-atlantic-manufacturing-sectors",
            "date": "2026-11-18T12:56",
            "tag": "TRADE",
            "title": "Tariff Adjustments Impact Trans-Atlantic Manufacturing Sectors",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-series-cross-border-pipelines-secure-alternative-supplies-for-winter",
            "date": "2026-11-18T11:33",
            "tag": "ENERGY",
            "title": "Cross-Border Pipelines Secure Alternative Supplies for Winter",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-series-global-accord-sets-ambitious-benchmarks-for-carbon-reduction",
            "date": "2026-11-18T10:10",
            "tag": "CLIMATE",
            "title": "Global Accord Sets Ambitious Benchmarks for Carbon Reduction",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-series-strategic-partnerships-formed-to-counter-maritime-piracy",
            "date": "2026-11-18T08:47",
            "tag": "ALLIANCES",
            "title": "Strategic Partnerships Formed to Counter Maritime Piracy",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-series-inflation-trends-diverge-across-major-global-economies",
            "date": "2026-11-18T07:24",
            "tag": "ECONOMY",
            "title": "Inflation Trends Diverge Across Major Global Economies",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-series-g20-ministers-outline-priorities-for-financial-resilience",
            "date": "2026-11-18T06:01",
            "tag": "LEADERSHIP",
            "title": "G20 Ministers Outline Priorities for Financial Resilience",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-series-immigration-frameworks-revised-across-western-nations",
            "date": "2026-11-18T04:38",
            "tag": "POLICY",
            "title": "Immigration Frameworks Revised Across Western Nations",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          }
        ]
      },
      {
        "key": "economy",
        "reverse": true,
        "big": [
          {
            "articleId": "tv-series-central-banks-balance-interest-rates-against-growth-projections",
            "date": "2026-11-18T03:15",
            "tag": "ECONOMY",
            "title": "Central Banks Balance Interest Rates Against Growth Projections",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "tv-series-megaprojects-connect-transcontinental-freight-and-passenger-lines",
            "date": "2026-11-18T01:52",
            "tag": "INFRASTRUCTURE",
            "title": "Megaprojects Connect Transcontinental Freight and Passenger Lines",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "tv-series-tech-stocks-stabilize-following-global-regulatory-reviews",
            "date": "2026-11-18T00:29",
            "tag": "MARKETS",
            "title": "Tech Stocks Stabilize Following Global Regulatory Reviews",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-series-port-authorities-upgrade-automation-to-ease-congestion",
            "date": "2026-11-17T23:06",
            "tag": "LOGISTICS",
            "title": "Port Authorities Upgrade Automation to Ease Congestion",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-series-foreign-exchange-reserves-shift-amid-diversification-push",
            "date": "2026-11-17T21:43",
            "tag": "CURRENCY",
            "title": "Foreign Exchange Reserves Shift Amid Diversification Push",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-series-renewable-energy-investments-outpace-fossil-fuels-globally",
            "date": "2026-11-17T20:20",
            "tag": "ENERGY",
            "title": "Renewable Energy Investments Outpace Fossil Fuels Globally",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-series-semiconductor-manufacturing-hubs-spread-across-three-continents",
            "date": "2026-11-17T18:57",
            "tag": "TECH",
            "title": "Semiconductor Manufacturing Hubs Spread Across Three Continents",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-series-economic-forum-highlights-need-for-resilient-supply-chains",
            "date": "2026-11-17T17:34",
            "tag": "SUMMIT",
            "title": "Economic Forum Highlights Need for Resilient Supply Chains",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-series-remote-cross-border-work-policies-standardize-globally",
            "date": "2026-11-17T16:11",
            "tag": "LABOR",
            "title": "Remote Cross-Border Work Policies Standardize Globally",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-series-economists-predict-moderate-growth-heading-into-next-year",
            "date": "2026-11-17T14:48",
            "tag": "FUTURE",
            "title": "Economists Predict Moderate Growth Heading Into Next Year",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          }
        ]
      }
    ]
  },
  "tv-shows": {
    "slug": "tv-shows",
    "title": "TV Shows",
    "description": "TV show news, reviews and entertainment coverage from The Vexia.",
    "footerName": "TV Shows Group",
    "videos": [
      {
        "id": 1,
        "title": "Global Climate Summit Reaches Historic Agreement on Emission Targets",
        "badge": "CLIMATE",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T06:55"
      },
      {
        "id": 2,
        "title": "International Trade Negotiations Shift Dynamics in Trans-Atlantic Markets",
        "badge": "TRADE",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T05:32"
      },
      {
        "id": 3,
        "title": "Diplomatic Breakthrough Achieved in Regional Peace Talks",
        "badge": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T04:09"
      },
      {
        "id": 4,
        "title": "Global Supply Chain Resilience Tested by New Maritime Logistics Rules",
        "badge": "LOGISTICS",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T02:46"
      },
      {
        "id": 5,
        "title": "Cross-Border Energy Grids Expand Across European and Asian Corridors",
        "badge": "ENERGY",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T01:23"
      },
      {
        "id": 6,
        "title": "Metropolitan Megacities Invest Heavily in Sustainable Urban Infrastructure",
        "badge": "URBAN",
        "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T00:00"
      }
    ],
    "top": {
      "leftA": {
        "articleId": "tv-shows-global-alliances-shift-as-diplomatic-summits-address-security-concerns",
        "date": "2026-11-19T13:50",
        "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Geopolitics",
        "title": "Global Alliances Shift as Diplomatic Summits Address Security Concerns",
        "tag": "GEOPOLITICS"
      },
      "leftB": {
        "articleId": "tv-shows-international-negotiators-reach-consensus-on-regional-trade-pacts",
        "date": "2026-11-19T12:27",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "alt": "Diplomacy",
        "title": "International Negotiators Reach Consensus on Regional Trade Pacts",
        "tag": "DIPLOMACY"
      },
      "hero": {
        "articleId": "tv-shows-the-new-global-architecture-navigating-economic-shifts-and-cross-border-security",
        "date": "2026-11-19T11:04",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        "alt": "World Affairs",
        "title": "The New Global Architecture: Navigating Economic Shifts and Cross-Border Security",
        "subtitle": "An in-depth look at how international institutions and leaders are confronting complex geopolitical challenges in 2026.",
        "tag": "WORLD SPECIAL REPORT"
      },
      "rightA": {
        "articleId": "tv-shows-global-markets-respond-to-multilateral-financial-coordination",
        "date": "2026-11-19T09:41",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "alt": "Economy",
        "title": "Global Markets Respond to Multilateral Financial Coordination",
        "tag": "ECONOMY"
      },
      "rightB": {
        "articleId": "tv-shows-maritime-trade-routes-adapt-to-modern-logistics-protocols",
        "date": "2026-11-19T08:18",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "alt": "Supply Chain",
        "title": "Maritime Trade Routes Adapt to Modern Logistics Protocols",
        "tag": "LOGISTICS"
      }
    },
    "spotlight": {
      "articleId": "tv-shows-shifting-alliances-how-modern-geopolitical-strategy-is-reshaping-international-b",
      "date": "2026-11-18T22:37",
      "tag": "GEOPOLITICS",
      "title": "Shifting Alliances: How Modern Geopolitical Strategy Is Reshaping International Borders and Trade Routes",
      "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80"
    },
    "trending": [
      {
        "articleId": "tv-shows-international-maritime-corridors-face-increased-security-oversight",
        "date": "2026-11-18T21:14",
        "title": "International Maritime Corridors Face Increased Security Oversight",
        "tag": "MARITIME",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "tv-shows-global-foreign-ministers-meet-to-address-regional-stability",
        "date": "2026-11-18T19:51",
        "title": "Global Foreign Ministers Meet to Address Regional Stability",
        "tag": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "tv-shows-cross-border-infrastructure-investments-reach-record-highs",
        "date": "2026-11-18T18:28",
        "title": "Cross-Border Infrastructure Investments Reach Record Highs",
        "tag": "INFRASTRUCTURE",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "person": {
      "label": "ANALYST OF THE WEEK",
      "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      "alt": "Geopolitics Expert",
      "name": "Dr. Henrik Lindqvist",
      "role": "Global Affairs Analyst",
      "bio": "Specializing in transatlantic security frameworks, international trade pacts, and diplomatic strategy..."
    },
    "blocks": [
      {
        "key": "geopolitics",
        "reverse": false,
        "big": [
          {
            "articleId": "tv-shows-global-summits-focus-on-long-term-stability-and-regional-security",
            "date": "2026-11-18T17:05",
            "tag": "DIPLOMACY",
            "title": "Global Summits Focus on Long-Term Stability and Regional Security",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "tv-shows-cross-border-defense-frameworks-modernize-for-digital-era-threats",
            "date": "2026-11-18T15:42",
            "tag": "SECURITY",
            "title": "Cross-Border Defense Frameworks Modernize for Digital Era Threats",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "tv-shows-new-bilateral-pacts-signed-in-european-capital-talks",
            "date": "2026-11-18T14:19",
            "tag": "TREATIES",
            "title": "New Bilateral Pacts Signed in European Capital Talks",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-shows-tariff-adjustments-impact-trans-atlantic-manufacturing-sectors",
            "date": "2026-11-18T12:56",
            "tag": "TRADE",
            "title": "Tariff Adjustments Impact Trans-Atlantic Manufacturing Sectors",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-shows-cross-border-pipelines-secure-alternative-supplies-for-winter",
            "date": "2026-11-18T11:33",
            "tag": "ENERGY",
            "title": "Cross-Border Pipelines Secure Alternative Supplies for Winter",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-shows-global-accord-sets-ambitious-benchmarks-for-carbon-reduction",
            "date": "2026-11-18T10:10",
            "tag": "CLIMATE",
            "title": "Global Accord Sets Ambitious Benchmarks for Carbon Reduction",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-shows-strategic-partnerships-formed-to-counter-maritime-piracy",
            "date": "2026-11-18T08:47",
            "tag": "ALLIANCES",
            "title": "Strategic Partnerships Formed to Counter Maritime Piracy",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-shows-inflation-trends-diverge-across-major-global-economies",
            "date": "2026-11-18T07:24",
            "tag": "ECONOMY",
            "title": "Inflation Trends Diverge Across Major Global Economies",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-shows-g20-ministers-outline-priorities-for-financial-resilience",
            "date": "2026-11-18T06:01",
            "tag": "LEADERSHIP",
            "title": "G20 Ministers Outline Priorities for Financial Resilience",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-shows-immigration-frameworks-revised-across-western-nations",
            "date": "2026-11-18T04:38",
            "tag": "POLICY",
            "title": "Immigration Frameworks Revised Across Western Nations",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          }
        ]
      },
      {
        "key": "economy",
        "reverse": true,
        "big": [
          {
            "articleId": "tv-shows-central-banks-balance-interest-rates-against-growth-projections",
            "date": "2026-11-18T03:15",
            "tag": "ECONOMY",
            "title": "Central Banks Balance Interest Rates Against Growth Projections",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "tv-shows-megaprojects-connect-transcontinental-freight-and-passenger-lines",
            "date": "2026-11-18T01:52",
            "tag": "INFRASTRUCTURE",
            "title": "Megaprojects Connect Transcontinental Freight and Passenger Lines",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "tv-shows-tech-stocks-stabilize-following-global-regulatory-reviews",
            "date": "2026-11-18T00:29",
            "tag": "MARKETS",
            "title": "Tech Stocks Stabilize Following Global Regulatory Reviews",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-shows-port-authorities-upgrade-automation-to-ease-congestion",
            "date": "2026-11-17T23:06",
            "tag": "LOGISTICS",
            "title": "Port Authorities Upgrade Automation to Ease Congestion",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-shows-foreign-exchange-reserves-shift-amid-diversification-push",
            "date": "2026-11-17T21:43",
            "tag": "CURRENCY",
            "title": "Foreign Exchange Reserves Shift Amid Diversification Push",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-shows-renewable-energy-investments-outpace-fossil-fuels-globally",
            "date": "2026-11-17T20:20",
            "tag": "ENERGY",
            "title": "Renewable Energy Investments Outpace Fossil Fuels Globally",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-shows-semiconductor-manufacturing-hubs-spread-across-three-continents",
            "date": "2026-11-17T18:57",
            "tag": "TECH",
            "title": "Semiconductor Manufacturing Hubs Spread Across Three Continents",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-shows-economic-forum-highlights-need-for-resilient-supply-chains",
            "date": "2026-11-17T17:34",
            "tag": "SUMMIT",
            "title": "Economic Forum Highlights Need for Resilient Supply Chains",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-shows-remote-cross-border-work-policies-standardize-globally",
            "date": "2026-11-17T16:11",
            "tag": "LABOR",
            "title": "Remote Cross-Border Work Policies Standardize Globally",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-shows-economists-predict-moderate-growth-heading-into-next-year",
            "date": "2026-11-17T14:48",
            "tag": "FUTURE",
            "title": "Economists Predict Moderate Growth Heading Into Next Year",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          }
        ]
      }
    ]
  },
  "gastronomy": {
    "slug": "gastronomy",
    "title": "Gastronomy",
    "description": "Food, chefs, restaurants and culinary culture from The Vexia.",
    "footerName": "Gastronomy Group",
    "videos": [
      {
        "id": 1,
        "title": "Global Climate Summit Reaches Historic Agreement on Emission Targets",
        "badge": "CLIMATE",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T06:55"
      },
      {
        "id": 2,
        "title": "International Trade Negotiations Shift Dynamics in Trans-Atlantic Markets",
        "badge": "TRADE",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T05:32"
      },
      {
        "id": 3,
        "title": "Diplomatic Breakthrough Achieved in Regional Peace Talks",
        "badge": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T04:09"
      },
      {
        "id": 4,
        "title": "Global Supply Chain Resilience Tested by New Maritime Logistics Rules",
        "badge": "LOGISTICS",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T02:46"
      },
      {
        "id": 5,
        "title": "Cross-Border Energy Grids Expand Across European and Asian Corridors",
        "badge": "ENERGY",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T01:23"
      },
      {
        "id": 6,
        "title": "Metropolitan Megacities Invest Heavily in Sustainable Urban Infrastructure",
        "badge": "URBAN",
        "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T00:00"
      }
    ],
    "top": {
      "leftA": {
        "articleId": "gastronomy-global-alliances-shift-as-diplomatic-summits-address-security-concerns",
        "date": "2026-11-19T13:50",
        "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Geopolitics",
        "title": "Global Alliances Shift as Diplomatic Summits Address Security Concerns",
        "tag": "GEOPOLITICS"
      },
      "leftB": {
        "articleId": "gastronomy-international-negotiators-reach-consensus-on-regional-trade-pacts",
        "date": "2026-11-19T12:27",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "alt": "Diplomacy",
        "title": "International Negotiators Reach Consensus on Regional Trade Pacts",
        "tag": "DIPLOMACY"
      },
      "hero": {
        "articleId": "gastronomy-the-new-global-architecture-navigating-economic-shifts-and-cross-border-security",
        "date": "2026-11-19T11:04",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        "alt": "World Affairs",
        "title": "The New Global Architecture: Navigating Economic Shifts and Cross-Border Security",
        "subtitle": "An in-depth look at how international institutions and leaders are confronting complex geopolitical challenges in 2026.",
        "tag": "WORLD SPECIAL REPORT"
      },
      "rightA": {
        "articleId": "gastronomy-global-markets-respond-to-multilateral-financial-coordination",
        "date": "2026-11-19T09:41",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "alt": "Economy",
        "title": "Global Markets Respond to Multilateral Financial Coordination",
        "tag": "ECONOMY"
      },
      "rightB": {
        "articleId": "gastronomy-maritime-trade-routes-adapt-to-modern-logistics-protocols",
        "date": "2026-11-19T08:18",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "alt": "Supply Chain",
        "title": "Maritime Trade Routes Adapt to Modern Logistics Protocols",
        "tag": "LOGISTICS"
      }
    },
    "spotlight": {
      "articleId": "gastronomy-shifting-alliances-how-modern-geopolitical-strategy-is-reshaping-international-b",
      "date": "2026-11-18T22:37",
      "tag": "GEOPOLITICS",
      "title": "Shifting Alliances: How Modern Geopolitical Strategy Is Reshaping International Borders and Trade Routes",
      "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80"
    },
    "trending": [
      {
        "articleId": "gastronomy-international-maritime-corridors-face-increased-security-oversight",
        "date": "2026-11-18T21:14",
        "title": "International Maritime Corridors Face Increased Security Oversight",
        "tag": "MARITIME",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "gastronomy-global-foreign-ministers-meet-to-address-regional-stability",
        "date": "2026-11-18T19:51",
        "title": "Global Foreign Ministers Meet to Address Regional Stability",
        "tag": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "gastronomy-cross-border-infrastructure-investments-reach-record-highs",
        "date": "2026-11-18T18:28",
        "title": "Cross-Border Infrastructure Investments Reach Record Highs",
        "tag": "INFRASTRUCTURE",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "person": {
      "label": "ANALYST OF THE WEEK",
      "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      "alt": "Geopolitics Expert",
      "name": "Dr. Henrik Lindqvist",
      "role": "Global Affairs Analyst",
      "bio": "Specializing in transatlantic security frameworks, international trade pacts, and diplomatic strategy..."
    },
    "blocks": [
      {
        "key": "geopolitics",
        "reverse": false,
        "big": [
          {
            "articleId": "gastronomy-global-summits-focus-on-long-term-stability-and-regional-security",
            "date": "2026-11-18T17:05",
            "tag": "DIPLOMACY",
            "title": "Global Summits Focus on Long-Term Stability and Regional Security",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "gastronomy-cross-border-defense-frameworks-modernize-for-digital-era-threats",
            "date": "2026-11-18T15:42",
            "tag": "SECURITY",
            "title": "Cross-Border Defense Frameworks Modernize for Digital Era Threats",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "gastronomy-new-bilateral-pacts-signed-in-european-capital-talks",
            "date": "2026-11-18T14:19",
            "tag": "TREATIES",
            "title": "New Bilateral Pacts Signed in European Capital Talks",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "gastronomy-tariff-adjustments-impact-trans-atlantic-manufacturing-sectors",
            "date": "2026-11-18T12:56",
            "tag": "TRADE",
            "title": "Tariff Adjustments Impact Trans-Atlantic Manufacturing Sectors",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "gastronomy-cross-border-pipelines-secure-alternative-supplies-for-winter",
            "date": "2026-11-18T11:33",
            "tag": "ENERGY",
            "title": "Cross-Border Pipelines Secure Alternative Supplies for Winter",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "gastronomy-global-accord-sets-ambitious-benchmarks-for-carbon-reduction",
            "date": "2026-11-18T10:10",
            "tag": "CLIMATE",
            "title": "Global Accord Sets Ambitious Benchmarks for Carbon Reduction",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "gastronomy-strategic-partnerships-formed-to-counter-maritime-piracy",
            "date": "2026-11-18T08:47",
            "tag": "ALLIANCES",
            "title": "Strategic Partnerships Formed to Counter Maritime Piracy",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "gastronomy-inflation-trends-diverge-across-major-global-economies",
            "date": "2026-11-18T07:24",
            "tag": "ECONOMY",
            "title": "Inflation Trends Diverge Across Major Global Economies",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "gastronomy-g20-ministers-outline-priorities-for-financial-resilience",
            "date": "2026-11-18T06:01",
            "tag": "LEADERSHIP",
            "title": "G20 Ministers Outline Priorities for Financial Resilience",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "gastronomy-immigration-frameworks-revised-across-western-nations",
            "date": "2026-11-18T04:38",
            "tag": "POLICY",
            "title": "Immigration Frameworks Revised Across Western Nations",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          }
        ]
      },
      {
        "key": "economy",
        "reverse": true,
        "big": [
          {
            "articleId": "gastronomy-central-banks-balance-interest-rates-against-growth-projections",
            "date": "2026-11-18T03:15",
            "tag": "ECONOMY",
            "title": "Central Banks Balance Interest Rates Against Growth Projections",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "gastronomy-megaprojects-connect-transcontinental-freight-and-passenger-lines",
            "date": "2026-11-18T01:52",
            "tag": "INFRASTRUCTURE",
            "title": "Megaprojects Connect Transcontinental Freight and Passenger Lines",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "gastronomy-tech-stocks-stabilize-following-global-regulatory-reviews",
            "date": "2026-11-18T00:29",
            "tag": "MARKETS",
            "title": "Tech Stocks Stabilize Following Global Regulatory Reviews",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "gastronomy-port-authorities-upgrade-automation-to-ease-congestion",
            "date": "2026-11-17T23:06",
            "tag": "LOGISTICS",
            "title": "Port Authorities Upgrade Automation to Ease Congestion",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "gastronomy-foreign-exchange-reserves-shift-amid-diversification-push",
            "date": "2026-11-17T21:43",
            "tag": "CURRENCY",
            "title": "Foreign Exchange Reserves Shift Amid Diversification Push",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "gastronomy-renewable-energy-investments-outpace-fossil-fuels-globally",
            "date": "2026-11-17T20:20",
            "tag": "ENERGY",
            "title": "Renewable Energy Investments Outpace Fossil Fuels Globally",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "gastronomy-semiconductor-manufacturing-hubs-spread-across-three-continents",
            "date": "2026-11-17T18:57",
            "tag": "TECH",
            "title": "Semiconductor Manufacturing Hubs Spread Across Three Continents",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "gastronomy-economic-forum-highlights-need-for-resilient-supply-chains",
            "date": "2026-11-17T17:34",
            "tag": "SUMMIT",
            "title": "Economic Forum Highlights Need for Resilient Supply Chains",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "gastronomy-remote-cross-border-work-policies-standardize-globally",
            "date": "2026-11-17T16:11",
            "tag": "LABOR",
            "title": "Remote Cross-Border Work Policies Standardize Globally",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "gastronomy-economists-predict-moderate-growth-heading-into-next-year",
            "date": "2026-11-17T14:48",
            "tag": "FUTURE",
            "title": "Economists Predict Moderate Growth Heading Into Next Year",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          }
        ]
      }
    ]
  },
  "travel": {
    "slug": "travel",
    "title": "Travel",
    "description": "Travel guides, destinations and journey stories from The Vexia.",
    "footerName": "Travel Group",
    "videos": [
      {
        "id": 1,
        "title": "Global Climate Summit Reaches Historic Agreement on Emission Targets",
        "badge": "CLIMATE",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T06:55"
      },
      {
        "id": 2,
        "title": "International Trade Negotiations Shift Dynamics in Trans-Atlantic Markets",
        "badge": "TRADE",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T05:32"
      },
      {
        "id": 3,
        "title": "Diplomatic Breakthrough Achieved in Regional Peace Talks",
        "badge": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T04:09"
      },
      {
        "id": 4,
        "title": "Global Supply Chain Resilience Tested by New Maritime Logistics Rules",
        "badge": "LOGISTICS",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T02:46"
      },
      {
        "id": 5,
        "title": "Cross-Border Energy Grids Expand Across European and Asian Corridors",
        "badge": "ENERGY",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T01:23"
      },
      {
        "id": 6,
        "title": "Metropolitan Megacities Invest Heavily in Sustainable Urban Infrastructure",
        "badge": "URBAN",
        "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T00:00"
      }
    ],
    "top": {
      "leftA": {
        "articleId": "travel-global-alliances-shift-as-diplomatic-summits-address-security-concerns",
        "date": "2026-11-19T13:50",
        "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Geopolitics",
        "title": "Global Alliances Shift as Diplomatic Summits Address Security Concerns",
        "tag": "GEOPOLITICS"
      },
      "leftB": {
        "articleId": "travel-international-negotiators-reach-consensus-on-regional-trade-pacts",
        "date": "2026-11-19T12:27",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "alt": "Diplomacy",
        "title": "International Negotiators Reach Consensus on Regional Trade Pacts",
        "tag": "DIPLOMACY"
      },
      "hero": {
        "articleId": "travel-the-new-global-architecture-navigating-economic-shifts-and-cross-border-security",
        "date": "2026-11-19T11:04",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        "alt": "World Affairs",
        "title": "The New Global Architecture: Navigating Economic Shifts and Cross-Border Security",
        "subtitle": "An in-depth look at how international institutions and leaders are confronting complex geopolitical challenges in 2026.",
        "tag": "WORLD SPECIAL REPORT"
      },
      "rightA": {
        "articleId": "travel-global-markets-respond-to-multilateral-financial-coordination",
        "date": "2026-11-19T09:41",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "alt": "Economy",
        "title": "Global Markets Respond to Multilateral Financial Coordination",
        "tag": "ECONOMY"
      },
      "rightB": {
        "articleId": "travel-maritime-trade-routes-adapt-to-modern-logistics-protocols",
        "date": "2026-11-19T08:18",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "alt": "Supply Chain",
        "title": "Maritime Trade Routes Adapt to Modern Logistics Protocols",
        "tag": "LOGISTICS"
      }
    },
    "spotlight": {
      "articleId": "travel-shifting-alliances-how-modern-geopolitical-strategy-is-reshaping-international-b",
      "date": "2026-11-18T22:37",
      "tag": "GEOPOLITICS",
      "title": "Shifting Alliances: How Modern Geopolitical Strategy Is Reshaping International Borders and Trade Routes",
      "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80"
    },
    "trending": [
      {
        "articleId": "travel-international-maritime-corridors-face-increased-security-oversight",
        "date": "2026-11-18T21:14",
        "title": "International Maritime Corridors Face Increased Security Oversight",
        "tag": "MARITIME",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "travel-global-foreign-ministers-meet-to-address-regional-stability",
        "date": "2026-11-18T19:51",
        "title": "Global Foreign Ministers Meet to Address Regional Stability",
        "tag": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "travel-cross-border-infrastructure-investments-reach-record-highs",
        "date": "2026-11-18T18:28",
        "title": "Cross-Border Infrastructure Investments Reach Record Highs",
        "tag": "INFRASTRUCTURE",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "person": {
      "label": "ANALYST OF THE WEEK",
      "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      "alt": "Geopolitics Expert",
      "name": "Dr. Henrik Lindqvist",
      "role": "Global Affairs Analyst",
      "bio": "Specializing in transatlantic security frameworks, international trade pacts, and diplomatic strategy..."
    },
    "blocks": [
      {
        "key": "geopolitics",
        "reverse": false,
        "big": [
          {
            "articleId": "travel-global-summits-focus-on-long-term-stability-and-regional-security",
            "date": "2026-11-18T17:05",
            "tag": "DIPLOMACY",
            "title": "Global Summits Focus on Long-Term Stability and Regional Security",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "travel-cross-border-defense-frameworks-modernize-for-digital-era-threats",
            "date": "2026-11-18T15:42",
            "tag": "SECURITY",
            "title": "Cross-Border Defense Frameworks Modernize for Digital Era Threats",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "travel-new-bilateral-pacts-signed-in-european-capital-talks",
            "date": "2026-11-18T14:19",
            "tag": "TREATIES",
            "title": "New Bilateral Pacts Signed in European Capital Talks",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "travel-tariff-adjustments-impact-trans-atlantic-manufacturing-sectors",
            "date": "2026-11-18T12:56",
            "tag": "TRADE",
            "title": "Tariff Adjustments Impact Trans-Atlantic Manufacturing Sectors",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "travel-cross-border-pipelines-secure-alternative-supplies-for-winter",
            "date": "2026-11-18T11:33",
            "tag": "ENERGY",
            "title": "Cross-Border Pipelines Secure Alternative Supplies for Winter",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "travel-global-accord-sets-ambitious-benchmarks-for-carbon-reduction",
            "date": "2026-11-18T10:10",
            "tag": "CLIMATE",
            "title": "Global Accord Sets Ambitious Benchmarks for Carbon Reduction",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "travel-strategic-partnerships-formed-to-counter-maritime-piracy",
            "date": "2026-11-18T08:47",
            "tag": "ALLIANCES",
            "title": "Strategic Partnerships Formed to Counter Maritime Piracy",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "travel-inflation-trends-diverge-across-major-global-economies",
            "date": "2026-11-18T07:24",
            "tag": "ECONOMY",
            "title": "Inflation Trends Diverge Across Major Global Economies",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "travel-g20-ministers-outline-priorities-for-financial-resilience",
            "date": "2026-11-18T06:01",
            "tag": "LEADERSHIP",
            "title": "G20 Ministers Outline Priorities for Financial Resilience",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "travel-immigration-frameworks-revised-across-western-nations",
            "date": "2026-11-18T04:38",
            "tag": "POLICY",
            "title": "Immigration Frameworks Revised Across Western Nations",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          }
        ]
      },
      {
        "key": "economy",
        "reverse": true,
        "big": [
          {
            "articleId": "travel-central-banks-balance-interest-rates-against-growth-projections",
            "date": "2026-11-18T03:15",
            "tag": "ECONOMY",
            "title": "Central Banks Balance Interest Rates Against Growth Projections",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "travel-megaprojects-connect-transcontinental-freight-and-passenger-lines",
            "date": "2026-11-18T01:52",
            "tag": "INFRASTRUCTURE",
            "title": "Megaprojects Connect Transcontinental Freight and Passenger Lines",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "travel-tech-stocks-stabilize-following-global-regulatory-reviews",
            "date": "2026-11-18T00:29",
            "tag": "MARKETS",
            "title": "Tech Stocks Stabilize Following Global Regulatory Reviews",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "travel-port-authorities-upgrade-automation-to-ease-congestion",
            "date": "2026-11-17T23:06",
            "tag": "LOGISTICS",
            "title": "Port Authorities Upgrade Automation to Ease Congestion",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "travel-foreign-exchange-reserves-shift-amid-diversification-push",
            "date": "2026-11-17T21:43",
            "tag": "CURRENCY",
            "title": "Foreign Exchange Reserves Shift Amid Diversification Push",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "travel-renewable-energy-investments-outpace-fossil-fuels-globally",
            "date": "2026-11-17T20:20",
            "tag": "ENERGY",
            "title": "Renewable Energy Investments Outpace Fossil Fuels Globally",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "travel-semiconductor-manufacturing-hubs-spread-across-three-continents",
            "date": "2026-11-17T18:57",
            "tag": "TECH",
            "title": "Semiconductor Manufacturing Hubs Spread Across Three Continents",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "travel-economic-forum-highlights-need-for-resilient-supply-chains",
            "date": "2026-11-17T17:34",
            "tag": "SUMMIT",
            "title": "Economic Forum Highlights Need for Resilient Supply Chains",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "travel-remote-cross-border-work-policies-standardize-globally",
            "date": "2026-11-17T16:11",
            "tag": "LABOR",
            "title": "Remote Cross-Border Work Policies Standardize Globally",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "travel-economists-predict-moderate-growth-heading-into-next-year",
            "date": "2026-11-17T14:48",
            "tag": "FUTURE",
            "title": "Economists Predict Moderate Growth Heading Into Next Year",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          }
        ]
      }
    ]
  },
  "ai": {
    "slug": "ai",
    "title": "AI",
    "description": "Artificial intelligence news, research and industry analysis from The Vexia.",
    "footerName": "AI Group",
    "videos": [
      {
        "id": 1,
        "title": "Global Climate Summit Reaches Historic Agreement on Emission Targets",
        "badge": "CLIMATE",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T06:55"
      },
      {
        "id": 2,
        "title": "International Trade Negotiations Shift Dynamics in Trans-Atlantic Markets",
        "badge": "TRADE",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T05:32"
      },
      {
        "id": 3,
        "title": "Diplomatic Breakthrough Achieved in Regional Peace Talks",
        "badge": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T04:09"
      },
      {
        "id": 4,
        "title": "Global Supply Chain Resilience Tested by New Maritime Logistics Rules",
        "badge": "LOGISTICS",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T02:46"
      },
      {
        "id": 5,
        "title": "Cross-Border Energy Grids Expand Across European and Asian Corridors",
        "badge": "ENERGY",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T01:23"
      },
      {
        "id": 6,
        "title": "Metropolitan Megacities Invest Heavily in Sustainable Urban Infrastructure",
        "badge": "URBAN",
        "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T00:00"
      }
    ],
    "top": {
      "leftA": {
        "articleId": "ai-global-alliances-shift-as-diplomatic-summits-address-security-concerns",
        "date": "2026-11-19T13:50",
        "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Geopolitics",
        "title": "Global Alliances Shift as Diplomatic Summits Address Security Concerns",
        "tag": "GEOPOLITICS"
      },
      "leftB": {
        "articleId": "ai-international-negotiators-reach-consensus-on-regional-trade-pacts",
        "date": "2026-11-19T12:27",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "alt": "Diplomacy",
        "title": "International Negotiators Reach Consensus on Regional Trade Pacts",
        "tag": "DIPLOMACY"
      },
      "hero": {
        "articleId": "ai-the-new-global-architecture-navigating-economic-shifts-and-cross-border-security",
        "date": "2026-11-19T11:04",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        "alt": "World Affairs",
        "title": "The New Global Architecture: Navigating Economic Shifts and Cross-Border Security",
        "subtitle": "An in-depth look at how international institutions and leaders are confronting complex geopolitical challenges in 2026.",
        "tag": "WORLD SPECIAL REPORT"
      },
      "rightA": {
        "articleId": "ai-global-markets-respond-to-multilateral-financial-coordination",
        "date": "2026-11-19T09:41",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "alt": "Economy",
        "title": "Global Markets Respond to Multilateral Financial Coordination",
        "tag": "ECONOMY"
      },
      "rightB": {
        "articleId": "ai-maritime-trade-routes-adapt-to-modern-logistics-protocols",
        "date": "2026-11-19T08:18",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "alt": "Supply Chain",
        "title": "Maritime Trade Routes Adapt to Modern Logistics Protocols",
        "tag": "LOGISTICS"
      }
    },
    "spotlight": {
      "articleId": "ai-shifting-alliances-how-modern-geopolitical-strategy-is-reshaping-international-b",
      "date": "2026-11-18T22:37",
      "tag": "GEOPOLITICS",
      "title": "Shifting Alliances: How Modern Geopolitical Strategy Is Reshaping International Borders and Trade Routes",
      "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80"
    },
    "trending": [
      {
        "articleId": "ai-international-maritime-corridors-face-increased-security-oversight",
        "date": "2026-11-18T21:14",
        "title": "International Maritime Corridors Face Increased Security Oversight",
        "tag": "MARITIME",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "ai-global-foreign-ministers-meet-to-address-regional-stability",
        "date": "2026-11-18T19:51",
        "title": "Global Foreign Ministers Meet to Address Regional Stability",
        "tag": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "ai-cross-border-infrastructure-investments-reach-record-highs",
        "date": "2026-11-18T18:28",
        "title": "Cross-Border Infrastructure Investments Reach Record Highs",
        "tag": "INFRASTRUCTURE",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "person": {
      "label": "ANALYST OF THE WEEK",
      "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      "alt": "Geopolitics Expert",
      "name": "Dr. Henrik Lindqvist",
      "role": "Global Affairs Analyst",
      "bio": "Specializing in transatlantic security frameworks, international trade pacts, and diplomatic strategy..."
    },
    "blocks": [
      {
        "key": "geopolitics",
        "reverse": false,
        "big": [
          {
            "articleId": "ai-global-summits-focus-on-long-term-stability-and-regional-security",
            "date": "2026-11-18T17:05",
            "tag": "DIPLOMACY",
            "title": "Global Summits Focus on Long-Term Stability and Regional Security",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "ai-cross-border-defense-frameworks-modernize-for-digital-era-threats",
            "date": "2026-11-18T15:42",
            "tag": "SECURITY",
            "title": "Cross-Border Defense Frameworks Modernize for Digital Era Threats",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "ai-new-bilateral-pacts-signed-in-european-capital-talks",
            "date": "2026-11-18T14:19",
            "tag": "TREATIES",
            "title": "New Bilateral Pacts Signed in European Capital Talks",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "ai-tariff-adjustments-impact-trans-atlantic-manufacturing-sectors",
            "date": "2026-11-18T12:56",
            "tag": "TRADE",
            "title": "Tariff Adjustments Impact Trans-Atlantic Manufacturing Sectors",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "ai-cross-border-pipelines-secure-alternative-supplies-for-winter",
            "date": "2026-11-18T11:33",
            "tag": "ENERGY",
            "title": "Cross-Border Pipelines Secure Alternative Supplies for Winter",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "ai-global-accord-sets-ambitious-benchmarks-for-carbon-reduction",
            "date": "2026-11-18T10:10",
            "tag": "CLIMATE",
            "title": "Global Accord Sets Ambitious Benchmarks for Carbon Reduction",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "ai-strategic-partnerships-formed-to-counter-maritime-piracy",
            "date": "2026-11-18T08:47",
            "tag": "ALLIANCES",
            "title": "Strategic Partnerships Formed to Counter Maritime Piracy",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "ai-inflation-trends-diverge-across-major-global-economies",
            "date": "2026-11-18T07:24",
            "tag": "ECONOMY",
            "title": "Inflation Trends Diverge Across Major Global Economies",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "ai-g20-ministers-outline-priorities-for-financial-resilience",
            "date": "2026-11-18T06:01",
            "tag": "LEADERSHIP",
            "title": "G20 Ministers Outline Priorities for Financial Resilience",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "ai-immigration-frameworks-revised-across-western-nations",
            "date": "2026-11-18T04:38",
            "tag": "POLICY",
            "title": "Immigration Frameworks Revised Across Western Nations",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          }
        ]
      },
      {
        "key": "economy",
        "reverse": true,
        "big": [
          {
            "articleId": "ai-central-banks-balance-interest-rates-against-growth-projections",
            "date": "2026-11-18T03:15",
            "tag": "ECONOMY",
            "title": "Central Banks Balance Interest Rates Against Growth Projections",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "ai-megaprojects-connect-transcontinental-freight-and-passenger-lines",
            "date": "2026-11-18T01:52",
            "tag": "INFRASTRUCTURE",
            "title": "Megaprojects Connect Transcontinental Freight and Passenger Lines",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "ai-tech-stocks-stabilize-following-global-regulatory-reviews",
            "date": "2026-11-18T00:29",
            "tag": "MARKETS",
            "title": "Tech Stocks Stabilize Following Global Regulatory Reviews",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "ai-port-authorities-upgrade-automation-to-ease-congestion",
            "date": "2026-11-17T23:06",
            "tag": "LOGISTICS",
            "title": "Port Authorities Upgrade Automation to Ease Congestion",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "ai-foreign-exchange-reserves-shift-amid-diversification-push",
            "date": "2026-11-17T21:43",
            "tag": "CURRENCY",
            "title": "Foreign Exchange Reserves Shift Amid Diversification Push",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "ai-renewable-energy-investments-outpace-fossil-fuels-globally",
            "date": "2026-11-17T20:20",
            "tag": "ENERGY",
            "title": "Renewable Energy Investments Outpace Fossil Fuels Globally",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "ai-semiconductor-manufacturing-hubs-spread-across-three-continents",
            "date": "2026-11-17T18:57",
            "tag": "TECH",
            "title": "Semiconductor Manufacturing Hubs Spread Across Three Continents",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "ai-economic-forum-highlights-need-for-resilient-supply-chains",
            "date": "2026-11-17T17:34",
            "tag": "SUMMIT",
            "title": "Economic Forum Highlights Need for Resilient Supply Chains",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "ai-remote-cross-border-work-policies-standardize-globally",
            "date": "2026-11-17T16:11",
            "tag": "LABOR",
            "title": "Remote Cross-Border Work Policies Standardize Globally",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "ai-economists-predict-moderate-growth-heading-into-next-year",
            "date": "2026-11-17T14:48",
            "tag": "FUTURE",
            "title": "Economists Predict Moderate Growth Heading Into Next Year",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          }
        ]
      }
    ]
  },
  "human-stories": {
    "slug": "human-stories",
    "title": "Human Stories",
    "description": "Real people and powerful human stories from around the world on The Vexia.",
    "footerName": "Human Stories Group",
    "videos": [
      {
        "id": 1,
        "title": "Global Climate Summit Reaches Historic Agreement on Emission Targets",
        "badge": "CLIMATE",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T06:55"
      },
      {
        "id": 2,
        "title": "International Trade Negotiations Shift Dynamics in Trans-Atlantic Markets",
        "badge": "TRADE",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T05:32"
      },
      {
        "id": 3,
        "title": "Diplomatic Breakthrough Achieved in Regional Peace Talks",
        "badge": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T04:09"
      },
      {
        "id": 4,
        "title": "Global Supply Chain Resilience Tested by New Maritime Logistics Rules",
        "badge": "LOGISTICS",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T02:46"
      },
      {
        "id": 5,
        "title": "Cross-Border Energy Grids Expand Across European and Asian Corridors",
        "badge": "ENERGY",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T01:23"
      },
      {
        "id": 6,
        "title": "Metropolitan Megacities Invest Heavily in Sustainable Urban Infrastructure",
        "badge": "URBAN",
        "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T00:00"
      }
    ],
    "top": {
      "leftA": {
        "articleId": "human-stories-global-alliances-shift-as-diplomatic-summits-address-security-concerns",
        "date": "2026-11-19T13:50",
        "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Geopolitics",
        "title": "Global Alliances Shift as Diplomatic Summits Address Security Concerns",
        "tag": "GEOPOLITICS"
      },
      "leftB": {
        "articleId": "human-stories-international-negotiators-reach-consensus-on-regional-trade-pacts",
        "date": "2026-11-19T12:27",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "alt": "Diplomacy",
        "title": "International Negotiators Reach Consensus on Regional Trade Pacts",
        "tag": "DIPLOMACY"
      },
      "hero": {
        "articleId": "human-stories-the-new-global-architecture-navigating-economic-shifts-and-cross-border-security",
        "date": "2026-11-19T11:04",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        "alt": "World Affairs",
        "title": "The New Global Architecture: Navigating Economic Shifts and Cross-Border Security",
        "subtitle": "An in-depth look at how international institutions and leaders are confronting complex geopolitical challenges in 2026.",
        "tag": "WORLD SPECIAL REPORT"
      },
      "rightA": {
        "articleId": "human-stories-global-markets-respond-to-multilateral-financial-coordination",
        "date": "2026-11-19T09:41",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "alt": "Economy",
        "title": "Global Markets Respond to Multilateral Financial Coordination",
        "tag": "ECONOMY"
      },
      "rightB": {
        "articleId": "human-stories-maritime-trade-routes-adapt-to-modern-logistics-protocols",
        "date": "2026-11-19T08:18",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "alt": "Supply Chain",
        "title": "Maritime Trade Routes Adapt to Modern Logistics Protocols",
        "tag": "LOGISTICS"
      }
    },
    "spotlight": {
      "articleId": "human-stories-shifting-alliances-how-modern-geopolitical-strategy-is-reshaping-international-b",
      "date": "2026-11-18T22:37",
      "tag": "GEOPOLITICS",
      "title": "Shifting Alliances: How Modern Geopolitical Strategy Is Reshaping International Borders and Trade Routes",
      "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80"
    },
    "trending": [
      {
        "articleId": "human-stories-international-maritime-corridors-face-increased-security-oversight",
        "date": "2026-11-18T21:14",
        "title": "International Maritime Corridors Face Increased Security Oversight",
        "tag": "MARITIME",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "human-stories-global-foreign-ministers-meet-to-address-regional-stability",
        "date": "2026-11-18T19:51",
        "title": "Global Foreign Ministers Meet to Address Regional Stability",
        "tag": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "human-stories-cross-border-infrastructure-investments-reach-record-highs",
        "date": "2026-11-18T18:28",
        "title": "Cross-Border Infrastructure Investments Reach Record Highs",
        "tag": "INFRASTRUCTURE",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "person": {
      "label": "ANALYST OF THE WEEK",
      "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      "alt": "Geopolitics Expert",
      "name": "Dr. Henrik Lindqvist",
      "role": "Global Affairs Analyst",
      "bio": "Specializing in transatlantic security frameworks, international trade pacts, and diplomatic strategy..."
    },
    "blocks": [
      {
        "key": "geopolitics",
        "reverse": false,
        "big": [
          {
            "articleId": "human-stories-global-summits-focus-on-long-term-stability-and-regional-security",
            "date": "2026-11-18T17:05",
            "tag": "DIPLOMACY",
            "title": "Global Summits Focus on Long-Term Stability and Regional Security",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "human-stories-cross-border-defense-frameworks-modernize-for-digital-era-threats",
            "date": "2026-11-18T15:42",
            "tag": "SECURITY",
            "title": "Cross-Border Defense Frameworks Modernize for Digital Era Threats",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "human-stories-new-bilateral-pacts-signed-in-european-capital-talks",
            "date": "2026-11-18T14:19",
            "tag": "TREATIES",
            "title": "New Bilateral Pacts Signed in European Capital Talks",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "human-stories-tariff-adjustments-impact-trans-atlantic-manufacturing-sectors",
            "date": "2026-11-18T12:56",
            "tag": "TRADE",
            "title": "Tariff Adjustments Impact Trans-Atlantic Manufacturing Sectors",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "human-stories-cross-border-pipelines-secure-alternative-supplies-for-winter",
            "date": "2026-11-18T11:33",
            "tag": "ENERGY",
            "title": "Cross-Border Pipelines Secure Alternative Supplies for Winter",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "human-stories-global-accord-sets-ambitious-benchmarks-for-carbon-reduction",
            "date": "2026-11-18T10:10",
            "tag": "CLIMATE",
            "title": "Global Accord Sets Ambitious Benchmarks for Carbon Reduction",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "human-stories-strategic-partnerships-formed-to-counter-maritime-piracy",
            "date": "2026-11-18T08:47",
            "tag": "ALLIANCES",
            "title": "Strategic Partnerships Formed to Counter Maritime Piracy",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "human-stories-inflation-trends-diverge-across-major-global-economies",
            "date": "2026-11-18T07:24",
            "tag": "ECONOMY",
            "title": "Inflation Trends Diverge Across Major Global Economies",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "human-stories-g20-ministers-outline-priorities-for-financial-resilience",
            "date": "2026-11-18T06:01",
            "tag": "LEADERSHIP",
            "title": "G20 Ministers Outline Priorities for Financial Resilience",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "human-stories-immigration-frameworks-revised-across-western-nations",
            "date": "2026-11-18T04:38",
            "tag": "POLICY",
            "title": "Immigration Frameworks Revised Across Western Nations",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          }
        ]
      },
      {
        "key": "economy",
        "reverse": true,
        "big": [
          {
            "articleId": "human-stories-central-banks-balance-interest-rates-against-growth-projections",
            "date": "2026-11-18T03:15",
            "tag": "ECONOMY",
            "title": "Central Banks Balance Interest Rates Against Growth Projections",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "human-stories-megaprojects-connect-transcontinental-freight-and-passenger-lines",
            "date": "2026-11-18T01:52",
            "tag": "INFRASTRUCTURE",
            "title": "Megaprojects Connect Transcontinental Freight and Passenger Lines",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "human-stories-tech-stocks-stabilize-following-global-regulatory-reviews",
            "date": "2026-11-18T00:29",
            "tag": "MARKETS",
            "title": "Tech Stocks Stabilize Following Global Regulatory Reviews",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "human-stories-port-authorities-upgrade-automation-to-ease-congestion",
            "date": "2026-11-17T23:06",
            "tag": "LOGISTICS",
            "title": "Port Authorities Upgrade Automation to Ease Congestion",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "human-stories-foreign-exchange-reserves-shift-amid-diversification-push",
            "date": "2026-11-17T21:43",
            "tag": "CURRENCY",
            "title": "Foreign Exchange Reserves Shift Amid Diversification Push",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "human-stories-renewable-energy-investments-outpace-fossil-fuels-globally",
            "date": "2026-11-17T20:20",
            "tag": "ENERGY",
            "title": "Renewable Energy Investments Outpace Fossil Fuels Globally",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "human-stories-semiconductor-manufacturing-hubs-spread-across-three-continents",
            "date": "2026-11-17T18:57",
            "tag": "TECH",
            "title": "Semiconductor Manufacturing Hubs Spread Across Three Continents",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "human-stories-economic-forum-highlights-need-for-resilient-supply-chains",
            "date": "2026-11-17T17:34",
            "tag": "SUMMIT",
            "title": "Economic Forum Highlights Need for Resilient Supply Chains",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "human-stories-remote-cross-border-work-policies-standardize-globally",
            "date": "2026-11-17T16:11",
            "tag": "LABOR",
            "title": "Remote Cross-Border Work Policies Standardize Globally",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "human-stories-economists-predict-moderate-growth-heading-into-next-year",
            "date": "2026-11-17T14:48",
            "tag": "FUTURE",
            "title": "Economists Predict Moderate Growth Heading Into Next Year",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          }
        ]
      }
    ]
  },
  "movies": {
    "slug": "movies",
    "title": "Movies",
    "description": "Movie news, reviews and box office coverage from The Vexia.",
    "footerName": "Movies Group",
    "videos": [
      {
        "id": 1,
        "title": "Global Climate Summit Reaches Historic Agreement on Emission Targets",
        "badge": "CLIMATE",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T06:55"
      },
      {
        "id": 2,
        "title": "International Trade Negotiations Shift Dynamics in Trans-Atlantic Markets",
        "badge": "TRADE",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T05:32"
      },
      {
        "id": 3,
        "title": "Diplomatic Breakthrough Achieved in Regional Peace Talks",
        "badge": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T04:09"
      },
      {
        "id": 4,
        "title": "Global Supply Chain Resilience Tested by New Maritime Logistics Rules",
        "badge": "LOGISTICS",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T02:46"
      },
      {
        "id": 5,
        "title": "Cross-Border Energy Grids Expand Across European and Asian Corridors",
        "badge": "ENERGY",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T01:23"
      },
      {
        "id": 6,
        "title": "Metropolitan Megacities Invest Heavily in Sustainable Urban Infrastructure",
        "badge": "URBAN",
        "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T00:00"
      }
    ],
    "top": {
      "leftA": {
        "articleId": "movies-global-alliances-shift-as-diplomatic-summits-address-security-concerns",
        "date": "2026-11-19T13:50",
        "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Geopolitics",
        "title": "Global Alliances Shift as Diplomatic Summits Address Security Concerns",
        "tag": "GEOPOLITICS"
      },
      "leftB": {
        "articleId": "movies-international-negotiators-reach-consensus-on-regional-trade-pacts",
        "date": "2026-11-19T12:27",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "alt": "Diplomacy",
        "title": "International Negotiators Reach Consensus on Regional Trade Pacts",
        "tag": "DIPLOMACY"
      },
      "hero": {
        "articleId": "movies-the-new-global-architecture-navigating-economic-shifts-and-cross-border-security",
        "date": "2026-11-19T11:04",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        "alt": "World Affairs",
        "title": "The New Global Architecture: Navigating Economic Shifts and Cross-Border Security",
        "subtitle": "An in-depth look at how international institutions and leaders are confronting complex geopolitical challenges in 2026.",
        "tag": "WORLD SPECIAL REPORT"
      },
      "rightA": {
        "articleId": "movies-global-markets-respond-to-multilateral-financial-coordination",
        "date": "2026-11-19T09:41",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "alt": "Economy",
        "title": "Global Markets Respond to Multilateral Financial Coordination",
        "tag": "ECONOMY"
      },
      "rightB": {
        "articleId": "movies-maritime-trade-routes-adapt-to-modern-logistics-protocols",
        "date": "2026-11-19T08:18",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "alt": "Supply Chain",
        "title": "Maritime Trade Routes Adapt to Modern Logistics Protocols",
        "tag": "LOGISTICS"
      }
    },
    "spotlight": {
      "articleId": "movies-shifting-alliances-how-modern-geopolitical-strategy-is-reshaping-international-b",
      "date": "2026-11-18T22:37",
      "tag": "GEOPOLITICS",
      "title": "Shifting Alliances: How Modern Geopolitical Strategy Is Reshaping International Borders and Trade Routes",
      "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80"
    },
    "trending": [
      {
        "articleId": "movies-international-maritime-corridors-face-increased-security-oversight",
        "date": "2026-11-18T21:14",
        "title": "International Maritime Corridors Face Increased Security Oversight",
        "tag": "MARITIME",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "movies-global-foreign-ministers-meet-to-address-regional-stability",
        "date": "2026-11-18T19:51",
        "title": "Global Foreign Ministers Meet to Address Regional Stability",
        "tag": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "movies-cross-border-infrastructure-investments-reach-record-highs",
        "date": "2026-11-18T18:28",
        "title": "Cross-Border Infrastructure Investments Reach Record Highs",
        "tag": "INFRASTRUCTURE",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "person": {
      "label": "ANALYST OF THE WEEK",
      "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      "alt": "Geopolitics Expert",
      "name": "Dr. Henrik Lindqvist",
      "role": "Global Affairs Analyst",
      "bio": "Specializing in transatlantic security frameworks, international trade pacts, and diplomatic strategy..."
    },
    "blocks": [
      {
        "key": "geopolitics",
        "reverse": false,
        "big": [
          {
            "articleId": "movies-global-summits-focus-on-long-term-stability-and-regional-security",
            "date": "2026-11-18T17:05",
            "tag": "DIPLOMACY",
            "title": "Global Summits Focus on Long-Term Stability and Regional Security",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "movies-cross-border-defense-frameworks-modernize-for-digital-era-threats",
            "date": "2026-11-18T15:42",
            "tag": "SECURITY",
            "title": "Cross-Border Defense Frameworks Modernize for Digital Era Threats",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "movies-new-bilateral-pacts-signed-in-european-capital-talks",
            "date": "2026-11-18T14:19",
            "tag": "TREATIES",
            "title": "New Bilateral Pacts Signed in European Capital Talks",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "movies-tariff-adjustments-impact-trans-atlantic-manufacturing-sectors",
            "date": "2026-11-18T12:56",
            "tag": "TRADE",
            "title": "Tariff Adjustments Impact Trans-Atlantic Manufacturing Sectors",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "movies-cross-border-pipelines-secure-alternative-supplies-for-winter",
            "date": "2026-11-18T11:33",
            "tag": "ENERGY",
            "title": "Cross-Border Pipelines Secure Alternative Supplies for Winter",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "movies-global-accord-sets-ambitious-benchmarks-for-carbon-reduction",
            "date": "2026-11-18T10:10",
            "tag": "CLIMATE",
            "title": "Global Accord Sets Ambitious Benchmarks for Carbon Reduction",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "movies-strategic-partnerships-formed-to-counter-maritime-piracy",
            "date": "2026-11-18T08:47",
            "tag": "ALLIANCES",
            "title": "Strategic Partnerships Formed to Counter Maritime Piracy",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "movies-inflation-trends-diverge-across-major-global-economies",
            "date": "2026-11-18T07:24",
            "tag": "ECONOMY",
            "title": "Inflation Trends Diverge Across Major Global Economies",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "movies-g20-ministers-outline-priorities-for-financial-resilience",
            "date": "2026-11-18T06:01",
            "tag": "LEADERSHIP",
            "title": "G20 Ministers Outline Priorities for Financial Resilience",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "movies-immigration-frameworks-revised-across-western-nations",
            "date": "2026-11-18T04:38",
            "tag": "POLICY",
            "title": "Immigration Frameworks Revised Across Western Nations",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          }
        ]
      },
      {
        "key": "economy",
        "reverse": true,
        "big": [
          {
            "articleId": "movies-central-banks-balance-interest-rates-against-growth-projections",
            "date": "2026-11-18T03:15",
            "tag": "ECONOMY",
            "title": "Central Banks Balance Interest Rates Against Growth Projections",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "movies-megaprojects-connect-transcontinental-freight-and-passenger-lines",
            "date": "2026-11-18T01:52",
            "tag": "INFRASTRUCTURE",
            "title": "Megaprojects Connect Transcontinental Freight and Passenger Lines",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "movies-tech-stocks-stabilize-following-global-regulatory-reviews",
            "date": "2026-11-18T00:29",
            "tag": "MARKETS",
            "title": "Tech Stocks Stabilize Following Global Regulatory Reviews",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "movies-port-authorities-upgrade-automation-to-ease-congestion",
            "date": "2026-11-17T23:06",
            "tag": "LOGISTICS",
            "title": "Port Authorities Upgrade Automation to Ease Congestion",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "movies-foreign-exchange-reserves-shift-amid-diversification-push",
            "date": "2026-11-17T21:43",
            "tag": "CURRENCY",
            "title": "Foreign Exchange Reserves Shift Amid Diversification Push",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "movies-renewable-energy-investments-outpace-fossil-fuels-globally",
            "date": "2026-11-17T20:20",
            "tag": "ENERGY",
            "title": "Renewable Energy Investments Outpace Fossil Fuels Globally",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "movies-semiconductor-manufacturing-hubs-spread-across-three-continents",
            "date": "2026-11-17T18:57",
            "tag": "TECH",
            "title": "Semiconductor Manufacturing Hubs Spread Across Three Continents",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "movies-economic-forum-highlights-need-for-resilient-supply-chains",
            "date": "2026-11-17T17:34",
            "tag": "SUMMIT",
            "title": "Economic Forum Highlights Need for Resilient Supply Chains",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "movies-remote-cross-border-work-policies-standardize-globally",
            "date": "2026-11-17T16:11",
            "tag": "LABOR",
            "title": "Remote Cross-Border Work Policies Standardize Globally",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "movies-economists-predict-moderate-growth-heading-into-next-year",
            "date": "2026-11-17T14:48",
            "tag": "FUTURE",
            "title": "Economists Predict Moderate Growth Heading Into Next Year",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          }
        ]
      }
    ]
  },
  "the-feed": {
    "slug": "the-feed",
    "title": "The Feed",
    "description": "The latest updates and trending stories from The Vexia.",
    "footerName": "The Feed Group",
    "videos": [
      {
        "id": 1,
        "title": "Global Climate Summit Reaches Historic Agreement on Emission Targets",
        "badge": "CLIMATE",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T06:55"
      },
      {
        "id": 2,
        "title": "International Trade Negotiations Shift Dynamics in Trans-Atlantic Markets",
        "badge": "TRADE",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T05:32"
      },
      {
        "id": 3,
        "title": "Diplomatic Breakthrough Achieved in Regional Peace Talks",
        "badge": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T04:09"
      },
      {
        "id": 4,
        "title": "Global Supply Chain Resilience Tested by New Maritime Logistics Rules",
        "badge": "LOGISTICS",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T02:46"
      },
      {
        "id": 5,
        "title": "Cross-Border Energy Grids Expand Across European and Asian Corridors",
        "badge": "ENERGY",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T01:23"
      },
      {
        "id": 6,
        "title": "Metropolitan Megacities Invest Heavily in Sustainable Urban Infrastructure",
        "badge": "URBAN",
        "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T00:00"
      }
    ],
    "top": {
      "leftA": {
        "articleId": "the-feed-global-alliances-shift-as-diplomatic-summits-address-security-concerns",
        "date": "2026-11-19T13:50",
        "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Geopolitics",
        "title": "Global Alliances Shift as Diplomatic Summits Address Security Concerns",
        "tag": "GEOPOLITICS"
      },
      "leftB": {
        "articleId": "the-feed-international-negotiators-reach-consensus-on-regional-trade-pacts",
        "date": "2026-11-19T12:27",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "alt": "Diplomacy",
        "title": "International Negotiators Reach Consensus on Regional Trade Pacts",
        "tag": "DIPLOMACY"
      },
      "hero": {
        "articleId": "the-feed-the-new-global-architecture-navigating-economic-shifts-and-cross-border-security",
        "date": "2026-11-19T11:04",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        "alt": "World Affairs",
        "title": "The New Global Architecture: Navigating Economic Shifts and Cross-Border Security",
        "subtitle": "An in-depth look at how international institutions and leaders are confronting complex geopolitical challenges in 2026.",
        "tag": "WORLD SPECIAL REPORT"
      },
      "rightA": {
        "articleId": "the-feed-global-markets-respond-to-multilateral-financial-coordination",
        "date": "2026-11-19T09:41",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "alt": "Economy",
        "title": "Global Markets Respond to Multilateral Financial Coordination",
        "tag": "ECONOMY"
      },
      "rightB": {
        "articleId": "the-feed-maritime-trade-routes-adapt-to-modern-logistics-protocols",
        "date": "2026-11-19T08:18",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "alt": "Supply Chain",
        "title": "Maritime Trade Routes Adapt to Modern Logistics Protocols",
        "tag": "LOGISTICS"
      }
    },
    "spotlight": {
      "articleId": "the-feed-shifting-alliances-how-modern-geopolitical-strategy-is-reshaping-international-b",
      "date": "2026-11-18T22:37",
      "tag": "GEOPOLITICS",
      "title": "Shifting Alliances: How Modern Geopolitical Strategy Is Reshaping International Borders and Trade Routes",
      "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80"
    },
    "trending": [
      {
        "articleId": "the-feed-international-maritime-corridors-face-increased-security-oversight",
        "date": "2026-11-18T21:14",
        "title": "International Maritime Corridors Face Increased Security Oversight",
        "tag": "MARITIME",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "the-feed-global-foreign-ministers-meet-to-address-regional-stability",
        "date": "2026-11-18T19:51",
        "title": "Global Foreign Ministers Meet to Address Regional Stability",
        "tag": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "the-feed-cross-border-infrastructure-investments-reach-record-highs",
        "date": "2026-11-18T18:28",
        "title": "Cross-Border Infrastructure Investments Reach Record Highs",
        "tag": "INFRASTRUCTURE",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "person": {
      "label": "ANALYST OF THE WEEK",
      "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      "alt": "Geopolitics Expert",
      "name": "Dr. Henrik Lindqvist",
      "role": "Global Affairs Analyst",
      "bio": "Specializing in transatlantic security frameworks, international trade pacts, and diplomatic strategy..."
    },
    "blocks": [
      {
        "key": "geopolitics",
        "reverse": false,
        "big": [
          {
            "articleId": "the-feed-global-summits-focus-on-long-term-stability-and-regional-security",
            "date": "2026-11-18T17:05",
            "tag": "DIPLOMACY",
            "title": "Global Summits Focus on Long-Term Stability and Regional Security",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "the-feed-cross-border-defense-frameworks-modernize-for-digital-era-threats",
            "date": "2026-11-18T15:42",
            "tag": "SECURITY",
            "title": "Cross-Border Defense Frameworks Modernize for Digital Era Threats",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "the-feed-new-bilateral-pacts-signed-in-european-capital-talks",
            "date": "2026-11-18T14:19",
            "tag": "TREATIES",
            "title": "New Bilateral Pacts Signed in European Capital Talks",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "the-feed-tariff-adjustments-impact-trans-atlantic-manufacturing-sectors",
            "date": "2026-11-18T12:56",
            "tag": "TRADE",
            "title": "Tariff Adjustments Impact Trans-Atlantic Manufacturing Sectors",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "the-feed-cross-border-pipelines-secure-alternative-supplies-for-winter",
            "date": "2026-11-18T11:33",
            "tag": "ENERGY",
            "title": "Cross-Border Pipelines Secure Alternative Supplies for Winter",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "the-feed-global-accord-sets-ambitious-benchmarks-for-carbon-reduction",
            "date": "2026-11-18T10:10",
            "tag": "CLIMATE",
            "title": "Global Accord Sets Ambitious Benchmarks for Carbon Reduction",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "the-feed-strategic-partnerships-formed-to-counter-maritime-piracy",
            "date": "2026-11-18T08:47",
            "tag": "ALLIANCES",
            "title": "Strategic Partnerships Formed to Counter Maritime Piracy",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "the-feed-inflation-trends-diverge-across-major-global-economies",
            "date": "2026-11-18T07:24",
            "tag": "ECONOMY",
            "title": "Inflation Trends Diverge Across Major Global Economies",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "the-feed-g20-ministers-outline-priorities-for-financial-resilience",
            "date": "2026-11-18T06:01",
            "tag": "LEADERSHIP",
            "title": "G20 Ministers Outline Priorities for Financial Resilience",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "the-feed-immigration-frameworks-revised-across-western-nations",
            "date": "2026-11-18T04:38",
            "tag": "POLICY",
            "title": "Immigration Frameworks Revised Across Western Nations",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          }
        ]
      },
      {
        "key": "economy",
        "reverse": true,
        "big": [
          {
            "articleId": "the-feed-central-banks-balance-interest-rates-against-growth-projections",
            "date": "2026-11-18T03:15",
            "tag": "ECONOMY",
            "title": "Central Banks Balance Interest Rates Against Growth Projections",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "the-feed-megaprojects-connect-transcontinental-freight-and-passenger-lines",
            "date": "2026-11-18T01:52",
            "tag": "INFRASTRUCTURE",
            "title": "Megaprojects Connect Transcontinental Freight and Passenger Lines",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "the-feed-tech-stocks-stabilize-following-global-regulatory-reviews",
            "date": "2026-11-18T00:29",
            "tag": "MARKETS",
            "title": "Tech Stocks Stabilize Following Global Regulatory Reviews",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "the-feed-port-authorities-upgrade-automation-to-ease-congestion",
            "date": "2026-11-17T23:06",
            "tag": "LOGISTICS",
            "title": "Port Authorities Upgrade Automation to Ease Congestion",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "the-feed-foreign-exchange-reserves-shift-amid-diversification-push",
            "date": "2026-11-17T21:43",
            "tag": "CURRENCY",
            "title": "Foreign Exchange Reserves Shift Amid Diversification Push",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "the-feed-renewable-energy-investments-outpace-fossil-fuels-globally",
            "date": "2026-11-17T20:20",
            "tag": "ENERGY",
            "title": "Renewable Energy Investments Outpace Fossil Fuels Globally",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "the-feed-semiconductor-manufacturing-hubs-spread-across-three-continents",
            "date": "2026-11-17T18:57",
            "tag": "TECH",
            "title": "Semiconductor Manufacturing Hubs Spread Across Three Continents",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "the-feed-economic-forum-highlights-need-for-resilient-supply-chains",
            "date": "2026-11-17T17:34",
            "tag": "SUMMIT",
            "title": "Economic Forum Highlights Need for Resilient Supply Chains",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "the-feed-remote-cross-border-work-policies-standardize-globally",
            "date": "2026-11-17T16:11",
            "tag": "LABOR",
            "title": "Remote Cross-Border Work Policies Standardize Globally",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "the-feed-economists-predict-moderate-growth-heading-into-next-year",
            "date": "2026-11-17T14:48",
            "tag": "FUTURE",
            "title": "Economists Predict Moderate Growth Heading Into Next Year",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          }
        ]
      }
    ]
  },
  "popular": {
    "slug": "popular",
    "title": "Popular",
    "description": "The most popular and most-read stories right now on The Vexia.",
    "footerName": "Popular Group",
    "videos": [
      {
        "id": 1,
        "title": "Global Climate Summit Reaches Historic Agreement on Emission Targets",
        "badge": "CLIMATE",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T06:55"
      },
      {
        "id": 2,
        "title": "International Trade Negotiations Shift Dynamics in Trans-Atlantic Markets",
        "badge": "TRADE",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T05:32"
      },
      {
        "id": 3,
        "title": "Diplomatic Breakthrough Achieved in Regional Peace Talks",
        "badge": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T04:09"
      },
      {
        "id": 4,
        "title": "Global Supply Chain Resilience Tested by New Maritime Logistics Rules",
        "badge": "LOGISTICS",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T02:46"
      },
      {
        "id": 5,
        "title": "Cross-Border Energy Grids Expand Across European and Asian Corridors",
        "badge": "ENERGY",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T01:23"
      },
      {
        "id": 6,
        "title": "Metropolitan Megacities Invest Heavily in Sustainable Urban Infrastructure",
        "badge": "URBAN",
        "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T00:00"
      }
    ],
    "top": {
      "leftA": {
        "articleId": "popular-global-alliances-shift-as-diplomatic-summits-address-security-concerns",
        "date": "2026-11-19T13:50",
        "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Geopolitics",
        "title": "Global Alliances Shift as Diplomatic Summits Address Security Concerns",
        "tag": "GEOPOLITICS"
      },
      "leftB": {
        "articleId": "popular-international-negotiators-reach-consensus-on-regional-trade-pacts",
        "date": "2026-11-19T12:27",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "alt": "Diplomacy",
        "title": "International Negotiators Reach Consensus on Regional Trade Pacts",
        "tag": "DIPLOMACY"
      },
      "hero": {
        "articleId": "popular-the-new-global-architecture-navigating-economic-shifts-and-cross-border-security",
        "date": "2026-11-19T11:04",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        "alt": "World Affairs",
        "title": "The New Global Architecture: Navigating Economic Shifts and Cross-Border Security",
        "subtitle": "An in-depth look at how international institutions and leaders are confronting complex geopolitical challenges in 2026.",
        "tag": "WORLD SPECIAL REPORT"
      },
      "rightA": {
        "articleId": "popular-global-markets-respond-to-multilateral-financial-coordination",
        "date": "2026-11-19T09:41",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "alt": "Economy",
        "title": "Global Markets Respond to Multilateral Financial Coordination",
        "tag": "ECONOMY"
      },
      "rightB": {
        "articleId": "popular-maritime-trade-routes-adapt-to-modern-logistics-protocols",
        "date": "2026-11-19T08:18",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "alt": "Supply Chain",
        "title": "Maritime Trade Routes Adapt to Modern Logistics Protocols",
        "tag": "LOGISTICS"
      }
    },
    "spotlight": {
      "articleId": "popular-shifting-alliances-how-modern-geopolitical-strategy-is-reshaping-international-b",
      "date": "2026-11-18T22:37",
      "tag": "GEOPOLITICS",
      "title": "Shifting Alliances: How Modern Geopolitical Strategy Is Reshaping International Borders and Trade Routes",
      "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80"
    },
    "trending": [
      {
        "articleId": "popular-international-maritime-corridors-face-increased-security-oversight",
        "date": "2026-11-18T21:14",
        "title": "International Maritime Corridors Face Increased Security Oversight",
        "tag": "MARITIME",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "popular-global-foreign-ministers-meet-to-address-regional-stability",
        "date": "2026-11-18T19:51",
        "title": "Global Foreign Ministers Meet to Address Regional Stability",
        "tag": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "popular-cross-border-infrastructure-investments-reach-record-highs",
        "date": "2026-11-18T18:28",
        "title": "Cross-Border Infrastructure Investments Reach Record Highs",
        "tag": "INFRASTRUCTURE",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "person": {
      "label": "ANALYST OF THE WEEK",
      "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      "alt": "Geopolitics Expert",
      "name": "Dr. Henrik Lindqvist",
      "role": "Global Affairs Analyst",
      "bio": "Specializing in transatlantic security frameworks, international trade pacts, and diplomatic strategy..."
    },
    "blocks": [
      {
        "key": "geopolitics",
        "reverse": false,
        "big": [
          {
            "articleId": "popular-global-summits-focus-on-long-term-stability-and-regional-security",
            "date": "2026-11-18T17:05",
            "tag": "DIPLOMACY",
            "title": "Global Summits Focus on Long-Term Stability and Regional Security",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "popular-cross-border-defense-frameworks-modernize-for-digital-era-threats",
            "date": "2026-11-18T15:42",
            "tag": "SECURITY",
            "title": "Cross-Border Defense Frameworks Modernize for Digital Era Threats",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "popular-new-bilateral-pacts-signed-in-european-capital-talks",
            "date": "2026-11-18T14:19",
            "tag": "TREATIES",
            "title": "New Bilateral Pacts Signed in European Capital Talks",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "popular-tariff-adjustments-impact-trans-atlantic-manufacturing-sectors",
            "date": "2026-11-18T12:56",
            "tag": "TRADE",
            "title": "Tariff Adjustments Impact Trans-Atlantic Manufacturing Sectors",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "popular-cross-border-pipelines-secure-alternative-supplies-for-winter",
            "date": "2026-11-18T11:33",
            "tag": "ENERGY",
            "title": "Cross-Border Pipelines Secure Alternative Supplies for Winter",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "popular-global-accord-sets-ambitious-benchmarks-for-carbon-reduction",
            "date": "2026-11-18T10:10",
            "tag": "CLIMATE",
            "title": "Global Accord Sets Ambitious Benchmarks for Carbon Reduction",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "popular-strategic-partnerships-formed-to-counter-maritime-piracy",
            "date": "2026-11-18T08:47",
            "tag": "ALLIANCES",
            "title": "Strategic Partnerships Formed to Counter Maritime Piracy",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "popular-inflation-trends-diverge-across-major-global-economies",
            "date": "2026-11-18T07:24",
            "tag": "ECONOMY",
            "title": "Inflation Trends Diverge Across Major Global Economies",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "popular-g20-ministers-outline-priorities-for-financial-resilience",
            "date": "2026-11-18T06:01",
            "tag": "LEADERSHIP",
            "title": "G20 Ministers Outline Priorities for Financial Resilience",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "popular-immigration-frameworks-revised-across-western-nations",
            "date": "2026-11-18T04:38",
            "tag": "POLICY",
            "title": "Immigration Frameworks Revised Across Western Nations",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          }
        ]
      },
      {
        "key": "economy",
        "reverse": true,
        "big": [
          {
            "articleId": "popular-central-banks-balance-interest-rates-against-growth-projections",
            "date": "2026-11-18T03:15",
            "tag": "ECONOMY",
            "title": "Central Banks Balance Interest Rates Against Growth Projections",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "popular-megaprojects-connect-transcontinental-freight-and-passenger-lines",
            "date": "2026-11-18T01:52",
            "tag": "INFRASTRUCTURE",
            "title": "Megaprojects Connect Transcontinental Freight and Passenger Lines",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "popular-tech-stocks-stabilize-following-global-regulatory-reviews",
            "date": "2026-11-18T00:29",
            "tag": "MARKETS",
            "title": "Tech Stocks Stabilize Following Global Regulatory Reviews",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "popular-port-authorities-upgrade-automation-to-ease-congestion",
            "date": "2026-11-17T23:06",
            "tag": "LOGISTICS",
            "title": "Port Authorities Upgrade Automation to Ease Congestion",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "popular-foreign-exchange-reserves-shift-amid-diversification-push",
            "date": "2026-11-17T21:43",
            "tag": "CURRENCY",
            "title": "Foreign Exchange Reserves Shift Amid Diversification Push",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "popular-renewable-energy-investments-outpace-fossil-fuels-globally",
            "date": "2026-11-17T20:20",
            "tag": "ENERGY",
            "title": "Renewable Energy Investments Outpace Fossil Fuels Globally",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "popular-semiconductor-manufacturing-hubs-spread-across-three-continents",
            "date": "2026-11-17T18:57",
            "tag": "TECH",
            "title": "Semiconductor Manufacturing Hubs Spread Across Three Continents",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "popular-economic-forum-highlights-need-for-resilient-supply-chains",
            "date": "2026-11-17T17:34",
            "tag": "SUMMIT",
            "title": "Economic Forum Highlights Need for Resilient Supply Chains",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "popular-remote-cross-border-work-policies-standardize-globally",
            "date": "2026-11-17T16:11",
            "tag": "LABOR",
            "title": "Remote Cross-Border Work Policies Standardize Globally",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "popular-economists-predict-moderate-growth-heading-into-next-year",
            "date": "2026-11-17T14:48",
            "tag": "FUTURE",
            "title": "Economists Predict Moderate Growth Heading Into Next Year",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          }
        ]
      }
    ]
  },
  "politics": {
    "slug": "popular",
    "title": "Popular",
    "description": "The most popular and most-read stories right now on The Vexia.",
    "footerName": "Popular Group",
    "videos": [
      {
        "id": 1,
        "title": "Global Climate Summit Reaches Historic Agreement on Emission Targets",
        "badge": "CLIMATE",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T06:55"
      },
      {
        "id": 2,
        "title": "International Trade Negotiations Shift Dynamics in Trans-Atlantic Markets",
        "badge": "TRADE",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T05:32"
      },
      {
        "id": 3,
        "title": "Diplomatic Breakthrough Achieved in Regional Peace Talks",
        "badge": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T04:09"
      },
      {
        "id": 4,
        "title": "Global Supply Chain Resilience Tested by New Maritime Logistics Rules",
        "badge": "LOGISTICS",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T02:46"
      },
      {
        "id": 5,
        "title": "Cross-Border Energy Grids Expand Across European and Asian Corridors",
        "badge": "ENERGY",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T01:23"
      },
      {
        "id": 6,
        "title": "Metropolitan Megacities Invest Heavily in Sustainable Urban Infrastructure",
        "badge": "URBAN",
        "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T00:00"
      }
    ],
    "top": {
      "leftA": {
        "articleId": "politics-global-alliances-shift-as-diplomatic-summits-address-security-concerns",
        "date": "2026-11-19T13:50",
        "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Geopolitics",
        "title": "Global Alliances Shift as Diplomatic Summits Address Security Concerns",
        "tag": "GEOPOLITICS"
      },
      "leftB": {
        "articleId": "politics-international-negotiators-reach-consensus-on-regional-trade-pacts",
        "date": "2026-11-19T12:27",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "alt": "Diplomacy",
        "title": "International Negotiators Reach Consensus on Regional Trade Pacts",
        "tag": "DIPLOMACY"
      },
      "hero": {
        "articleId": "politics-the-new-global-architecture-navigating-economic-shifts-and-cross-border-security",
        "date": "2026-11-19T11:04",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        "alt": "World Affairs",
        "title": "The New Global Architecture: Navigating Economic Shifts and Cross-Border Security",
        "subtitle": "An in-depth look at how international institutions and leaders are confronting complex geopolitical challenges in 2026.",
        "tag": "WORLD SPECIAL REPORT"
      },
      "rightA": {
        "articleId": "politics-global-markets-respond-to-multilateral-financial-coordination",
        "date": "2026-11-19T09:41",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "alt": "Economy",
        "title": "Global Markets Respond to Multilateral Financial Coordination",
        "tag": "ECONOMY"
      },
      "rightB": {
        "articleId": "politics-maritime-trade-routes-adapt-to-modern-logistics-protocols",
        "date": "2026-11-19T08:18",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "alt": "Supply Chain",
        "title": "Maritime Trade Routes Adapt to Modern Logistics Protocols",
        "tag": "LOGISTICS"
      }
    },
    "spotlight": {
      "articleId": "politics-shifting-alliances-how-modern-geopolitical-strategy-is-reshaping-international-b",
      "date": "2026-11-18T22:37",
      "tag": "GEOPOLITICS",
      "title": "Shifting Alliances: How Modern Geopolitical Strategy Is Reshaping International Borders and Trade Routes",
      "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80"
    },
    "trending": [
      {
        "articleId": "politics-international-maritime-corridors-face-increased-security-oversight",
        "date": "2026-11-18T21:14",
        "title": "International Maritime Corridors Face Increased Security Oversight",
        "tag": "MARITIME",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "politics-global-foreign-ministers-meet-to-address-regional-stability",
        "date": "2026-11-18T19:51",
        "title": "Global Foreign Ministers Meet to Address Regional Stability",
        "tag": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "politics-cross-border-infrastructure-investments-reach-record-highs",
        "date": "2026-11-18T18:28",
        "title": "Cross-Border Infrastructure Investments Reach Record Highs",
        "tag": "INFRASTRUCTURE",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "person": {
      "label": "ANALYST OF THE WEEK",
      "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      "alt": "Geopolitics Expert",
      "name": "Dr. Henrik Lindqvist",
      "role": "Global Affairs Analyst",
      "bio": "Specializing in transatlantic security frameworks, international trade pacts, and diplomatic strategy..."
    },
    "blocks": [
      {
        "key": "geopolitics",
        "reverse": false,
        "big": [
          {
            "articleId": "politics-global-summits-focus-on-long-term-stability-and-regional-security",
            "date": "2026-11-18T17:05",
            "tag": "DIPLOMACY",
            "title": "Global Summits Focus on Long-Term Stability and Regional Security",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "politics-cross-border-defense-frameworks-modernize-for-digital-era-threats",
            "date": "2026-11-18T15:42",
            "tag": "SECURITY",
            "title": "Cross-Border Defense Frameworks Modernize for Digital Era Threats",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "politics-new-bilateral-pacts-signed-in-european-capital-talks",
            "date": "2026-11-18T14:19",
            "tag": "TREATIES",
            "title": "New Bilateral Pacts Signed in European Capital Talks",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "politics-tariff-adjustments-impact-trans-atlantic-manufacturing-sectors",
            "date": "2026-11-18T12:56",
            "tag": "TRADE",
            "title": "Tariff Adjustments Impact Trans-Atlantic Manufacturing Sectors",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "politics-cross-border-pipelines-secure-alternative-supplies-for-winter",
            "date": "2026-11-18T11:33",
            "tag": "ENERGY",
            "title": "Cross-Border Pipelines Secure Alternative Supplies for Winter",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "politics-global-accord-sets-ambitious-benchmarks-for-carbon-reduction",
            "date": "2026-11-18T10:10",
            "tag": "CLIMATE",
            "title": "Global Accord Sets Ambitious Benchmarks for Carbon Reduction",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "politics-strategic-partnerships-formed-to-counter-maritime-piracy",
            "date": "2026-11-18T08:47",
            "tag": "ALLIANCES",
            "title": "Strategic Partnerships Formed to Counter Maritime Piracy",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "politics-inflation-trends-diverge-across-major-global-economies",
            "date": "2026-11-18T07:24",
            "tag": "ECONOMY",
            "title": "Inflation Trends Diverge Across Major Global Economies",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "politics-g20-ministers-outline-priorities-for-financial-resilience",
            "date": "2026-11-18T06:01",
            "tag": "LEADERSHIP",
            "title": "G20 Ministers Outline Priorities for Financial Resilience",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "politics-immigration-frameworks-revised-across-western-nations",
            "date": "2026-11-18T04:38",
            "tag": "POLICY",
            "title": "Immigration Frameworks Revised Across Western Nations",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          }
        ]
      },
      {
        "key": "economy",
        "reverse": true,
        "big": [
          {
            "articleId": "politics-central-banks-balance-interest-rates-against-growth-projections",
            "date": "2026-11-18T03:15",
            "tag": "ECONOMY",
            "title": "Central Banks Balance Interest Rates Against Growth Projections",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "politics-megaprojects-connect-transcontinental-freight-and-passenger-lines",
            "date": "2026-11-18T01:52",
            "tag": "INFRASTRUCTURE",
            "title": "Megaprojects Connect Transcontinental Freight and Passenger Lines",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "politics-tech-stocks-stabilize-following-global-regulatory-reviews",
            "date": "2026-11-18T00:29",
            "tag": "MARKETS",
            "title": "Tech Stocks Stabilize Following Global Regulatory Reviews",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "politics-port-authorities-upgrade-automation-to-ease-congestion",
            "date": "2026-11-17T23:06",
            "tag": "LOGISTICS",
            "title": "Port Authorities Upgrade Automation to Ease Congestion",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "politics-foreign-exchange-reserves-shift-amid-diversification-push",
            "date": "2026-11-17T21:43",
            "tag": "CURRENCY",
            "title": "Foreign Exchange Reserves Shift Amid Diversification Push",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "politics-renewable-energy-investments-outpace-fossil-fuels-globally",
            "date": "2026-11-17T20:20",
            "tag": "ENERGY",
            "title": "Renewable Energy Investments Outpace Fossil Fuels Globally",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "politics-semiconductor-manufacturing-hubs-spread-across-three-continents",
            "date": "2026-11-17T18:57",
            "tag": "TECH",
            "title": "Semiconductor Manufacturing Hubs Spread Across Three Continents",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "politics-economic-forum-highlights-need-for-resilient-supply-chains",
            "date": "2026-11-17T17:34",
            "tag": "SUMMIT",
            "title": "Economic Forum Highlights Need for Resilient Supply Chains",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "politics-remote-cross-border-work-policies-standardize-globally",
            "date": "2026-11-17T16:11",
            "tag": "LABOR",
            "title": "Remote Cross-Border Work Policies Standardize Globally",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "politics-economists-predict-moderate-growth-heading-into-next-year",
            "date": "2026-11-17T14:48",
            "tag": "FUTURE",
            "title": "Economists Predict Moderate Growth Heading Into Next Year",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          }
        ]
      }
    ]
  },
  "lifestyle": {
    "slug": "popular",
    "title": "Popular",
    "description": "The most popular and most-read stories right now on The Vexia.",
    "footerName": "Popular Group",
    "videos": [
      {
        "id": 1,
        "title": "Global Climate Summit Reaches Historic Agreement on Emission Targets",
        "badge": "CLIMATE",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T06:55"
      },
      {
        "id": 2,
        "title": "International Trade Negotiations Shift Dynamics in Trans-Atlantic Markets",
        "badge": "TRADE",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T05:32"
      },
      {
        "id": 3,
        "title": "Diplomatic Breakthrough Achieved in Regional Peace Talks",
        "badge": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T04:09"
      },
      {
        "id": 4,
        "title": "Global Supply Chain Resilience Tested by New Maritime Logistics Rules",
        "badge": "LOGISTICS",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T02:46"
      },
      {
        "id": 5,
        "title": "Cross-Border Energy Grids Expand Across European and Asian Corridors",
        "badge": "ENERGY",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T01:23"
      },
      {
        "id": 6,
        "title": "Metropolitan Megacities Invest Heavily in Sustainable Urban Infrastructure",
        "badge": "URBAN",
        "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T00:00"
      }
    ],
    "top": {
      "leftA": {
        "articleId": "lifestyle-global-alliances-shift-as-diplomatic-summits-address-security-concerns",
        "date": "2026-11-19T13:50",
        "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Geopolitics",
        "title": "Global Alliances Shift as Diplomatic Summits Address Security Concerns",
        "tag": "GEOPOLITICS"
      },
      "leftB": {
        "articleId": "lifestyle-international-negotiators-reach-consensus-on-regional-trade-pacts",
        "date": "2026-11-19T12:27",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "alt": "Diplomacy",
        "title": "International Negotiators Reach Consensus on Regional Trade Pacts",
        "tag": "DIPLOMACY"
      },
      "hero": {
        "articleId": "lifestyle-the-new-global-architecture-navigating-economic-shifts-and-cross-border-security",
        "date": "2026-11-19T11:04",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        "alt": "World Affairs",
        "title": "The New Global Architecture: Navigating Economic Shifts and Cross-Border Security",
        "subtitle": "An in-depth look at how international institutions and leaders are confronting complex geopolitical challenges in 2026.",
        "tag": "WORLD SPECIAL REPORT"
      },
      "rightA": {
        "articleId": "lifestyle-global-markets-respond-to-multilateral-financial-coordination",
        "date": "2026-11-19T09:41",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "alt": "Economy",
        "title": "Global Markets Respond to Multilateral Financial Coordination",
        "tag": "ECONOMY"
      },
      "rightB": {
        "articleId": "lifestyle-maritime-trade-routes-adapt-to-modern-logistics-protocols",
        "date": "2026-11-19T08:18",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "alt": "Supply Chain",
        "title": "Maritime Trade Routes Adapt to Modern Logistics Protocols",
        "tag": "LOGISTICS"
      }
    },
    "spotlight": {
      "articleId": "lifestyle-shifting-alliances-how-modern-geopolitical-strategy-is-reshaping-international-b",
      "date": "2026-11-18T22:37",
      "tag": "GEOPOLITICS",
      "title": "Shifting Alliances: How Modern Geopolitical Strategy Is Reshaping International Borders and Trade Routes",
      "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80"
    },
    "trending": [
      {
        "articleId": "lifestyle-international-maritime-corridors-face-increased-security-oversight",
        "date": "2026-11-18T21:14",
        "title": "International Maritime Corridors Face Increased Security Oversight",
        "tag": "MARITIME",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "lifestyle-global-foreign-ministers-meet-to-address-regional-stability",
        "date": "2026-11-18T19:51",
        "title": "Global Foreign Ministers Meet to Address Regional Stability",
        "tag": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "lifestyle-cross-border-infrastructure-investments-reach-record-highs",
        "date": "2026-11-18T18:28",
        "title": "Cross-Border Infrastructure Investments Reach Record Highs",
        "tag": "INFRASTRUCTURE",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "person": {
      "label": "ANALYST OF THE WEEK",
      "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      "alt": "Geopolitics Expert",
      "name": "Dr. Henrik Lindqvist",
      "role": "Global Affairs Analyst",
      "bio": "Specializing in transatlantic security frameworks, international trade pacts, and diplomatic strategy..."
    },
    "blocks": [
      {
        "key": "geopolitics",
        "reverse": false,
        "big": [
          {
            "articleId": "lifestyle-global-summits-focus-on-long-term-stability-and-regional-security",
            "date": "2026-11-18T17:05",
            "tag": "DIPLOMACY",
            "title": "Global Summits Focus on Long-Term Stability and Regional Security",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "lifestyle-cross-border-defense-frameworks-modernize-for-digital-era-threats",
            "date": "2026-11-18T15:42",
            "tag": "SECURITY",
            "title": "Cross-Border Defense Frameworks Modernize for Digital Era Threats",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "lifestyle-new-bilateral-pacts-signed-in-european-capital-talks",
            "date": "2026-11-18T14:19",
            "tag": "TREATIES",
            "title": "New Bilateral Pacts Signed in European Capital Talks",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "lifestyle-tariff-adjustments-impact-trans-atlantic-manufacturing-sectors",
            "date": "2026-11-18T12:56",
            "tag": "TRADE",
            "title": "Tariff Adjustments Impact Trans-Atlantic Manufacturing Sectors",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "lifestyle-cross-border-pipelines-secure-alternative-supplies-for-winter",
            "date": "2026-11-18T11:33",
            "tag": "ENERGY",
            "title": "Cross-Border Pipelines Secure Alternative Supplies for Winter",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "lifestyle-global-accord-sets-ambitious-benchmarks-for-carbon-reduction",
            "date": "2026-11-18T10:10",
            "tag": "CLIMATE",
            "title": "Global Accord Sets Ambitious Benchmarks for Carbon Reduction",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "lifestyle-strategic-partnerships-formed-to-counter-maritime-piracy",
            "date": "2026-11-18T08:47",
            "tag": "ALLIANCES",
            "title": "Strategic Partnerships Formed to Counter Maritime Piracy",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "lifestyle-inflation-trends-diverge-across-major-global-economies",
            "date": "2026-11-18T07:24",
            "tag": "ECONOMY",
            "title": "Inflation Trends Diverge Across Major Global Economies",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "lifestyle-g20-ministers-outline-priorities-for-financial-resilience",
            "date": "2026-11-18T06:01",
            "tag": "LEADERSHIP",
            "title": "G20 Ministers Outline Priorities for Financial Resilience",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "lifestyle-immigration-frameworks-revised-across-western-nations",
            "date": "2026-11-18T04:38",
            "tag": "POLICY",
            "title": "Immigration Frameworks Revised Across Western Nations",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          }
        ]
      },
      {
        "key": "economy",
        "reverse": true,
        "big": [
          {
            "articleId": "lifestyle-central-banks-balance-interest-rates-against-growth-projections",
            "date": "2026-11-18T03:15",
            "tag": "ECONOMY",
            "title": "Central Banks Balance Interest Rates Against Growth Projections",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "lifestyle-megaprojects-connect-transcontinental-freight-and-passenger-lines",
            "date": "2026-11-18T01:52",
            "tag": "INFRASTRUCTURE",
            "title": "Megaprojects Connect Transcontinental Freight and Passenger Lines",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "lifestyle-tech-stocks-stabilize-following-global-regulatory-reviews",
            "date": "2026-11-18T00:29",
            "tag": "MARKETS",
            "title": "Tech Stocks Stabilize Following Global Regulatory Reviews",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "lifestyle-port-authorities-upgrade-automation-to-ease-congestion",
            "date": "2026-11-17T23:06",
            "tag": "LOGISTICS",
            "title": "Port Authorities Upgrade Automation to Ease Congestion",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "lifestyle-foreign-exchange-reserves-shift-amid-diversification-push",
            "date": "2026-11-17T21:43",
            "tag": "CURRENCY",
            "title": "Foreign Exchange Reserves Shift Amid Diversification Push",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "lifestyle-renewable-energy-investments-outpace-fossil-fuels-globally",
            "date": "2026-11-17T20:20",
            "tag": "ENERGY",
            "title": "Renewable Energy Investments Outpace Fossil Fuels Globally",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "lifestyle-semiconductor-manufacturing-hubs-spread-across-three-continents",
            "date": "2026-11-17T18:57",
            "tag": "TECH",
            "title": "Semiconductor Manufacturing Hubs Spread Across Three Continents",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "lifestyle-economic-forum-highlights-need-for-resilient-supply-chains",
            "date": "2026-11-17T17:34",
            "tag": "SUMMIT",
            "title": "Economic Forum Highlights Need for Resilient Supply Chains",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "lifestyle-remote-cross-border-work-policies-standardize-globally",
            "date": "2026-11-17T16:11",
            "tag": "LABOR",
            "title": "Remote Cross-Border Work Policies Standardize Globally",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "lifestyle-economists-predict-moderate-growth-heading-into-next-year",
            "date": "2026-11-17T14:48",
            "tag": "FUTURE",
            "title": "Economists Predict Moderate Growth Heading Into Next Year",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          }
        ]
      }
    ]
  },
  "art-culture": {
    "slug": "popular",
    "title": "Popular",
    "description": "The most popular and most-read stories right now on The Vexia.",
    "footerName": "Popular Group",
    "videos": [
      {
        "id": 1,
        "title": "Global Climate Summit Reaches Historic Agreement on Emission Targets",
        "badge": "CLIMATE",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T06:55"
      },
      {
        "id": 2,
        "title": "International Trade Negotiations Shift Dynamics in Trans-Atlantic Markets",
        "badge": "TRADE",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T05:32"
      },
      {
        "id": 3,
        "title": "Diplomatic Breakthrough Achieved in Regional Peace Talks",
        "badge": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T04:09"
      },
      {
        "id": 4,
        "title": "Global Supply Chain Resilience Tested by New Maritime Logistics Rules",
        "badge": "LOGISTICS",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T02:46"
      },
      {
        "id": 5,
        "title": "Cross-Border Energy Grids Expand Across European and Asian Corridors",
        "badge": "ENERGY",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T01:23"
      },
      {
        "id": 6,
        "title": "Metropolitan Megacities Invest Heavily in Sustainable Urban Infrastructure",
        "badge": "URBAN",
        "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T00:00"
      }
    ],
    "top": {
      "leftA": {
        "articleId": "art-culture-global-alliances-shift-as-diplomatic-summits-address-security-concerns",
        "date": "2026-11-19T13:50",
        "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Geopolitics",
        "title": "Global Alliances Shift as Diplomatic Summits Address Security Concerns",
        "tag": "GEOPOLITICS"
      },
      "leftB": {
        "articleId": "art-culture-international-negotiators-reach-consensus-on-regional-trade-pacts",
        "date": "2026-11-19T12:27",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "alt": "Diplomacy",
        "title": "International Negotiators Reach Consensus on Regional Trade Pacts",
        "tag": "DIPLOMACY"
      },
      "hero": {
        "articleId": "art-culture-the-new-global-architecture-navigating-economic-shifts-and-cross-border-security",
        "date": "2026-11-19T11:04",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        "alt": "World Affairs",
        "title": "The New Global Architecture: Navigating Economic Shifts and Cross-Border Security",
        "subtitle": "An in-depth look at how international institutions and leaders are confronting complex geopolitical challenges in 2026.",
        "tag": "WORLD SPECIAL REPORT"
      },
      "rightA": {
        "articleId": "art-culture-global-markets-respond-to-multilateral-financial-coordination",
        "date": "2026-11-19T09:41",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "alt": "Economy",
        "title": "Global Markets Respond to Multilateral Financial Coordination",
        "tag": "ECONOMY"
      },
      "rightB": {
        "articleId": "art-culture-maritime-trade-routes-adapt-to-modern-logistics-protocols",
        "date": "2026-11-19T08:18",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "alt": "Supply Chain",
        "title": "Maritime Trade Routes Adapt to Modern Logistics Protocols",
        "tag": "LOGISTICS"
      }
    },
    "spotlight": {
      "articleId": "art-culture-shifting-alliances-how-modern-geopolitical-strategy-is-reshaping-international-b",
      "date": "2026-11-18T22:37",
      "tag": "GEOPOLITICS",
      "title": "Shifting Alliances: How Modern Geopolitical Strategy Is Reshaping International Borders and Trade Routes",
      "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80"
    },
    "trending": [
      {
        "articleId": "art-culture-international-maritime-corridors-face-increased-security-oversight",
        "date": "2026-11-18T21:14",
        "title": "International Maritime Corridors Face Increased Security Oversight",
        "tag": "MARITIME",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "art-culture-global-foreign-ministers-meet-to-address-regional-stability",
        "date": "2026-11-18T19:51",
        "title": "Global Foreign Ministers Meet to Address Regional Stability",
        "tag": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "art-culture-cross-border-infrastructure-investments-reach-record-highs",
        "date": "2026-11-18T18:28",
        "title": "Cross-Border Infrastructure Investments Reach Record Highs",
        "tag": "INFRASTRUCTURE",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "person": {
      "label": "ANALYST OF THE WEEK",
      "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      "alt": "Geopolitics Expert",
      "name": "Dr. Henrik Lindqvist",
      "role": "Global Affairs Analyst",
      "bio": "Specializing in transatlantic security frameworks, international trade pacts, and diplomatic strategy..."
    },
    "blocks": [
      {
        "key": "geopolitics",
        "reverse": false,
        "big": [
          {
            "articleId": "art-culture-global-summits-focus-on-long-term-stability-and-regional-security",
            "date": "2026-11-18T17:05",
            "tag": "DIPLOMACY",
            "title": "Global Summits Focus on Long-Term Stability and Regional Security",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "art-culture-cross-border-defense-frameworks-modernize-for-digital-era-threats",
            "date": "2026-11-18T15:42",
            "tag": "SECURITY",
            "title": "Cross-Border Defense Frameworks Modernize for Digital Era Threats",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "art-culture-new-bilateral-pacts-signed-in-european-capital-talks",
            "date": "2026-11-18T14:19",
            "tag": "TREATIES",
            "title": "New Bilateral Pacts Signed in European Capital Talks",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "art-culture-tariff-adjustments-impact-trans-atlantic-manufacturing-sectors",
            "date": "2026-11-18T12:56",
            "tag": "TRADE",
            "title": "Tariff Adjustments Impact Trans-Atlantic Manufacturing Sectors",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "art-culture-cross-border-pipelines-secure-alternative-supplies-for-winter",
            "date": "2026-11-18T11:33",
            "tag": "ENERGY",
            "title": "Cross-Border Pipelines Secure Alternative Supplies for Winter",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "art-culture-global-accord-sets-ambitious-benchmarks-for-carbon-reduction",
            "date": "2026-11-18T10:10",
            "tag": "CLIMATE",
            "title": "Global Accord Sets Ambitious Benchmarks for Carbon Reduction",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "art-culture-strategic-partnerships-formed-to-counter-maritime-piracy",
            "date": "2026-11-18T08:47",
            "tag": "ALLIANCES",
            "title": "Strategic Partnerships Formed to Counter Maritime Piracy",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "art-culture-inflation-trends-diverge-across-major-global-economies",
            "date": "2026-11-18T07:24",
            "tag": "ECONOMY",
            "title": "Inflation Trends Diverge Across Major Global Economies",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "art-culture-g20-ministers-outline-priorities-for-financial-resilience",
            "date": "2026-11-18T06:01",
            "tag": "LEADERSHIP",
            "title": "G20 Ministers Outline Priorities for Financial Resilience",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "art-culture-immigration-frameworks-revised-across-western-nations",
            "date": "2026-11-18T04:38",
            "tag": "POLICY",
            "title": "Immigration Frameworks Revised Across Western Nations",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          }
        ]
      },
      {
        "key": "economy",
        "reverse": true,
        "big": [
          {
            "articleId": "art-culture-central-banks-balance-interest-rates-against-growth-projections",
            "date": "2026-11-18T03:15",
            "tag": "ECONOMY",
            "title": "Central Banks Balance Interest Rates Against Growth Projections",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "art-culture-megaprojects-connect-transcontinental-freight-and-passenger-lines",
            "date": "2026-11-18T01:52",
            "tag": "INFRASTRUCTURE",
            "title": "Megaprojects Connect Transcontinental Freight and Passenger Lines",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "art-culture-tech-stocks-stabilize-following-global-regulatory-reviews",
            "date": "2026-11-18T00:29",
            "tag": "MARKETS",
            "title": "Tech Stocks Stabilize Following Global Regulatory Reviews",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "art-culture-port-authorities-upgrade-automation-to-ease-congestion",
            "date": "2026-11-17T23:06",
            "tag": "LOGISTICS",
            "title": "Port Authorities Upgrade Automation to Ease Congestion",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "art-culture-foreign-exchange-reserves-shift-amid-diversification-push",
            "date": "2026-11-17T21:43",
            "tag": "CURRENCY",
            "title": "Foreign Exchange Reserves Shift Amid Diversification Push",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "art-culture-renewable-energy-investments-outpace-fossil-fuels-globally",
            "date": "2026-11-17T20:20",
            "tag": "ENERGY",
            "title": "Renewable Energy Investments Outpace Fossil Fuels Globally",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "art-culture-semiconductor-manufacturing-hubs-spread-across-three-continents",
            "date": "2026-11-17T18:57",
            "tag": "TECH",
            "title": "Semiconductor Manufacturing Hubs Spread Across Three Continents",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "art-culture-economic-forum-highlights-need-for-resilient-supply-chains",
            "date": "2026-11-17T17:34",
            "tag": "SUMMIT",
            "title": "Economic Forum Highlights Need for Resilient Supply Chains",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "art-culture-remote-cross-border-work-policies-standardize-globally",
            "date": "2026-11-17T16:11",
            "tag": "LABOR",
            "title": "Remote Cross-Border Work Policies Standardize Globally",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "art-culture-economists-predict-moderate-growth-heading-into-next-year",
            "date": "2026-11-17T14:48",
            "tag": "FUTURE",
            "title": "Economists Predict Moderate Growth Heading Into Next Year",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          }
        ]
      }
    ]
  },
  "biographies": {
    "slug": "popular",
    "title": "Popular",
    "description": "The most popular and most-read stories right now on The Vexia.",
    "footerName": "Popular Group",
    "videos": [
      {
        "id": 1,
        "title": "Global Climate Summit Reaches Historic Agreement on Emission Targets",
        "badge": "CLIMATE",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T06:55"
      },
      {
        "id": 2,
        "title": "International Trade Negotiations Shift Dynamics in Trans-Atlantic Markets",
        "badge": "TRADE",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T05:32"
      },
      {
        "id": 3,
        "title": "Diplomatic Breakthrough Achieved in Regional Peace Talks",
        "badge": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T04:09"
      },
      {
        "id": 4,
        "title": "Global Supply Chain Resilience Tested by New Maritime Logistics Rules",
        "badge": "LOGISTICS",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T02:46"
      },
      {
        "id": 5,
        "title": "Cross-Border Energy Grids Expand Across European and Asian Corridors",
        "badge": "ENERGY",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T01:23"
      },
      {
        "id": 6,
        "title": "Metropolitan Megacities Invest Heavily in Sustainable Urban Infrastructure",
        "badge": "URBAN",
        "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T00:00"
      }
    ],
    "top": {
      "leftA": {
        "articleId": "biographies-global-alliances-shift-as-diplomatic-summits-address-security-concerns",
        "date": "2026-11-19T13:50",
        "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Geopolitics",
        "title": "Global Alliances Shift as Diplomatic Summits Address Security Concerns",
        "tag": "GEOPOLITICS"
      },
      "leftB": {
        "articleId": "biographies-international-negotiators-reach-consensus-on-regional-trade-pacts",
        "date": "2026-11-19T12:27",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "alt": "Diplomacy",
        "title": "International Negotiators Reach Consensus on Regional Trade Pacts",
        "tag": "DIPLOMACY"
      },
      "hero": {
        "articleId": "biographies-the-new-global-architecture-navigating-economic-shifts-and-cross-border-security",
        "date": "2026-11-19T11:04",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        "alt": "World Affairs",
        "title": "The New Global Architecture: Navigating Economic Shifts and Cross-Border Security",
        "subtitle": "An in-depth look at how international institutions and leaders are confronting complex geopolitical challenges in 2026.",
        "tag": "WORLD SPECIAL REPORT"
      },
      "rightA": {
        "articleId": "biographies-global-markets-respond-to-multilateral-financial-coordination",
        "date": "2026-11-19T09:41",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "alt": "Economy",
        "title": "Global Markets Respond to Multilateral Financial Coordination",
        "tag": "ECONOMY"
      },
      "rightB": {
        "articleId": "biographies-maritime-trade-routes-adapt-to-modern-logistics-protocols",
        "date": "2026-11-19T08:18",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "alt": "Supply Chain",
        "title": "Maritime Trade Routes Adapt to Modern Logistics Protocols",
        "tag": "LOGISTICS"
      }
    },
    "spotlight": {
      "articleId": "biographies-shifting-alliances-how-modern-geopolitical-strategy-is-reshaping-international-b",
      "date": "2026-11-18T22:37",
      "tag": "GEOPOLITICS",
      "title": "Shifting Alliances: How Modern Geopolitical Strategy Is Reshaping International Borders and Trade Routes",
      "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80"
    },
    "trending": [
      {
        "articleId": "biographies-international-maritime-corridors-face-increased-security-oversight",
        "date": "2026-11-18T21:14",
        "title": "International Maritime Corridors Face Increased Security Oversight",
        "tag": "MARITIME",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "biographies-global-foreign-ministers-meet-to-address-regional-stability",
        "date": "2026-11-18T19:51",
        "title": "Global Foreign Ministers Meet to Address Regional Stability",
        "tag": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "biographies-cross-border-infrastructure-investments-reach-record-highs",
        "date": "2026-11-18T18:28",
        "title": "Cross-Border Infrastructure Investments Reach Record Highs",
        "tag": "INFRASTRUCTURE",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "person": {
      "label": "ANALYST OF THE WEEK",
      "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      "alt": "Geopolitics Expert",
      "name": "Dr. Henrik Lindqvist",
      "role": "Global Affairs Analyst",
      "bio": "Specializing in transatlantic security frameworks, international trade pacts, and diplomatic strategy..."
    },
    "blocks": [
      {
        "key": "geopolitics",
        "reverse": false,
        "big": [
          {
            "articleId": "biographies-global-summits-focus-on-long-term-stability-and-regional-security",
            "date": "2026-11-18T17:05",
            "tag": "DIPLOMACY",
            "title": "Global Summits Focus on Long-Term Stability and Regional Security",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "biographies-cross-border-defense-frameworks-modernize-for-digital-era-threats",
            "date": "2026-11-18T15:42",
            "tag": "SECURITY",
            "title": "Cross-Border Defense Frameworks Modernize for Digital Era Threats",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "biographies-new-bilateral-pacts-signed-in-european-capital-talks",
            "date": "2026-11-18T14:19",
            "tag": "TREATIES",
            "title": "New Bilateral Pacts Signed in European Capital Talks",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "biographies-tariff-adjustments-impact-trans-atlantic-manufacturing-sectors",
            "date": "2026-11-18T12:56",
            "tag": "TRADE",
            "title": "Tariff Adjustments Impact Trans-Atlantic Manufacturing Sectors",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "biographies-cross-border-pipelines-secure-alternative-supplies-for-winter",
            "date": "2026-11-18T11:33",
            "tag": "ENERGY",
            "title": "Cross-Border Pipelines Secure Alternative Supplies for Winter",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "biographies-global-accord-sets-ambitious-benchmarks-for-carbon-reduction",
            "date": "2026-11-18T10:10",
            "tag": "CLIMATE",
            "title": "Global Accord Sets Ambitious Benchmarks for Carbon Reduction",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "biographies-strategic-partnerships-formed-to-counter-maritime-piracy",
            "date": "2026-11-18T08:47",
            "tag": "ALLIANCES",
            "title": "Strategic Partnerships Formed to Counter Maritime Piracy",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "biographies-inflation-trends-diverge-across-major-global-economies",
            "date": "2026-11-18T07:24",
            "tag": "ECONOMY",
            "title": "Inflation Trends Diverge Across Major Global Economies",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "biographies-g20-ministers-outline-priorities-for-financial-resilience",
            "date": "2026-11-18T06:01",
            "tag": "LEADERSHIP",
            "title": "G20 Ministers Outline Priorities for Financial Resilience",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "biographies-immigration-frameworks-revised-across-western-nations",
            "date": "2026-11-18T04:38",
            "tag": "POLICY",
            "title": "Immigration Frameworks Revised Across Western Nations",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          }
        ]
      },
      {
        "key": "economy",
        "reverse": true,
        "big": [
          {
            "articleId": "biographies-central-banks-balance-interest-rates-against-growth-projections",
            "date": "2026-11-18T03:15",
            "tag": "ECONOMY",
            "title": "Central Banks Balance Interest Rates Against Growth Projections",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "biographies-megaprojects-connect-transcontinental-freight-and-passenger-lines",
            "date": "2026-11-18T01:52",
            "tag": "INFRASTRUCTURE",
            "title": "Megaprojects Connect Transcontinental Freight and Passenger Lines",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "biographies-tech-stocks-stabilize-following-global-regulatory-reviews",
            "date": "2026-11-18T00:29",
            "tag": "MARKETS",
            "title": "Tech Stocks Stabilize Following Global Regulatory Reviews",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "biographies-port-authorities-upgrade-automation-to-ease-congestion",
            "date": "2026-11-17T23:06",
            "tag": "LOGISTICS",
            "title": "Port Authorities Upgrade Automation to Ease Congestion",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "biographies-foreign-exchange-reserves-shift-amid-diversification-push",
            "date": "2026-11-17T21:43",
            "tag": "CURRENCY",
            "title": "Foreign Exchange Reserves Shift Amid Diversification Push",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "biographies-renewable-energy-investments-outpace-fossil-fuels-globally",
            "date": "2026-11-17T20:20",
            "tag": "ENERGY",
            "title": "Renewable Energy Investments Outpace Fossil Fuels Globally",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "biographies-semiconductor-manufacturing-hubs-spread-across-three-continents",
            "date": "2026-11-17T18:57",
            "tag": "TECH",
            "title": "Semiconductor Manufacturing Hubs Spread Across Three Continents",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "biographies-economic-forum-highlights-need-for-resilient-supply-chains",
            "date": "2026-11-17T17:34",
            "tag": "SUMMIT",
            "title": "Economic Forum Highlights Need for Resilient Supply Chains",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "biographies-remote-cross-border-work-policies-standardize-globally",
            "date": "2026-11-17T16:11",
            "tag": "LABOR",
            "title": "Remote Cross-Border Work Policies Standardize Globally",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "biographies-economists-predict-moderate-growth-heading-into-next-year",
            "date": "2026-11-17T14:48",
            "tag": "FUTURE",
            "title": "Economists Predict Moderate Growth Heading Into Next Year",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          }
        ]
      }
    ]
  },
  "tv-series": {
    "slug": "popular",
    "title": "Popular",
    "description": "The most popular and most-read stories right now on The Vexia.",
    "footerName": "Popular Group",
    "videos": [
      {
        "id": 1,
        "title": "Global Climate Summit Reaches Historic Agreement on Emission Targets",
        "badge": "CLIMATE",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T06:55"
      },
      {
        "id": 2,
        "title": "International Trade Negotiations Shift Dynamics in Trans-Atlantic Markets",
        "badge": "TRADE",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T05:32"
      },
      {
        "id": 3,
        "title": "Diplomatic Breakthrough Achieved in Regional Peace Talks",
        "badge": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T04:09"
      },
      {
        "id": 4,
        "title": "Global Supply Chain Resilience Tested by New Maritime Logistics Rules",
        "badge": "LOGISTICS",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T02:46"
      },
      {
        "id": 5,
        "title": "Cross-Border Energy Grids Expand Across European and Asian Corridors",
        "badge": "ENERGY",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T01:23"
      },
      {
        "id": 6,
        "title": "Metropolitan Megacities Invest Heavily in Sustainable Urban Infrastructure",
        "badge": "URBAN",
        "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T00:00"
      }
    ],
    "top": {
      "leftA": {
        "articleId": "tv-series-global-alliances-shift-as-diplomatic-summits-address-security-concerns",
        "date": "2026-11-19T13:50",
        "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Geopolitics",
        "title": "Global Alliances Shift as Diplomatic Summits Address Security Concerns",
        "tag": "GEOPOLITICS"
      },
      "leftB": {
        "articleId": "tv-series-international-negotiators-reach-consensus-on-regional-trade-pacts",
        "date": "2026-11-19T12:27",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "alt": "Diplomacy",
        "title": "International Negotiators Reach Consensus on Regional Trade Pacts",
        "tag": "DIPLOMACY"
      },
      "hero": {
        "articleId": "tv-series-the-new-global-architecture-navigating-economic-shifts-and-cross-border-security",
        "date": "2026-11-19T11:04",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        "alt": "World Affairs",
        "title": "The New Global Architecture: Navigating Economic Shifts and Cross-Border Security",
        "subtitle": "An in-depth look at how international institutions and leaders are confronting complex geopolitical challenges in 2026.",
        "tag": "WORLD SPECIAL REPORT"
      },
      "rightA": {
        "articleId": "tv-series-global-markets-respond-to-multilateral-financial-coordination",
        "date": "2026-11-19T09:41",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "alt": "Economy",
        "title": "Global Markets Respond to Multilateral Financial Coordination",
        "tag": "ECONOMY"
      },
      "rightB": {
        "articleId": "tv-series-maritime-trade-routes-adapt-to-modern-logistics-protocols",
        "date": "2026-11-19T08:18",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "alt": "Supply Chain",
        "title": "Maritime Trade Routes Adapt to Modern Logistics Protocols",
        "tag": "LOGISTICS"
      }
    },
    "spotlight": {
      "articleId": "tv-series-shifting-alliances-how-modern-geopolitical-strategy-is-reshaping-international-b",
      "date": "2026-11-18T22:37",
      "tag": "GEOPOLITICS",
      "title": "Shifting Alliances: How Modern Geopolitical Strategy Is Reshaping International Borders and Trade Routes",
      "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80"
    },
    "trending": [
      {
        "articleId": "tv-series-international-maritime-corridors-face-increased-security-oversight",
        "date": "2026-11-18T21:14",
        "title": "International Maritime Corridors Face Increased Security Oversight",
        "tag": "MARITIME",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "tv-series-global-foreign-ministers-meet-to-address-regional-stability",
        "date": "2026-11-18T19:51",
        "title": "Global Foreign Ministers Meet to Address Regional Stability",
        "tag": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "tv-series-cross-border-infrastructure-investments-reach-record-highs",
        "date": "2026-11-18T18:28",
        "title": "Cross-Border Infrastructure Investments Reach Record Highs",
        "tag": "INFRASTRUCTURE",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "person": {
      "label": "ANALYST OF THE WEEK",
      "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      "alt": "Geopolitics Expert",
      "name": "Dr. Henrik Lindqvist",
      "role": "Global Affairs Analyst",
      "bio": "Specializing in transatlantic security frameworks, international trade pacts, and diplomatic strategy..."
    },
    "blocks": [
      {
        "key": "geopolitics",
        "reverse": false,
        "big": [
          {
            "articleId": "tv-series-global-summits-focus-on-long-term-stability-and-regional-security",
            "date": "2026-11-18T17:05",
            "tag": "DIPLOMACY",
            "title": "Global Summits Focus on Long-Term Stability and Regional Security",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "tv-series-cross-border-defense-frameworks-modernize-for-digital-era-threats",
            "date": "2026-11-18T15:42",
            "tag": "SECURITY",
            "title": "Cross-Border Defense Frameworks Modernize for Digital Era Threats",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "tv-series-new-bilateral-pacts-signed-in-european-capital-talks",
            "date": "2026-11-18T14:19",
            "tag": "TREATIES",
            "title": "New Bilateral Pacts Signed in European Capital Talks",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-series-tariff-adjustments-impact-trans-atlantic-manufacturing-sectors",
            "date": "2026-11-18T12:56",
            "tag": "TRADE",
            "title": "Tariff Adjustments Impact Trans-Atlantic Manufacturing Sectors",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-series-cross-border-pipelines-secure-alternative-supplies-for-winter",
            "date": "2026-11-18T11:33",
            "tag": "ENERGY",
            "title": "Cross-Border Pipelines Secure Alternative Supplies for Winter",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-series-global-accord-sets-ambitious-benchmarks-for-carbon-reduction",
            "date": "2026-11-18T10:10",
            "tag": "CLIMATE",
            "title": "Global Accord Sets Ambitious Benchmarks for Carbon Reduction",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-series-strategic-partnerships-formed-to-counter-maritime-piracy",
            "date": "2026-11-18T08:47",
            "tag": "ALLIANCES",
            "title": "Strategic Partnerships Formed to Counter Maritime Piracy",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-series-inflation-trends-diverge-across-major-global-economies",
            "date": "2026-11-18T07:24",
            "tag": "ECONOMY",
            "title": "Inflation Trends Diverge Across Major Global Economies",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-series-g20-ministers-outline-priorities-for-financial-resilience",
            "date": "2026-11-18T06:01",
            "tag": "LEADERSHIP",
            "title": "G20 Ministers Outline Priorities for Financial Resilience",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-series-immigration-frameworks-revised-across-western-nations",
            "date": "2026-11-18T04:38",
            "tag": "POLICY",
            "title": "Immigration Frameworks Revised Across Western Nations",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          }
        ]
      },
      {
        "key": "economy",
        "reverse": true,
        "big": [
          {
            "articleId": "tv-series-central-banks-balance-interest-rates-against-growth-projections",
            "date": "2026-11-18T03:15",
            "tag": "ECONOMY",
            "title": "Central Banks Balance Interest Rates Against Growth Projections",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "tv-series-megaprojects-connect-transcontinental-freight-and-passenger-lines",
            "date": "2026-11-18T01:52",
            "tag": "INFRASTRUCTURE",
            "title": "Megaprojects Connect Transcontinental Freight and Passenger Lines",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "tv-series-tech-stocks-stabilize-following-global-regulatory-reviews",
            "date": "2026-11-18T00:29",
            "tag": "MARKETS",
            "title": "Tech Stocks Stabilize Following Global Regulatory Reviews",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-series-port-authorities-upgrade-automation-to-ease-congestion",
            "date": "2026-11-17T23:06",
            "tag": "LOGISTICS",
            "title": "Port Authorities Upgrade Automation to Ease Congestion",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-series-foreign-exchange-reserves-shift-amid-diversification-push",
            "date": "2026-11-17T21:43",
            "tag": "CURRENCY",
            "title": "Foreign Exchange Reserves Shift Amid Diversification Push",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-series-renewable-energy-investments-outpace-fossil-fuels-globally",
            "date": "2026-11-17T20:20",
            "tag": "ENERGY",
            "title": "Renewable Energy Investments Outpace Fossil Fuels Globally",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-series-semiconductor-manufacturing-hubs-spread-across-three-continents",
            "date": "2026-11-17T18:57",
            "tag": "TECH",
            "title": "Semiconductor Manufacturing Hubs Spread Across Three Continents",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-series-economic-forum-highlights-need-for-resilient-supply-chains",
            "date": "2026-11-17T17:34",
            "tag": "SUMMIT",
            "title": "Economic Forum Highlights Need for Resilient Supply Chains",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-series-remote-cross-border-work-policies-standardize-globally",
            "date": "2026-11-17T16:11",
            "tag": "LABOR",
            "title": "Remote Cross-Border Work Policies Standardize Globally",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-series-economists-predict-moderate-growth-heading-into-next-year",
            "date": "2026-11-17T14:48",
            "tag": "FUTURE",
            "title": "Economists Predict Moderate Growth Heading Into Next Year",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          }
        ]
      }
    ]
  },
  "tv-shows": {
    "slug": "popular",
    "title": "Popular",
    "description": "The most popular and most-read stories right now on The Vexia.",
    "footerName": "Popular Group",
    "videos": [
      {
        "id": 1,
        "title": "Global Climate Summit Reaches Historic Agreement on Emission Targets",
        "badge": "CLIMATE",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T06:55"
      },
      {
        "id": 2,
        "title": "International Trade Negotiations Shift Dynamics in Trans-Atlantic Markets",
        "badge": "TRADE",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T05:32"
      },
      {
        "id": 3,
        "title": "Diplomatic Breakthrough Achieved in Regional Peace Talks",
        "badge": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T04:09"
      },
      {
        "id": 4,
        "title": "Global Supply Chain Resilience Tested by New Maritime Logistics Rules",
        "badge": "LOGISTICS",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T02:46"
      },
      {
        "id": 5,
        "title": "Cross-Border Energy Grids Expand Across European and Asian Corridors",
        "badge": "ENERGY",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T01:23"
      },
      {
        "id": 6,
        "title": "Metropolitan Megacities Invest Heavily in Sustainable Urban Infrastructure",
        "badge": "URBAN",
        "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T00:00"
      }
    ],
    "top": {
      "leftA": {
        "articleId": "tv-shows-global-alliances-shift-as-diplomatic-summits-address-security-concerns",
        "date": "2026-11-19T13:50",
        "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Geopolitics",
        "title": "Global Alliances Shift as Diplomatic Summits Address Security Concerns",
        "tag": "GEOPOLITICS"
      },
      "leftB": {
        "articleId": "tv-shows-international-negotiators-reach-consensus-on-regional-trade-pacts",
        "date": "2026-11-19T12:27",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "alt": "Diplomacy",
        "title": "International Negotiators Reach Consensus on Regional Trade Pacts",
        "tag": "DIPLOMACY"
      },
      "hero": {
        "articleId": "tv-shows-the-new-global-architecture-navigating-economic-shifts-and-cross-border-security",
        "date": "2026-11-19T11:04",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        "alt": "World Affairs",
        "title": "The New Global Architecture: Navigating Economic Shifts and Cross-Border Security",
        "subtitle": "An in-depth look at how international institutions and leaders are confronting complex geopolitical challenges in 2026.",
        "tag": "WORLD SPECIAL REPORT"
      },
      "rightA": {
        "articleId": "tv-shows-global-markets-respond-to-multilateral-financial-coordination",
        "date": "2026-11-19T09:41",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "alt": "Economy",
        "title": "Global Markets Respond to Multilateral Financial Coordination",
        "tag": "ECONOMY"
      },
      "rightB": {
        "articleId": "tv-shows-maritime-trade-routes-adapt-to-modern-logistics-protocols",
        "date": "2026-11-19T08:18",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "alt": "Supply Chain",
        "title": "Maritime Trade Routes Adapt to Modern Logistics Protocols",
        "tag": "LOGISTICS"
      }
    },
    "spotlight": {
      "articleId": "tv-shows-shifting-alliances-how-modern-geopolitical-strategy-is-reshaping-international-b",
      "date": "2026-11-18T22:37",
      "tag": "GEOPOLITICS",
      "title": "Shifting Alliances: How Modern Geopolitical Strategy Is Reshaping International Borders and Trade Routes",
      "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80"
    },
    "trending": [
      {
        "articleId": "tv-shows-international-maritime-corridors-face-increased-security-oversight",
        "date": "2026-11-18T21:14",
        "title": "International Maritime Corridors Face Increased Security Oversight",
        "tag": "MARITIME",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "tv-shows-global-foreign-ministers-meet-to-address-regional-stability",
        "date": "2026-11-18T19:51",
        "title": "Global Foreign Ministers Meet to Address Regional Stability",
        "tag": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "tv-shows-cross-border-infrastructure-investments-reach-record-highs",
        "date": "2026-11-18T18:28",
        "title": "Cross-Border Infrastructure Investments Reach Record Highs",
        "tag": "INFRASTRUCTURE",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "person": {
      "label": "ANALYST OF THE WEEK",
      "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      "alt": "Geopolitics Expert",
      "name": "Dr. Henrik Lindqvist",
      "role": "Global Affairs Analyst",
      "bio": "Specializing in transatlantic security frameworks, international trade pacts, and diplomatic strategy..."
    },
    "blocks": [
      {
        "key": "geopolitics",
        "reverse": false,
        "big": [
          {
            "articleId": "tv-shows-global-summits-focus-on-long-term-stability-and-regional-security",
            "date": "2026-11-18T17:05",
            "tag": "DIPLOMACY",
            "title": "Global Summits Focus on Long-Term Stability and Regional Security",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "tv-shows-cross-border-defense-frameworks-modernize-for-digital-era-threats",
            "date": "2026-11-18T15:42",
            "tag": "SECURITY",
            "title": "Cross-Border Defense Frameworks Modernize for Digital Era Threats",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "tv-shows-new-bilateral-pacts-signed-in-european-capital-talks",
            "date": "2026-11-18T14:19",
            "tag": "TREATIES",
            "title": "New Bilateral Pacts Signed in European Capital Talks",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-shows-tariff-adjustments-impact-trans-atlantic-manufacturing-sectors",
            "date": "2026-11-18T12:56",
            "tag": "TRADE",
            "title": "Tariff Adjustments Impact Trans-Atlantic Manufacturing Sectors",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-shows-cross-border-pipelines-secure-alternative-supplies-for-winter",
            "date": "2026-11-18T11:33",
            "tag": "ENERGY",
            "title": "Cross-Border Pipelines Secure Alternative Supplies for Winter",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-shows-global-accord-sets-ambitious-benchmarks-for-carbon-reduction",
            "date": "2026-11-18T10:10",
            "tag": "CLIMATE",
            "title": "Global Accord Sets Ambitious Benchmarks for Carbon Reduction",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-shows-strategic-partnerships-formed-to-counter-maritime-piracy",
            "date": "2026-11-18T08:47",
            "tag": "ALLIANCES",
            "title": "Strategic Partnerships Formed to Counter Maritime Piracy",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-shows-inflation-trends-diverge-across-major-global-economies",
            "date": "2026-11-18T07:24",
            "tag": "ECONOMY",
            "title": "Inflation Trends Diverge Across Major Global Economies",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-shows-g20-ministers-outline-priorities-for-financial-resilience",
            "date": "2026-11-18T06:01",
            "tag": "LEADERSHIP",
            "title": "G20 Ministers Outline Priorities for Financial Resilience",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-shows-immigration-frameworks-revised-across-western-nations",
            "date": "2026-11-18T04:38",
            "tag": "POLICY",
            "title": "Immigration Frameworks Revised Across Western Nations",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          }
        ]
      },
      {
        "key": "economy",
        "reverse": true,
        "big": [
          {
            "articleId": "tv-shows-central-banks-balance-interest-rates-against-growth-projections",
            "date": "2026-11-18T03:15",
            "tag": "ECONOMY",
            "title": "Central Banks Balance Interest Rates Against Growth Projections",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "tv-shows-megaprojects-connect-transcontinental-freight-and-passenger-lines",
            "date": "2026-11-18T01:52",
            "tag": "INFRASTRUCTURE",
            "title": "Megaprojects Connect Transcontinental Freight and Passenger Lines",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "tv-shows-tech-stocks-stabilize-following-global-regulatory-reviews",
            "date": "2026-11-18T00:29",
            "tag": "MARKETS",
            "title": "Tech Stocks Stabilize Following Global Regulatory Reviews",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-shows-port-authorities-upgrade-automation-to-ease-congestion",
            "date": "2026-11-17T23:06",
            "tag": "LOGISTICS",
            "title": "Port Authorities Upgrade Automation to Ease Congestion",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-shows-foreign-exchange-reserves-shift-amid-diversification-push",
            "date": "2026-11-17T21:43",
            "tag": "CURRENCY",
            "title": "Foreign Exchange Reserves Shift Amid Diversification Push",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-shows-renewable-energy-investments-outpace-fossil-fuels-globally",
            "date": "2026-11-17T20:20",
            "tag": "ENERGY",
            "title": "Renewable Energy Investments Outpace Fossil Fuels Globally",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-shows-semiconductor-manufacturing-hubs-spread-across-three-continents",
            "date": "2026-11-17T18:57",
            "tag": "TECH",
            "title": "Semiconductor Manufacturing Hubs Spread Across Three Continents",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-shows-economic-forum-highlights-need-for-resilient-supply-chains",
            "date": "2026-11-17T17:34",
            "tag": "SUMMIT",
            "title": "Economic Forum Highlights Need for Resilient Supply Chains",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-shows-remote-cross-border-work-policies-standardize-globally",
            "date": "2026-11-17T16:11",
            "tag": "LABOR",
            "title": "Remote Cross-Border Work Policies Standardize Globally",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "tv-shows-economists-predict-moderate-growth-heading-into-next-year",
            "date": "2026-11-17T14:48",
            "tag": "FUTURE",
            "title": "Economists Predict Moderate Growth Heading Into Next Year",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          }
        ]
      }
    ]
  },
  "gastronomy": {
    "slug": "popular",
    "title": "Popular",
    "description": "The most popular and most-read stories right now on The Vexia.",
    "footerName": "Popular Group",
    "videos": [
      {
        "id": 1,
        "title": "Global Climate Summit Reaches Historic Agreement on Emission Targets",
        "badge": "CLIMATE",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T06:55"
      },
      {
        "id": 2,
        "title": "International Trade Negotiations Shift Dynamics in Trans-Atlantic Markets",
        "badge": "TRADE",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T05:32"
      },
      {
        "id": 3,
        "title": "Diplomatic Breakthrough Achieved in Regional Peace Talks",
        "badge": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T04:09"
      },
      {
        "id": 4,
        "title": "Global Supply Chain Resilience Tested by New Maritime Logistics Rules",
        "badge": "LOGISTICS",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T02:46"
      },
      {
        "id": 5,
        "title": "Cross-Border Energy Grids Expand Across European and Asian Corridors",
        "badge": "ENERGY",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T01:23"
      },
      {
        "id": 6,
        "title": "Metropolitan Megacities Invest Heavily in Sustainable Urban Infrastructure",
        "badge": "URBAN",
        "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T00:00"
      }
    ],
    "top": {
      "leftA": {
        "articleId": "gastronomy-global-alliances-shift-as-diplomatic-summits-address-security-concerns",
        "date": "2026-11-19T13:50",
        "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Geopolitics",
        "title": "Global Alliances Shift as Diplomatic Summits Address Security Concerns",
        "tag": "GEOPOLITICS"
      },
      "leftB": {
        "articleId": "gastronomy-international-negotiators-reach-consensus-on-regional-trade-pacts",
        "date": "2026-11-19T12:27",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "alt": "Diplomacy",
        "title": "International Negotiators Reach Consensus on Regional Trade Pacts",
        "tag": "DIPLOMACY"
      },
      "hero": {
        "articleId": "gastronomy-the-new-global-architecture-navigating-economic-shifts-and-cross-border-security",
        "date": "2026-11-19T11:04",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        "alt": "World Affairs",
        "title": "The New Global Architecture: Navigating Economic Shifts and Cross-Border Security",
        "subtitle": "An in-depth look at how international institutions and leaders are confronting complex geopolitical challenges in 2026.",
        "tag": "WORLD SPECIAL REPORT"
      },
      "rightA": {
        "articleId": "gastronomy-global-markets-respond-to-multilateral-financial-coordination",
        "date": "2026-11-19T09:41",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "alt": "Economy",
        "title": "Global Markets Respond to Multilateral Financial Coordination",
        "tag": "ECONOMY"
      },
      "rightB": {
        "articleId": "gastronomy-maritime-trade-routes-adapt-to-modern-logistics-protocols",
        "date": "2026-11-19T08:18",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "alt": "Supply Chain",
        "title": "Maritime Trade Routes Adapt to Modern Logistics Protocols",
        "tag": "LOGISTICS"
      }
    },
    "spotlight": {
      "articleId": "gastronomy-shifting-alliances-how-modern-geopolitical-strategy-is-reshaping-international-b",
      "date": "2026-11-18T22:37",
      "tag": "GEOPOLITICS",
      "title": "Shifting Alliances: How Modern Geopolitical Strategy Is Reshaping International Borders and Trade Routes",
      "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80"
    },
    "trending": [
      {
        "articleId": "gastronomy-international-maritime-corridors-face-increased-security-oversight",
        "date": "2026-11-18T21:14",
        "title": "International Maritime Corridors Face Increased Security Oversight",
        "tag": "MARITIME",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "gastronomy-global-foreign-ministers-meet-to-address-regional-stability",
        "date": "2026-11-18T19:51",
        "title": "Global Foreign Ministers Meet to Address Regional Stability",
        "tag": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "gastronomy-cross-border-infrastructure-investments-reach-record-highs",
        "date": "2026-11-18T18:28",
        "title": "Cross-Border Infrastructure Investments Reach Record Highs",
        "tag": "INFRASTRUCTURE",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "person": {
      "label": "ANALYST OF THE WEEK",
      "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      "alt": "Geopolitics Expert",
      "name": "Dr. Henrik Lindqvist",
      "role": "Global Affairs Analyst",
      "bio": "Specializing in transatlantic security frameworks, international trade pacts, and diplomatic strategy..."
    },
    "blocks": [
      {
        "key": "geopolitics",
        "reverse": false,
        "big": [
          {
            "articleId": "gastronomy-global-summits-focus-on-long-term-stability-and-regional-security",
            "date": "2026-11-18T17:05",
            "tag": "DIPLOMACY",
            "title": "Global Summits Focus on Long-Term Stability and Regional Security",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "gastronomy-cross-border-defense-frameworks-modernize-for-digital-era-threats",
            "date": "2026-11-18T15:42",
            "tag": "SECURITY",
            "title": "Cross-Border Defense Frameworks Modernize for Digital Era Threats",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "gastronomy-new-bilateral-pacts-signed-in-european-capital-talks",
            "date": "2026-11-18T14:19",
            "tag": "TREATIES",
            "title": "New Bilateral Pacts Signed in European Capital Talks",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "gastronomy-tariff-adjustments-impact-trans-atlantic-manufacturing-sectors",
            "date": "2026-11-18T12:56",
            "tag": "TRADE",
            "title": "Tariff Adjustments Impact Trans-Atlantic Manufacturing Sectors",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "gastronomy-cross-border-pipelines-secure-alternative-supplies-for-winter",
            "date": "2026-11-18T11:33",
            "tag": "ENERGY",
            "title": "Cross-Border Pipelines Secure Alternative Supplies for Winter",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "gastronomy-global-accord-sets-ambitious-benchmarks-for-carbon-reduction",
            "date": "2026-11-18T10:10",
            "tag": "CLIMATE",
            "title": "Global Accord Sets Ambitious Benchmarks for Carbon Reduction",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "gastronomy-strategic-partnerships-formed-to-counter-maritime-piracy",
            "date": "2026-11-18T08:47",
            "tag": "ALLIANCES",
            "title": "Strategic Partnerships Formed to Counter Maritime Piracy",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "gastronomy-inflation-trends-diverge-across-major-global-economies",
            "date": "2026-11-18T07:24",
            "tag": "ECONOMY",
            "title": "Inflation Trends Diverge Across Major Global Economies",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "gastronomy-g20-ministers-outline-priorities-for-financial-resilience",
            "date": "2026-11-18T06:01",
            "tag": "LEADERSHIP",
            "title": "G20 Ministers Outline Priorities for Financial Resilience",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "gastronomy-immigration-frameworks-revised-across-western-nations",
            "date": "2026-11-18T04:38",
            "tag": "POLICY",
            "title": "Immigration Frameworks Revised Across Western Nations",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          }
        ]
      },
      {
        "key": "economy",
        "reverse": true,
        "big": [
          {
            "articleId": "gastronomy-central-banks-balance-interest-rates-against-growth-projections",
            "date": "2026-11-18T03:15",
            "tag": "ECONOMY",
            "title": "Central Banks Balance Interest Rates Against Growth Projections",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "gastronomy-megaprojects-connect-transcontinental-freight-and-passenger-lines",
            "date": "2026-11-18T01:52",
            "tag": "INFRASTRUCTURE",
            "title": "Megaprojects Connect Transcontinental Freight and Passenger Lines",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "gastronomy-tech-stocks-stabilize-following-global-regulatory-reviews",
            "date": "2026-11-18T00:29",
            "tag": "MARKETS",
            "title": "Tech Stocks Stabilize Following Global Regulatory Reviews",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "gastronomy-port-authorities-upgrade-automation-to-ease-congestion",
            "date": "2026-11-17T23:06",
            "tag": "LOGISTICS",
            "title": "Port Authorities Upgrade Automation to Ease Congestion",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "gastronomy-foreign-exchange-reserves-shift-amid-diversification-push",
            "date": "2026-11-17T21:43",
            "tag": "CURRENCY",
            "title": "Foreign Exchange Reserves Shift Amid Diversification Push",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "gastronomy-renewable-energy-investments-outpace-fossil-fuels-globally",
            "date": "2026-11-17T20:20",
            "tag": "ENERGY",
            "title": "Renewable Energy Investments Outpace Fossil Fuels Globally",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "gastronomy-semiconductor-manufacturing-hubs-spread-across-three-continents",
            "date": "2026-11-17T18:57",
            "tag": "TECH",
            "title": "Semiconductor Manufacturing Hubs Spread Across Three Continents",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "gastronomy-economic-forum-highlights-need-for-resilient-supply-chains",
            "date": "2026-11-17T17:34",
            "tag": "SUMMIT",
            "title": "Economic Forum Highlights Need for Resilient Supply Chains",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "gastronomy-remote-cross-border-work-policies-standardize-globally",
            "date": "2026-11-17T16:11",
            "tag": "LABOR",
            "title": "Remote Cross-Border Work Policies Standardize Globally",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "gastronomy-economists-predict-moderate-growth-heading-into-next-year",
            "date": "2026-11-17T14:48",
            "tag": "FUTURE",
            "title": "Economists Predict Moderate Growth Heading Into Next Year",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          }
        ]
      }
    ]
  },
  "travel": {
    "slug": "popular",
    "title": "Popular",
    "description": "The most popular and most-read stories right now on The Vexia.",
    "footerName": "Popular Group",
    "videos": [
      {
        "id": 1,
        "title": "Global Climate Summit Reaches Historic Agreement on Emission Targets",
        "badge": "CLIMATE",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T06:55"
      },
      {
        "id": 2,
        "title": "International Trade Negotiations Shift Dynamics in Trans-Atlantic Markets",
        "badge": "TRADE",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T05:32"
      },
      {
        "id": 3,
        "title": "Diplomatic Breakthrough Achieved in Regional Peace Talks",
        "badge": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T04:09"
      },
      {
        "id": 4,
        "title": "Global Supply Chain Resilience Tested by New Maritime Logistics Rules",
        "badge": "LOGISTICS",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T02:46"
      },
      {
        "id": 5,
        "title": "Cross-Border Energy Grids Expand Across European and Asian Corridors",
        "badge": "ENERGY",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T01:23"
      },
      {
        "id": 6,
        "title": "Metropolitan Megacities Invest Heavily in Sustainable Urban Infrastructure",
        "badge": "URBAN",
        "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T00:00"
      }
    ],
    "top": {
      "leftA": {
        "articleId": "travel-global-alliances-shift-as-diplomatic-summits-address-security-concerns",
        "date": "2026-11-19T13:50",
        "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Geopolitics",
        "title": "Global Alliances Shift as Diplomatic Summits Address Security Concerns",
        "tag": "GEOPOLITICS"
      },
      "leftB": {
        "articleId": "travel-international-negotiators-reach-consensus-on-regional-trade-pacts",
        "date": "2026-11-19T12:27",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "alt": "Diplomacy",
        "title": "International Negotiators Reach Consensus on Regional Trade Pacts",
        "tag": "DIPLOMACY"
      },
      "hero": {
        "articleId": "travel-the-new-global-architecture-navigating-economic-shifts-and-cross-border-security",
        "date": "2026-11-19T11:04",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        "alt": "World Affairs",
        "title": "The New Global Architecture: Navigating Economic Shifts and Cross-Border Security",
        "subtitle": "An in-depth look at how international institutions and leaders are confronting complex geopolitical challenges in 2026.",
        "tag": "WORLD SPECIAL REPORT"
      },
      "rightA": {
        "articleId": "travel-global-markets-respond-to-multilateral-financial-coordination",
        "date": "2026-11-19T09:41",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "alt": "Economy",
        "title": "Global Markets Respond to Multilateral Financial Coordination",
        "tag": "ECONOMY"
      },
      "rightB": {
        "articleId": "travel-maritime-trade-routes-adapt-to-modern-logistics-protocols",
        "date": "2026-11-19T08:18",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "alt": "Supply Chain",
        "title": "Maritime Trade Routes Adapt to Modern Logistics Protocols",
        "tag": "LOGISTICS"
      }
    },
    "spotlight": {
      "articleId": "travel-shifting-alliances-how-modern-geopolitical-strategy-is-reshaping-international-b",
      "date": "2026-11-18T22:37",
      "tag": "GEOPOLITICS",
      "title": "Shifting Alliances: How Modern Geopolitical Strategy Is Reshaping International Borders and Trade Routes",
      "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80"
    },
    "trending": [
      {
        "articleId": "travel-international-maritime-corridors-face-increased-security-oversight",
        "date": "2026-11-18T21:14",
        "title": "International Maritime Corridors Face Increased Security Oversight",
        "tag": "MARITIME",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "travel-global-foreign-ministers-meet-to-address-regional-stability",
        "date": "2026-11-18T19:51",
        "title": "Global Foreign Ministers Meet to Address Regional Stability",
        "tag": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "travel-cross-border-infrastructure-investments-reach-record-highs",
        "date": "2026-11-18T18:28",
        "title": "Cross-Border Infrastructure Investments Reach Record Highs",
        "tag": "INFRASTRUCTURE",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "person": {
      "label": "ANALYST OF THE WEEK",
      "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      "alt": "Geopolitics Expert",
      "name": "Dr. Henrik Lindqvist",
      "role": "Global Affairs Analyst",
      "bio": "Specializing in transatlantic security frameworks, international trade pacts, and diplomatic strategy..."
    },
    "blocks": [
      {
        "key": "geopolitics",
        "reverse": false,
        "big": [
          {
            "articleId": "travel-global-summits-focus-on-long-term-stability-and-regional-security",
            "date": "2026-11-18T17:05",
            "tag": "DIPLOMACY",
            "title": "Global Summits Focus on Long-Term Stability and Regional Security",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "travel-cross-border-defense-frameworks-modernize-for-digital-era-threats",
            "date": "2026-11-18T15:42",
            "tag": "SECURITY",
            "title": "Cross-Border Defense Frameworks Modernize for Digital Era Threats",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "travel-new-bilateral-pacts-signed-in-european-capital-talks",
            "date": "2026-11-18T14:19",
            "tag": "TREATIES",
            "title": "New Bilateral Pacts Signed in European Capital Talks",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "travel-tariff-adjustments-impact-trans-atlantic-manufacturing-sectors",
            "date": "2026-11-18T12:56",
            "tag": "TRADE",
            "title": "Tariff Adjustments Impact Trans-Atlantic Manufacturing Sectors",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "travel-cross-border-pipelines-secure-alternative-supplies-for-winter",
            "date": "2026-11-18T11:33",
            "tag": "ENERGY",
            "title": "Cross-Border Pipelines Secure Alternative Supplies for Winter",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "travel-global-accord-sets-ambitious-benchmarks-for-carbon-reduction",
            "date": "2026-11-18T10:10",
            "tag": "CLIMATE",
            "title": "Global Accord Sets Ambitious Benchmarks for Carbon Reduction",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "travel-strategic-partnerships-formed-to-counter-maritime-piracy",
            "date": "2026-11-18T08:47",
            "tag": "ALLIANCES",
            "title": "Strategic Partnerships Formed to Counter Maritime Piracy",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "travel-inflation-trends-diverge-across-major-global-economies",
            "date": "2026-11-18T07:24",
            "tag": "ECONOMY",
            "title": "Inflation Trends Diverge Across Major Global Economies",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "travel-g20-ministers-outline-priorities-for-financial-resilience",
            "date": "2026-11-18T06:01",
            "tag": "LEADERSHIP",
            "title": "G20 Ministers Outline Priorities for Financial Resilience",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "travel-immigration-frameworks-revised-across-western-nations",
            "date": "2026-11-18T04:38",
            "tag": "POLICY",
            "title": "Immigration Frameworks Revised Across Western Nations",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          }
        ]
      },
      {
        "key": "economy",
        "reverse": true,
        "big": [
          {
            "articleId": "travel-central-banks-balance-interest-rates-against-growth-projections",
            "date": "2026-11-18T03:15",
            "tag": "ECONOMY",
            "title": "Central Banks Balance Interest Rates Against Growth Projections",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "travel-megaprojects-connect-transcontinental-freight-and-passenger-lines",
            "date": "2026-11-18T01:52",
            "tag": "INFRASTRUCTURE",
            "title": "Megaprojects Connect Transcontinental Freight and Passenger Lines",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "travel-tech-stocks-stabilize-following-global-regulatory-reviews",
            "date": "2026-11-18T00:29",
            "tag": "MARKETS",
            "title": "Tech Stocks Stabilize Following Global Regulatory Reviews",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "travel-port-authorities-upgrade-automation-to-ease-congestion",
            "date": "2026-11-17T23:06",
            "tag": "LOGISTICS",
            "title": "Port Authorities Upgrade Automation to Ease Congestion",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "travel-foreign-exchange-reserves-shift-amid-diversification-push",
            "date": "2026-11-17T21:43",
            "tag": "CURRENCY",
            "title": "Foreign Exchange Reserves Shift Amid Diversification Push",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "travel-renewable-energy-investments-outpace-fossil-fuels-globally",
            "date": "2026-11-17T20:20",
            "tag": "ENERGY",
            "title": "Renewable Energy Investments Outpace Fossil Fuels Globally",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "travel-semiconductor-manufacturing-hubs-spread-across-three-continents",
            "date": "2026-11-17T18:57",
            "tag": "TECH",
            "title": "Semiconductor Manufacturing Hubs Spread Across Three Continents",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "travel-economic-forum-highlights-need-for-resilient-supply-chains",
            "date": "2026-11-17T17:34",
            "tag": "SUMMIT",
            "title": "Economic Forum Highlights Need for Resilient Supply Chains",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "travel-remote-cross-border-work-policies-standardize-globally",
            "date": "2026-11-17T16:11",
            "tag": "LABOR",
            "title": "Remote Cross-Border Work Policies Standardize Globally",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "travel-economists-predict-moderate-growth-heading-into-next-year",
            "date": "2026-11-17T14:48",
            "tag": "FUTURE",
            "title": "Economists Predict Moderate Growth Heading Into Next Year",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          }
        ]
      }
    ]
  },
  "ai": {
    "slug": "popular",
    "title": "Popular",
    "description": "The most popular and most-read stories right now on The Vexia.",
    "footerName": "Popular Group",
    "videos": [
      {
        "id": 1,
        "title": "Global Climate Summit Reaches Historic Agreement on Emission Targets",
        "badge": "CLIMATE",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T06:55"
      },
      {
        "id": 2,
        "title": "International Trade Negotiations Shift Dynamics in Trans-Atlantic Markets",
        "badge": "TRADE",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T05:32"
      },
      {
        "id": 3,
        "title": "Diplomatic Breakthrough Achieved in Regional Peace Talks",
        "badge": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T04:09"
      },
      {
        "id": 4,
        "title": "Global Supply Chain Resilience Tested by New Maritime Logistics Rules",
        "badge": "LOGISTICS",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T02:46"
      },
      {
        "id": 5,
        "title": "Cross-Border Energy Grids Expand Across European and Asian Corridors",
        "badge": "ENERGY",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T01:23"
      },
      {
        "id": 6,
        "title": "Metropolitan Megacities Invest Heavily in Sustainable Urban Infrastructure",
        "badge": "URBAN",
        "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T00:00"
      }
    ],
    "top": {
      "leftA": {
        "articleId": "ai-global-alliances-shift-as-diplomatic-summits-address-security-concerns",
        "date": "2026-11-19T13:50",
        "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Geopolitics",
        "title": "Global Alliances Shift as Diplomatic Summits Address Security Concerns",
        "tag": "GEOPOLITICS"
      },
      "leftB": {
        "articleId": "ai-international-negotiators-reach-consensus-on-regional-trade-pacts",
        "date": "2026-11-19T12:27",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "alt": "Diplomacy",
        "title": "International Negotiators Reach Consensus on Regional Trade Pacts",
        "tag": "DIPLOMACY"
      },
      "hero": {
        "articleId": "ai-the-new-global-architecture-navigating-economic-shifts-and-cross-border-security",
        "date": "2026-11-19T11:04",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        "alt": "World Affairs",
        "title": "The New Global Architecture: Navigating Economic Shifts and Cross-Border Security",
        "subtitle": "An in-depth look at how international institutions and leaders are confronting complex geopolitical challenges in 2026.",
        "tag": "WORLD SPECIAL REPORT"
      },
      "rightA": {
        "articleId": "ai-global-markets-respond-to-multilateral-financial-coordination",
        "date": "2026-11-19T09:41",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "alt": "Economy",
        "title": "Global Markets Respond to Multilateral Financial Coordination",
        "tag": "ECONOMY"
      },
      "rightB": {
        "articleId": "ai-maritime-trade-routes-adapt-to-modern-logistics-protocols",
        "date": "2026-11-19T08:18",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "alt": "Supply Chain",
        "title": "Maritime Trade Routes Adapt to Modern Logistics Protocols",
        "tag": "LOGISTICS"
      }
    },
    "spotlight": {
      "articleId": "ai-shifting-alliances-how-modern-geopolitical-strategy-is-reshaping-international-b",
      "date": "2026-11-18T22:37",
      "tag": "GEOPOLITICS",
      "title": "Shifting Alliances: How Modern Geopolitical Strategy Is Reshaping International Borders and Trade Routes",
      "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80"
    },
    "trending": [
      {
        "articleId": "ai-international-maritime-corridors-face-increased-security-oversight",
        "date": "2026-11-18T21:14",
        "title": "International Maritime Corridors Face Increased Security Oversight",
        "tag": "MARITIME",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "ai-global-foreign-ministers-meet-to-address-regional-stability",
        "date": "2026-11-18T19:51",
        "title": "Global Foreign Ministers Meet to Address Regional Stability",
        "tag": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "ai-cross-border-infrastructure-investments-reach-record-highs",
        "date": "2026-11-18T18:28",
        "title": "Cross-Border Infrastructure Investments Reach Record Highs",
        "tag": "INFRASTRUCTURE",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "person": {
      "label": "ANALYST OF THE WEEK",
      "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      "alt": "Geopolitics Expert",
      "name": "Dr. Henrik Lindqvist",
      "role": "Global Affairs Analyst",
      "bio": "Specializing in transatlantic security frameworks, international trade pacts, and diplomatic strategy..."
    },
    "blocks": [
      {
        "key": "geopolitics",
        "reverse": false,
        "big": [
          {
            "articleId": "ai-global-summits-focus-on-long-term-stability-and-regional-security",
            "date": "2026-11-18T17:05",
            "tag": "DIPLOMACY",
            "title": "Global Summits Focus on Long-Term Stability and Regional Security",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "ai-cross-border-defense-frameworks-modernize-for-digital-era-threats",
            "date": "2026-11-18T15:42",
            "tag": "SECURITY",
            "title": "Cross-Border Defense Frameworks Modernize for Digital Era Threats",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "ai-new-bilateral-pacts-signed-in-european-capital-talks",
            "date": "2026-11-18T14:19",
            "tag": "TREATIES",
            "title": "New Bilateral Pacts Signed in European Capital Talks",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "ai-tariff-adjustments-impact-trans-atlantic-manufacturing-sectors",
            "date": "2026-11-18T12:56",
            "tag": "TRADE",
            "title": "Tariff Adjustments Impact Trans-Atlantic Manufacturing Sectors",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "ai-cross-border-pipelines-secure-alternative-supplies-for-winter",
            "date": "2026-11-18T11:33",
            "tag": "ENERGY",
            "title": "Cross-Border Pipelines Secure Alternative Supplies for Winter",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "ai-global-accord-sets-ambitious-benchmarks-for-carbon-reduction",
            "date": "2026-11-18T10:10",
            "tag": "CLIMATE",
            "title": "Global Accord Sets Ambitious Benchmarks for Carbon Reduction",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "ai-strategic-partnerships-formed-to-counter-maritime-piracy",
            "date": "2026-11-18T08:47",
            "tag": "ALLIANCES",
            "title": "Strategic Partnerships Formed to Counter Maritime Piracy",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "ai-inflation-trends-diverge-across-major-global-economies",
            "date": "2026-11-18T07:24",
            "tag": "ECONOMY",
            "title": "Inflation Trends Diverge Across Major Global Economies",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "ai-g20-ministers-outline-priorities-for-financial-resilience",
            "date": "2026-11-18T06:01",
            "tag": "LEADERSHIP",
            "title": "G20 Ministers Outline Priorities for Financial Resilience",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "ai-immigration-frameworks-revised-across-western-nations",
            "date": "2026-11-18T04:38",
            "tag": "POLICY",
            "title": "Immigration Frameworks Revised Across Western Nations",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          }
        ]
      },
      {
        "key": "economy",
        "reverse": true,
        "big": [
          {
            "articleId": "ai-central-banks-balance-interest-rates-against-growth-projections",
            "date": "2026-11-18T03:15",
            "tag": "ECONOMY",
            "title": "Central Banks Balance Interest Rates Against Growth Projections",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "ai-megaprojects-connect-transcontinental-freight-and-passenger-lines",
            "date": "2026-11-18T01:52",
            "tag": "INFRASTRUCTURE",
            "title": "Megaprojects Connect Transcontinental Freight and Passenger Lines",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "ai-tech-stocks-stabilize-following-global-regulatory-reviews",
            "date": "2026-11-18T00:29",
            "tag": "MARKETS",
            "title": "Tech Stocks Stabilize Following Global Regulatory Reviews",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "ai-port-authorities-upgrade-automation-to-ease-congestion",
            "date": "2026-11-17T23:06",
            "tag": "LOGISTICS",
            "title": "Port Authorities Upgrade Automation to Ease Congestion",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "ai-foreign-exchange-reserves-shift-amid-diversification-push",
            "date": "2026-11-17T21:43",
            "tag": "CURRENCY",
            "title": "Foreign Exchange Reserves Shift Amid Diversification Push",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "ai-renewable-energy-investments-outpace-fossil-fuels-globally",
            "date": "2026-11-17T20:20",
            "tag": "ENERGY",
            "title": "Renewable Energy Investments Outpace Fossil Fuels Globally",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "ai-semiconductor-manufacturing-hubs-spread-across-three-continents",
            "date": "2026-11-17T18:57",
            "tag": "TECH",
            "title": "Semiconductor Manufacturing Hubs Spread Across Three Continents",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "ai-economic-forum-highlights-need-for-resilient-supply-chains",
            "date": "2026-11-17T17:34",
            "tag": "SUMMIT",
            "title": "Economic Forum Highlights Need for Resilient Supply Chains",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "ai-remote-cross-border-work-policies-standardize-globally",
            "date": "2026-11-17T16:11",
            "tag": "LABOR",
            "title": "Remote Cross-Border Work Policies Standardize Globally",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "ai-economists-predict-moderate-growth-heading-into-next-year",
            "date": "2026-11-17T14:48",
            "tag": "FUTURE",
            "title": "Economists Predict Moderate Growth Heading Into Next Year",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          }
        ]
      }
    ]
  },
  "human-stories": {
    "slug": "popular",
    "title": "Popular",
    "description": "The most popular and most-read stories right now on The Vexia.",
    "footerName": "Popular Group",
    "videos": [
      {
        "id": 1,
        "title": "Global Climate Summit Reaches Historic Agreement on Emission Targets",
        "badge": "CLIMATE",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T06:55"
      },
      {
        "id": 2,
        "title": "International Trade Negotiations Shift Dynamics in Trans-Atlantic Markets",
        "badge": "TRADE",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T05:32"
      },
      {
        "id": 3,
        "title": "Diplomatic Breakthrough Achieved in Regional Peace Talks",
        "badge": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T04:09"
      },
      {
        "id": 4,
        "title": "Global Supply Chain Resilience Tested by New Maritime Logistics Rules",
        "badge": "LOGISTICS",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T02:46"
      },
      {
        "id": 5,
        "title": "Cross-Border Energy Grids Expand Across European and Asian Corridors",
        "badge": "ENERGY",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T01:23"
      },
      {
        "id": 6,
        "title": "Metropolitan Megacities Invest Heavily in Sustainable Urban Infrastructure",
        "badge": "URBAN",
        "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T00:00"
      }
    ],
    "top": {
      "leftA": {
        "articleId": "human-stories-global-alliances-shift-as-diplomatic-summits-address-security-concerns",
        "date": "2026-11-19T13:50",
        "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Geopolitics",
        "title": "Global Alliances Shift as Diplomatic Summits Address Security Concerns",
        "tag": "GEOPOLITICS"
      },
      "leftB": {
        "articleId": "human-stories-international-negotiators-reach-consensus-on-regional-trade-pacts",
        "date": "2026-11-19T12:27",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "alt": "Diplomacy",
        "title": "International Negotiators Reach Consensus on Regional Trade Pacts",
        "tag": "DIPLOMACY"
      },
      "hero": {
        "articleId": "human-stories-the-new-global-architecture-navigating-economic-shifts-and-cross-border-security",
        "date": "2026-11-19T11:04",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        "alt": "World Affairs",
        "title": "The New Global Architecture: Navigating Economic Shifts and Cross-Border Security",
        "subtitle": "An in-depth look at how international institutions and leaders are confronting complex geopolitical challenges in 2026.",
        "tag": "WORLD SPECIAL REPORT"
      },
      "rightA": {
        "articleId": "human-stories-global-markets-respond-to-multilateral-financial-coordination",
        "date": "2026-11-19T09:41",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "alt": "Economy",
        "title": "Global Markets Respond to Multilateral Financial Coordination",
        "tag": "ECONOMY"
      },
      "rightB": {
        "articleId": "human-stories-maritime-trade-routes-adapt-to-modern-logistics-protocols",
        "date": "2026-11-19T08:18",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "alt": "Supply Chain",
        "title": "Maritime Trade Routes Adapt to Modern Logistics Protocols",
        "tag": "LOGISTICS"
      }
    },
    "spotlight": {
      "articleId": "human-stories-shifting-alliances-how-modern-geopolitical-strategy-is-reshaping-international-b",
      "date": "2026-11-18T22:37",
      "tag": "GEOPOLITICS",
      "title": "Shifting Alliances: How Modern Geopolitical Strategy Is Reshaping International Borders and Trade Routes",
      "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80"
    },
    "trending": [
      {
        "articleId": "human-stories-international-maritime-corridors-face-increased-security-oversight",
        "date": "2026-11-18T21:14",
        "title": "International Maritime Corridors Face Increased Security Oversight",
        "tag": "MARITIME",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "human-stories-global-foreign-ministers-meet-to-address-regional-stability",
        "date": "2026-11-18T19:51",
        "title": "Global Foreign Ministers Meet to Address Regional Stability",
        "tag": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "human-stories-cross-border-infrastructure-investments-reach-record-highs",
        "date": "2026-11-18T18:28",
        "title": "Cross-Border Infrastructure Investments Reach Record Highs",
        "tag": "INFRASTRUCTURE",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "person": {
      "label": "ANALYST OF THE WEEK",
      "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      "alt": "Geopolitics Expert",
      "name": "Dr. Henrik Lindqvist",
      "role": "Global Affairs Analyst",
      "bio": "Specializing in transatlantic security frameworks, international trade pacts, and diplomatic strategy..."
    },
    "blocks": [
      {
        "key": "geopolitics",
        "reverse": false,
        "big": [
          {
            "articleId": "human-stories-global-summits-focus-on-long-term-stability-and-regional-security",
            "date": "2026-11-18T17:05",
            "tag": "DIPLOMACY",
            "title": "Global Summits Focus on Long-Term Stability and Regional Security",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "human-stories-cross-border-defense-frameworks-modernize-for-digital-era-threats",
            "date": "2026-11-18T15:42",
            "tag": "SECURITY",
            "title": "Cross-Border Defense Frameworks Modernize for Digital Era Threats",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "human-stories-new-bilateral-pacts-signed-in-european-capital-talks",
            "date": "2026-11-18T14:19",
            "tag": "TREATIES",
            "title": "New Bilateral Pacts Signed in European Capital Talks",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "human-stories-tariff-adjustments-impact-trans-atlantic-manufacturing-sectors",
            "date": "2026-11-18T12:56",
            "tag": "TRADE",
            "title": "Tariff Adjustments Impact Trans-Atlantic Manufacturing Sectors",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "human-stories-cross-border-pipelines-secure-alternative-supplies-for-winter",
            "date": "2026-11-18T11:33",
            "tag": "ENERGY",
            "title": "Cross-Border Pipelines Secure Alternative Supplies for Winter",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "human-stories-global-accord-sets-ambitious-benchmarks-for-carbon-reduction",
            "date": "2026-11-18T10:10",
            "tag": "CLIMATE",
            "title": "Global Accord Sets Ambitious Benchmarks for Carbon Reduction",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "human-stories-strategic-partnerships-formed-to-counter-maritime-piracy",
            "date": "2026-11-18T08:47",
            "tag": "ALLIANCES",
            "title": "Strategic Partnerships Formed to Counter Maritime Piracy",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "human-stories-inflation-trends-diverge-across-major-global-economies",
            "date": "2026-11-18T07:24",
            "tag": "ECONOMY",
            "title": "Inflation Trends Diverge Across Major Global Economies",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "human-stories-g20-ministers-outline-priorities-for-financial-resilience",
            "date": "2026-11-18T06:01",
            "tag": "LEADERSHIP",
            "title": "G20 Ministers Outline Priorities for Financial Resilience",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "human-stories-immigration-frameworks-revised-across-western-nations",
            "date": "2026-11-18T04:38",
            "tag": "POLICY",
            "title": "Immigration Frameworks Revised Across Western Nations",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          }
        ]
      },
      {
        "key": "economy",
        "reverse": true,
        "big": [
          {
            "articleId": "human-stories-central-banks-balance-interest-rates-against-growth-projections",
            "date": "2026-11-18T03:15",
            "tag": "ECONOMY",
            "title": "Central Banks Balance Interest Rates Against Growth Projections",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "human-stories-megaprojects-connect-transcontinental-freight-and-passenger-lines",
            "date": "2026-11-18T01:52",
            "tag": "INFRASTRUCTURE",
            "title": "Megaprojects Connect Transcontinental Freight and Passenger Lines",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "human-stories-tech-stocks-stabilize-following-global-regulatory-reviews",
            "date": "2026-11-18T00:29",
            "tag": "MARKETS",
            "title": "Tech Stocks Stabilize Following Global Regulatory Reviews",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "human-stories-port-authorities-upgrade-automation-to-ease-congestion",
            "date": "2026-11-17T23:06",
            "tag": "LOGISTICS",
            "title": "Port Authorities Upgrade Automation to Ease Congestion",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "human-stories-foreign-exchange-reserves-shift-amid-diversification-push",
            "date": "2026-11-17T21:43",
            "tag": "CURRENCY",
            "title": "Foreign Exchange Reserves Shift Amid Diversification Push",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "human-stories-renewable-energy-investments-outpace-fossil-fuels-globally",
            "date": "2026-11-17T20:20",
            "tag": "ENERGY",
            "title": "Renewable Energy Investments Outpace Fossil Fuels Globally",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "human-stories-semiconductor-manufacturing-hubs-spread-across-three-continents",
            "date": "2026-11-17T18:57",
            "tag": "TECH",
            "title": "Semiconductor Manufacturing Hubs Spread Across Three Continents",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "human-stories-economic-forum-highlights-need-for-resilient-supply-chains",
            "date": "2026-11-17T17:34",
            "tag": "SUMMIT",
            "title": "Economic Forum Highlights Need for Resilient Supply Chains",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "human-stories-remote-cross-border-work-policies-standardize-globally",
            "date": "2026-11-17T16:11",
            "tag": "LABOR",
            "title": "Remote Cross-Border Work Policies Standardize Globally",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "human-stories-economists-predict-moderate-growth-heading-into-next-year",
            "date": "2026-11-17T14:48",
            "tag": "FUTURE",
            "title": "Economists Predict Moderate Growth Heading Into Next Year",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          }
        ]
      }
    ]
  },
  "movies": {
    "slug": "popular",
    "title": "Popular",
    "description": "The most popular and most-read stories right now on The Vexia.",
    "footerName": "Popular Group",
    "videos": [
      {
        "id": 1,
        "title": "Global Climate Summit Reaches Historic Agreement on Emission Targets",
        "badge": "CLIMATE",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T06:55"
      },
      {
        "id": 2,
        "title": "International Trade Negotiations Shift Dynamics in Trans-Atlantic Markets",
        "badge": "TRADE",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T05:32"
      },
      {
        "id": 3,
        "title": "Diplomatic Breakthrough Achieved in Regional Peace Talks",
        "badge": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T04:09"
      },
      {
        "id": 4,
        "title": "Global Supply Chain Resilience Tested by New Maritime Logistics Rules",
        "badge": "LOGISTICS",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T02:46"
      },
      {
        "id": 5,
        "title": "Cross-Border Energy Grids Expand Across European and Asian Corridors",
        "badge": "ENERGY",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T01:23"
      },
      {
        "id": 6,
        "title": "Metropolitan Megacities Invest Heavily in Sustainable Urban Infrastructure",
        "badge": "URBAN",
        "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T00:00"
      }
    ],
    "top": {
      "leftA": {
        "articleId": "movies-global-alliances-shift-as-diplomatic-summits-address-security-concerns",
        "date": "2026-11-19T13:50",
        "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Geopolitics",
        "title": "Global Alliances Shift as Diplomatic Summits Address Security Concerns",
        "tag": "GEOPOLITICS"
      },
      "leftB": {
        "articleId": "movies-international-negotiators-reach-consensus-on-regional-trade-pacts",
        "date": "2026-11-19T12:27",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "alt": "Diplomacy",
        "title": "International Negotiators Reach Consensus on Regional Trade Pacts",
        "tag": "DIPLOMACY"
      },
      "hero": {
        "articleId": "movies-the-new-global-architecture-navigating-economic-shifts-and-cross-border-security",
        "date": "2026-11-19T11:04",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        "alt": "World Affairs",
        "title": "The New Global Architecture: Navigating Economic Shifts and Cross-Border Security",
        "subtitle": "An in-depth look at how international institutions and leaders are confronting complex geopolitical challenges in 2026.",
        "tag": "WORLD SPECIAL REPORT"
      },
      "rightA": {
        "articleId": "movies-global-markets-respond-to-multilateral-financial-coordination",
        "date": "2026-11-19T09:41",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "alt": "Economy",
        "title": "Global Markets Respond to Multilateral Financial Coordination",
        "tag": "ECONOMY"
      },
      "rightB": {
        "articleId": "movies-maritime-trade-routes-adapt-to-modern-logistics-protocols",
        "date": "2026-11-19T08:18",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "alt": "Supply Chain",
        "title": "Maritime Trade Routes Adapt to Modern Logistics Protocols",
        "tag": "LOGISTICS"
      }
    },
    "spotlight": {
      "articleId": "movies-shifting-alliances-how-modern-geopolitical-strategy-is-reshaping-international-b",
      "date": "2026-11-18T22:37",
      "tag": "GEOPOLITICS",
      "title": "Shifting Alliances: How Modern Geopolitical Strategy Is Reshaping International Borders and Trade Routes",
      "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80"
    },
    "trending": [
      {
        "articleId": "movies-international-maritime-corridors-face-increased-security-oversight",
        "date": "2026-11-18T21:14",
        "title": "International Maritime Corridors Face Increased Security Oversight",
        "tag": "MARITIME",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "movies-global-foreign-ministers-meet-to-address-regional-stability",
        "date": "2026-11-18T19:51",
        "title": "Global Foreign Ministers Meet to Address Regional Stability",
        "tag": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "movies-cross-border-infrastructure-investments-reach-record-highs",
        "date": "2026-11-18T18:28",
        "title": "Cross-Border Infrastructure Investments Reach Record Highs",
        "tag": "INFRASTRUCTURE",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "person": {
      "label": "ANALYST OF THE WEEK",
      "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      "alt": "Geopolitics Expert",
      "name": "Dr. Henrik Lindqvist",
      "role": "Global Affairs Analyst",
      "bio": "Specializing in transatlantic security frameworks, international trade pacts, and diplomatic strategy..."
    },
    "blocks": [
      {
        "key": "geopolitics",
        "reverse": false,
        "big": [
          {
            "articleId": "movies-global-summits-focus-on-long-term-stability-and-regional-security",
            "date": "2026-11-18T17:05",
            "tag": "DIPLOMACY",
            "title": "Global Summits Focus on Long-Term Stability and Regional Security",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "movies-cross-border-defense-frameworks-modernize-for-digital-era-threats",
            "date": "2026-11-18T15:42",
            "tag": "SECURITY",
            "title": "Cross-Border Defense Frameworks Modernize for Digital Era Threats",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "movies-new-bilateral-pacts-signed-in-european-capital-talks",
            "date": "2026-11-18T14:19",
            "tag": "TREATIES",
            "title": "New Bilateral Pacts Signed in European Capital Talks",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "movies-tariff-adjustments-impact-trans-atlantic-manufacturing-sectors",
            "date": "2026-11-18T12:56",
            "tag": "TRADE",
            "title": "Tariff Adjustments Impact Trans-Atlantic Manufacturing Sectors",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "movies-cross-border-pipelines-secure-alternative-supplies-for-winter",
            "date": "2026-11-18T11:33",
            "tag": "ENERGY",
            "title": "Cross-Border Pipelines Secure Alternative Supplies for Winter",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "movies-global-accord-sets-ambitious-benchmarks-for-carbon-reduction",
            "date": "2026-11-18T10:10",
            "tag": "CLIMATE",
            "title": "Global Accord Sets Ambitious Benchmarks for Carbon Reduction",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "movies-strategic-partnerships-formed-to-counter-maritime-piracy",
            "date": "2026-11-18T08:47",
            "tag": "ALLIANCES",
            "title": "Strategic Partnerships Formed to Counter Maritime Piracy",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "movies-inflation-trends-diverge-across-major-global-economies",
            "date": "2026-11-18T07:24",
            "tag": "ECONOMY",
            "title": "Inflation Trends Diverge Across Major Global Economies",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "movies-g20-ministers-outline-priorities-for-financial-resilience",
            "date": "2026-11-18T06:01",
            "tag": "LEADERSHIP",
            "title": "G20 Ministers Outline Priorities for Financial Resilience",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "movies-immigration-frameworks-revised-across-western-nations",
            "date": "2026-11-18T04:38",
            "tag": "POLICY",
            "title": "Immigration Frameworks Revised Across Western Nations",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          }
        ]
      },
      {
        "key": "economy",
        "reverse": true,
        "big": [
          {
            "articleId": "movies-central-banks-balance-interest-rates-against-growth-projections",
            "date": "2026-11-18T03:15",
            "tag": "ECONOMY",
            "title": "Central Banks Balance Interest Rates Against Growth Projections",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "movies-megaprojects-connect-transcontinental-freight-and-passenger-lines",
            "date": "2026-11-18T01:52",
            "tag": "INFRASTRUCTURE",
            "title": "Megaprojects Connect Transcontinental Freight and Passenger Lines",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "movies-tech-stocks-stabilize-following-global-regulatory-reviews",
            "date": "2026-11-18T00:29",
            "tag": "MARKETS",
            "title": "Tech Stocks Stabilize Following Global Regulatory Reviews",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "movies-port-authorities-upgrade-automation-to-ease-congestion",
            "date": "2026-11-17T23:06",
            "tag": "LOGISTICS",
            "title": "Port Authorities Upgrade Automation to Ease Congestion",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "movies-foreign-exchange-reserves-shift-amid-diversification-push",
            "date": "2026-11-17T21:43",
            "tag": "CURRENCY",
            "title": "Foreign Exchange Reserves Shift Amid Diversification Push",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "movies-renewable-energy-investments-outpace-fossil-fuels-globally",
            "date": "2026-11-17T20:20",
            "tag": "ENERGY",
            "title": "Renewable Energy Investments Outpace Fossil Fuels Globally",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "movies-semiconductor-manufacturing-hubs-spread-across-three-continents",
            "date": "2026-11-17T18:57",
            "tag": "TECH",
            "title": "Semiconductor Manufacturing Hubs Spread Across Three Continents",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "movies-economic-forum-highlights-need-for-resilient-supply-chains",
            "date": "2026-11-17T17:34",
            "tag": "SUMMIT",
            "title": "Economic Forum Highlights Need for Resilient Supply Chains",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "movies-remote-cross-border-work-policies-standardize-globally",
            "date": "2026-11-17T16:11",
            "tag": "LABOR",
            "title": "Remote Cross-Border Work Policies Standardize Globally",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "movies-economists-predict-moderate-growth-heading-into-next-year",
            "date": "2026-11-17T14:48",
            "tag": "FUTURE",
            "title": "Economists Predict Moderate Growth Heading Into Next Year",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          }
        ]
      }
    ]
  },
  "the-feed": {
    "slug": "popular",
    "title": "Popular",
    "description": "The most popular and most-read stories right now on The Vexia.",
    "footerName": "Popular Group",
    "videos": [
      {
        "id": 1,
        "title": "Global Climate Summit Reaches Historic Agreement on Emission Targets",
        "badge": "CLIMATE",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-purple-800/80 via-purple-900/70 to-slate-900/85 hover:from-purple-900/90 hover:to-slate-950/90",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T06:55"
      },
      {
        "id": 2,
        "title": "International Trade Negotiations Shift Dynamics in Trans-Atlantic Markets",
        "badge": "TRADE",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-red-700/60 via-rose-800/60 to-red-950/65 hover:from-red-800/60 hover:to-rose-850/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T05:32"
      },
      {
        "id": 3,
        "title": "Diplomatic Breakthrough Achieved in Regional Peace Talks",
        "badge": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-amber-400/60 via-yellow-500/60 to-amber-600/60 hover:from-amber-500/60 hover:to-yellow-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T04:09"
      },
      {
        "id": 4,
        "title": "Global Supply Chain Resilience Tested by New Maritime Logistics Rules",
        "badge": "LOGISTICS",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-orange-400/60 via-orange-500/60 to-red-500/60 hover:from-orange-500/60 hover:to-red-600/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T02:46"
      },
      {
        "id": 5,
        "title": "Cross-Border Energy Grids Expand Across European and Asian Corridors",
        "badge": "ENERGY",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-emerald-600/60 via-teal-600/60 to-green-700/60 hover:from-emerald-700/60 hover:to-green-800/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T01:23"
      },
      {
        "id": 6,
        "title": "Metropolitan Megacities Invest Heavily in Sustainable Urban Infrastructure",
        "badge": "URBAN",
        "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=600&q=80",
        "bg": "bg-gradient-to-b from-blue-600/60 via-indigo-700/60 to-slate-800/60 hover:from-blue-700/60 hover:to-indigo-900/60",
        "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "date": "2026-11-19T00:00"
      }
    ],
    "top": {
      "leftA": {
        "articleId": "the-feed-global-alliances-shift-as-diplomatic-summits-address-security-concerns",
        "date": "2026-11-19T13:50",
        "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Geopolitics",
        "title": "Global Alliances Shift as Diplomatic Summits Address Security Concerns",
        "tag": "GEOPOLITICS"
      },
      "leftB": {
        "articleId": "the-feed-international-negotiators-reach-consensus-on-regional-trade-pacts",
        "date": "2026-11-19T12:27",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        "alt": "Diplomacy",
        "title": "International Negotiators Reach Consensus on Regional Trade Pacts",
        "tag": "DIPLOMACY"
      },
      "hero": {
        "articleId": "the-feed-the-new-global-architecture-navigating-economic-shifts-and-cross-border-security",
        "date": "2026-11-19T11:04",
        "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        "alt": "World Affairs",
        "title": "The New Global Architecture: Navigating Economic Shifts and Cross-Border Security",
        "subtitle": "An in-depth look at how international institutions and leaders are confronting complex geopolitical challenges in 2026.",
        "tag": "WORLD SPECIAL REPORT"
      },
      "rightA": {
        "articleId": "the-feed-global-markets-respond-to-multilateral-financial-coordination",
        "date": "2026-11-19T09:41",
        "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80",
        "alt": "Economy",
        "title": "Global Markets Respond to Multilateral Financial Coordination",
        "tag": "ECONOMY"
      },
      "rightB": {
        "articleId": "the-feed-maritime-trade-routes-adapt-to-modern-logistics-protocols",
        "date": "2026-11-19T08:18",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
        "alt": "Supply Chain",
        "title": "Maritime Trade Routes Adapt to Modern Logistics Protocols",
        "tag": "LOGISTICS"
      }
    },
    "spotlight": {
      "articleId": "the-feed-shifting-alliances-how-modern-geopolitical-strategy-is-reshaping-international-b",
      "date": "2026-11-18T22:37",
      "tag": "GEOPOLITICS",
      "title": "Shifting Alliances: How Modern Geopolitical Strategy Is Reshaping International Borders and Trade Routes",
      "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80"
    },
    "trending": [
      {
        "articleId": "the-feed-international-maritime-corridors-face-increased-security-oversight",
        "date": "2026-11-18T21:14",
        "title": "International Maritime Corridors Face Increased Security Oversight",
        "tag": "MARITIME",
        "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "the-feed-global-foreign-ministers-meet-to-address-regional-stability",
        "date": "2026-11-18T19:51",
        "title": "Global Foreign Ministers Meet to Address Regional Stability",
        "tag": "DIPLOMACY",
        "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
      },
      {
        "articleId": "the-feed-cross-border-infrastructure-investments-reach-record-highs",
        "date": "2026-11-18T18:28",
        "title": "Cross-Border Infrastructure Investments Reach Record Highs",
        "tag": "INFRASTRUCTURE",
        "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    "person": {
      "label": "ANALYST OF THE WEEK",
      "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      "alt": "Geopolitics Expert",
      "name": "Dr. Henrik Lindqvist",
      "role": "Global Affairs Analyst",
      "bio": "Specializing in transatlantic security frameworks, international trade pacts, and diplomatic strategy..."
    },
    "blocks": [
      {
        "key": "geopolitics",
        "reverse": false,
        "big": [
          {
            "articleId": "the-feed-global-summits-focus-on-long-term-stability-and-regional-security",
            "date": "2026-11-18T17:05",
            "tag": "DIPLOMACY",
            "title": "Global Summits Focus on Long-Term Stability and Regional Security",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "the-feed-cross-border-defense-frameworks-modernize-for-digital-era-threats",
            "date": "2026-11-18T15:42",
            "tag": "SECURITY",
            "title": "Cross-Border Defense Frameworks Modernize for Digital Era Threats",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "the-feed-new-bilateral-pacts-signed-in-european-capital-talks",
            "date": "2026-11-18T14:19",
            "tag": "TREATIES",
            "title": "New Bilateral Pacts Signed in European Capital Talks",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "the-feed-tariff-adjustments-impact-trans-atlantic-manufacturing-sectors",
            "date": "2026-11-18T12:56",
            "tag": "TRADE",
            "title": "Tariff Adjustments Impact Trans-Atlantic Manufacturing Sectors",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "the-feed-cross-border-pipelines-secure-alternative-supplies-for-winter",
            "date": "2026-11-18T11:33",
            "tag": "ENERGY",
            "title": "Cross-Border Pipelines Secure Alternative Supplies for Winter",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "the-feed-global-accord-sets-ambitious-benchmarks-for-carbon-reduction",
            "date": "2026-11-18T10:10",
            "tag": "CLIMATE",
            "title": "Global Accord Sets Ambitious Benchmarks for Carbon Reduction",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "the-feed-strategic-partnerships-formed-to-counter-maritime-piracy",
            "date": "2026-11-18T08:47",
            "tag": "ALLIANCES",
            "title": "Strategic Partnerships Formed to Counter Maritime Piracy",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "the-feed-inflation-trends-diverge-across-major-global-economies",
            "date": "2026-11-18T07:24",
            "tag": "ECONOMY",
            "title": "Inflation Trends Diverge Across Major Global Economies",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "the-feed-g20-ministers-outline-priorities-for-financial-resilience",
            "date": "2026-11-18T06:01",
            "tag": "LEADERSHIP",
            "title": "G20 Ministers Outline Priorities for Financial Resilience",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "the-feed-immigration-frameworks-revised-across-western-nations",
            "date": "2026-11-18T04:38",
            "tag": "POLICY",
            "title": "Immigration Frameworks Revised Across Western Nations",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          }
        ]
      },
      {
        "key": "economy",
        "reverse": true,
        "big": [
          {
            "articleId": "the-feed-central-banks-balance-interest-rates-against-growth-projections",
            "date": "2026-11-18T03:15",
            "tag": "ECONOMY",
            "title": "Central Banks Balance Interest Rates Against Growth Projections",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80"
          },
          {
            "articleId": "the-feed-megaprojects-connect-transcontinental-freight-and-passenger-lines",
            "date": "2026-11-18T01:52",
            "tag": "INFRASTRUCTURE",
            "title": "Megaprojects Connect Transcontinental Freight and Passenger Lines",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80"
          }
        ],
        "small": [
          {
            "articleId": "the-feed-tech-stocks-stabilize-following-global-regulatory-reviews",
            "date": "2026-11-18T00:29",
            "tag": "MARKETS",
            "title": "Tech Stocks Stabilize Following Global Regulatory Reviews",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "the-feed-port-authorities-upgrade-automation-to-ease-congestion",
            "date": "2026-11-17T23:06",
            "tag": "LOGISTICS",
            "title": "Port Authorities Upgrade Automation to Ease Congestion",
            "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "the-feed-foreign-exchange-reserves-shift-amid-diversification-push",
            "date": "2026-11-17T21:43",
            "tag": "CURRENCY",
            "title": "Foreign Exchange Reserves Shift Amid Diversification Push",
            "img": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "the-feed-renewable-energy-investments-outpace-fossil-fuels-globally",
            "date": "2026-11-17T20:20",
            "tag": "ENERGY",
            "title": "Renewable Energy Investments Outpace Fossil Fuels Globally",
            "img": "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "the-feed-semiconductor-manufacturing-hubs-spread-across-three-continents",
            "date": "2026-11-17T18:57",
            "tag": "TECH",
            "title": "Semiconductor Manufacturing Hubs Spread Across Three Continents",
            "img": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "the-feed-economic-forum-highlights-need-for-resilient-supply-chains",
            "date": "2026-11-17T17:34",
            "tag": "SUMMIT",
            "title": "Economic Forum Highlights Need for Resilient Supply Chains",
            "img": "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "the-feed-remote-cross-border-work-policies-standardize-globally",
            "date": "2026-11-17T16:11",
            "tag": "LABOR",
            "title": "Remote Cross-Border Work Policies Standardize Globally",
            "img": "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=400&q=80"
          },
          {
            "articleId": "the-feed-economists-predict-moderate-growth-heading-into-next-year",
            "date": "2026-11-17T14:48",
            "tag": "FUTURE",
            "title": "Economists Predict Moderate Growth Heading Into Next Year",
            "img": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80"
          }
        ]
      }
    ]
  }
};
