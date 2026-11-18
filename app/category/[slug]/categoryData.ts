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
  }
};
