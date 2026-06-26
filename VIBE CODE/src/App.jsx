import React from 'react';
import BentoAccordionWrapper from './components/BentoAccordionWrapper';
import PricingTable from './components/PricingTable';

// Native SVG Assets for Integration
const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.602 10.602Z" />
  </svg>
);

const TrendingIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" />
  </svg>
);

const CogIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.43l-1.003.828c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.43l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
  </svg>
);

const CubeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
  </svg>
);

// Eager-loaded vector graphic component to prevent CLS (explicit width and height aspect ratio)
function HeroVisual() {
  return (
    <figure className="w-full max-w-4xl mx-auto rounded-2xl border border-[#114C5A]/50 bg-[#114C5A]/10 p-4 select-none relative overflow-hidden shadow-2xl animate-slide-up delay-150">
      {/* Top Bar simulating a terminal window */}
      <header className="flex items-center justify-between border-b border-[#114C5A]/30 pb-3 mb-4">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-rose-500/80" />
          <div className="w-3 h-3 rounded-full bg-amber-500/80" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
        </div>
        <div className="text-[10px] font-mono text-[#D9E8E2]/50 tracking-wider">
          AETHEROS ~ CLUSTER-RUNNER-US-EAST.sh
        </div>
        <div className="w-12 h-1 bg-transparent" />
      </header>

      {/* SVG Dashboard Mockup */}
      <svg
        viewBox="0 0 800 400"
        className="w-full h-auto bg-[#172836]/60 rounded-lg overflow-hidden border border-[#114C5A]/20"
        aria-label="AetherOS Developer Interface illustration"
        width="800"
        height="400"
      >
        {/* Terminal Grid Background */}
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#114C5A" strokeWidth="0.5" strokeOpacity="0.2" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Sidebar Mockup */}
        <rect x="0" y="0" width="60" height="400" fill="#114C5A" fillOpacity="0.15" stroke="#114C5A" strokeWidth="1" strokeOpacity="0.3" />
        {/* Sidebar Icons */}
        <circle cx="30" cy="40" r="12" fill="#D9E8E2" fillOpacity="0.1" />
        <rect x="24" y="34" width="12" height="12" rx="2" fill="#FFC801" />
        <circle cx="30" cy="100" r="10" fill="#D9E8E2" fillOpacity="0.15" />
        <circle cx="30" cy="160" r="10" fill="#D9E8E2" fillOpacity="0.15" />
        <circle cx="30" cy="220" r="10" fill="#D9E8E2" fillOpacity="0.15" />

        {/* Metrics Box (Upper Right) */}
        <rect x="520" y="30" width="250" height="100" rx="8" fill="#114C5A" fillOpacity="0.2" stroke="#D9E8E2" strokeWidth="1" strokeOpacity="0.2" />
        <text x="540" y="60" fill="#D9E8E2" fillOpacity="0.6" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">NETWORK VELOCITY</text>
        <text x="540" y="95" fill="#FF9932" fontSize="28" fontFamily="JetBrains Mono" fontWeight="extrabold">2.4 Gb/s</text>
        
        {/* Memory Box (Lower Right) */}
        <rect x="520" y="150" width="250" height="220" rx="8" fill="#114C5A" fillOpacity="0.2" stroke="#114C5A" strokeWidth="1" strokeOpacity="0.5" />
        <text x="540" y="180" fill="#D9E8E2" fillOpacity="0.6" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">CONTAINER ALLOCATION</text>
        {/* Grid dots simulating graph */}
        <circle cx="560" cy="230" r="5" fill="#FFC801" />
        <circle cx="600" cy="250" r="5" fill="#FF9932" />
        <circle cx="640" cy="220" r="5" fill="#FFC801" />
        <circle cx="680" cy="280" r="5" fill="#FFC801" />
        <circle cx="720" cy="240" r="5" fill="#D9E8E2" />
        {/* Smooth path */}
        <path d="M 560 230 Q 600 250 640 220 T 720 240" fill="none" stroke="#FFC801" strokeWidth="2" />

        {/* Code Editor Window (Left Main) */}
        <rect x="80" y="30" width="420" height="340" rx="8" fill="#114C5A" fillOpacity="0.08" stroke="#114C5A" strokeWidth="1" strokeOpacity="0.4" />
        {/* Editor Code Lines */}
        <text x="100" y="70" fill="#FF9932" fontSize="12" fontFamily="JetBrains Mono" fontWeight="500">import</text>
        <text x="150" y="70" fill="#D9E8E2" fontSize="12" fontFamily="JetBrains Mono">{"{ workspace } from 'aether-core';"}</text>
        
        <text x="100" y="100" fill="#D9E8E2" fillOpacity="0.4" fontSize="12" fontFamily="JetBrains Mono">02</text>
        <text x="120" y="100" fill="#FFC801" fontSize="12" fontFamily="JetBrains Mono">const</text>
        <text x="165" y="100" fill="#D9E8E2" fontSize="12" fontFamily="JetBrains Mono">config = workspace.configureNode({`{`}</text>

        <text x="100" y="130" fill="#D9E8E2" fillOpacity="0.4" fontSize="12" fontFamily="JetBrains Mono">03</text>
        <text x="140" y="130" fill="#D9E8E2" fontSize="12" fontFamily="JetBrains Mono">cluster: "us-east-runner-04",</text>
        
        <text x="100" y="160" fill="#D9E8E2" fillOpacity="0.4" fontSize="12" fontFamily="JetBrains Mono">04</text>
        <text x="140" y="160" fill="#FF9932" fontSize="12" fontFamily="JetBrains Mono">hotReload: true,</text>

        <text x="100" y="190" fill="#D9E8E2" fillOpacity="0.4" fontSize="12" fontFamily="JetBrains Mono">05</text>
        <text x="140" y="190" fill="#D9E8E2" fontSize="12" fontFamily="JetBrains Mono">engine: "semantic-ai-v4"</text>

        <text x="100" y="220" fill="#D9E8E2" fillOpacity="0.4" fontSize="12" fontFamily="JetBrains Mono">06</text>
        <text x="120" y="220" fill="#D9E8E2" fontSize="12" fontFamily="JetBrains Mono">{"});"}</text>

        {/* Animated code cursor mock */}
        <rect x="120" y="235" width="8" height="15" fill="#FFC801" fillOpacity="0.8" />
        
        {/* Terminal Run Output */}
        <rect x="100" y="270" width="380" height="80" rx="4" fill="#172836" fillOpacity="0.9" stroke="#114C5A" strokeWidth="1" strokeOpacity="0.6" />
        <text x="115" y="295" fill="#D9E8E2" fillOpacity="0.5" fontSize="10" fontFamily="JetBrains Mono">$ aether run --cluster</text>
        <text x="115" y="315" fill="#58c979" fontSize="10" fontFamily="JetBrains Mono">✔ Compiling modules successfully [240ms]</text>
        <text x="115" y="335" fill="#FFC801" fontSize="10" fontFamily="JetBrains Mono">▶ Streaming metrics in real-time...</text>
      </svg>
    </figure>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#172836] text-[#F1F6F4] flex flex-col justify-between selection:bg-[#FFC801] selection:text-[#172836] transition-all duration-reflow-custom ease-in-out-custom">
      
      {/* 1. Header (Semantic Navigation) */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#172836]/75 border-b border-[#114C5A]/30 w-full animate-fade-in">
        <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between">
          
          {/* Logo Placeholder */}
          <a href="#" className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC801] rounded-lg">
            <span className="p-2 rounded-xl bg-[#114C5A]/50 border border-[#114C5A]/80 text-[#FFC801] transition-transform duration-hover-custom ease-out-custom group-hover:scale-105">
              <CubeIcon />
            </span>
            <span className="font-heading font-extrabold text-lg tracking-tight text-[#F1F6F4]">
              Aether<span className="text-[#FFC801]">OS</span>
            </span>
          </a>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-mono tracking-wider">
            <a href="#features" className="text-[#D9E8E2]/70 hover:text-white transition-colors duration-hover-custom ease-out-custom">
              01. FEATURES
            </a>
            <a href="#pricing" className="text-[#D9E8E2]/70 hover:text-white transition-colors duration-hover-custom ease-out-custom">
              02. DEPLOYMENT
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-[#D9E8E2]/70 hover:text-white transition-colors duration-hover-custom ease-out-custom">
              03. SOURCE
              <TrendingIcon />
            </a>
          </nav>

          {/* Header Action Button */}
          <div>
            <a
              href="#pricing"
              className="px-5 py-2.5 rounded-lg text-xs font-mono font-bold tracking-wide uppercase border border-[#114C5A]/80 bg-[#114C5A]/25 text-[#D9E8E2] hover:text-white hover:bg-[#114C5A]/50 transition-all duration-hover-custom ease-out-custom"
            >
              LAUNCH RUNTME
            </a>
          </div>
        </div>
      </header>

      {/* 2. Main Body Container (Semantic Main) */}
      <main className="flex-1 w-full">
        
        {/* Section 1: Hero Area */}
        <section className="relative w-full py-16 md:py-24 px-6 text-center overflow-hidden border-b border-[#114C5A]/20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(17,76,90,0.15),transparent_65%)] pointer-events-none" />
          
          <div className="max-w-4xl mx-auto space-y-8 relative z-10">
            {/* Tagline */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#114C5A]/30 border border-[#114C5A]/60 text-xs font-mono text-[#D9E8E2] animate-fade-in">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF9932] animate-ping" />
              <span>AetherOS v4.12 Released: Virtual Container Engine</span>
            </div>

            {/* Bold Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold tracking-tight text-[#F1F6F4] leading-tight max-w-3xl mx-auto animate-slide-up">
              Orchestrate development in <span className="text-[#FFC801]">sandboxed</span> modules.
            </h1>

            {/* Subparagraph */}
            <p className="text-base sm:text-lg text-[#D9E8E2]/80 font-sans max-w-2xl mx-auto leading-relaxed animate-slide-up delay-75">
              Compile, deploy, and index modular codebases locally. Use inline semantic AI search to inspect function calls without leaving your environment. 
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4 animate-slide-up delay-100">
              {/* Prominent Forsythia CTA */}
              <a
                href="#pricing"
                className="w-full sm:w-auto px-8 py-4 rounded-xl text-xs font-mono font-bold tracking-widest uppercase bg-[#FFC801] text-[#172836] hover:bg-[#FFC801]/90 shadow-lg shadow-[#FFC801]/10 transform hover:translate-y-[-1px] transition-all duration-hover-custom ease-out-custom flex items-center justify-center gap-2"
              >
                DEPLOY ENVIRONMENT
                <CogIcon />
              </a>

              {/* Secondary CTA */}
              <a
                href="#features"
                className="w-full sm:w-auto px-8 py-4 rounded-xl text-xs font-mono font-bold tracking-widest uppercase bg-[#114C5A]/30 text-[#D9E8E2] hover:bg-[#114C5A]/50 border border-[#114C5A]/50 transform hover:translate-y-[-1px] transition-all duration-hover-custom ease-out-custom flex items-center justify-center gap-2"
              >
                EXPLORE FEATURES
                <SearchIcon />
              </a>
            </div>

            {/* Eager-loaded Hero Element preventing CLS */}
            <div className="pt-8">
              <HeroVisual />
            </div>
          </div>
        </section>

        {/* Section 2: Features Section with Bento Accordion Wrapper */}
        <section id="features" className="py-20 md:py-28 px-6 bg-[#172836] border-b border-[#114C5A]/20">
          <div className="max-w-6xl mx-auto mb-16 text-center md:text-left flex flex-col md:flex-row items-end justify-between gap-6">
            <div className="max-w-xl">
              <span className="text-xs font-mono tracking-widest text-[#FF9932] uppercase font-bold">
                CORE UTILITIES
              </span>
              <h2 className="text-3xl font-bold font-heading text-white mt-2 leading-tight">
                Designed for speed. Structured for scalability.
              </h2>
            </div>
            <p className="text-sm text-[#D9E8E2]/70 max-w-md font-sans leading-relaxed">
              Transition instantly from isolated single file inspection models to highly parallel server clusters. Switch sizes on the fly to see code responsiveness.
            </p>
          </div>

          {/* Responsive Bento Accordion wrapper */}
          <BentoAccordionWrapper />
        </section>

        {/* Section 3: Pricing Section with State Isolated Pricing Table */}
        <section id="pricing" className="py-20 md:py-28 px-6 bg-[#114C5A]/5">
          <div className="max-w-6xl mx-auto mb-10 text-center">
            <span className="text-xs font-mono tracking-widest text-[#FFC801] uppercase font-bold">
              TRANSPARENT PRICING
            </span>
            <h2 className="text-3xl font-bold font-heading text-white mt-2">
              Scaling plans designed for you
            </h2>
            <p className="text-sm text-[#D9E8E2]/60 mt-3 max-w-xl mx-auto">
              Compare regional currencies dynamically. Click below to switch without incurring parent re-rendering overheads.
            </p>
          </div>

          {/* Pricing Table component */}
          <PricingTable />
        </section>

      </main>

      {/* 3. Footer Area (Semantic Footer) */}
      <footer className="w-full border-t border-[#114C5A]/30 py-12 bg-[#172836]">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo & Copyright */}
          <div className="flex items-center gap-3">
            <span className="p-1.5 rounded-lg bg-[#114C5A]/40 text-[#FFC801]">
              <CubeIcon />
            </span>
            <span className="text-sm text-[#D9E8E2]/60 font-sans font-medium">
              &copy; {new Date().getFullYear()} AetherOS Technologies. Open-source under MIT.
            </span>
          </div>

          {/* Legal / Social Links */}
          <nav className="flex flex-wrap justify-center gap-8 text-xs font-mono tracking-wide text-[#D9E8E2]/40">
            <a href="#" className="hover:text-white transition-colors duration-hover-custom ease-out-custom">
              PRIVACY POLICY
            </a>
            <a href="#" className="hover:text-white transition-colors duration-hover-custom ease-out-custom">
              TERMS OF SERVICE
            </a>
            <a href="#" className="hover:text-white transition-colors duration-hover-custom ease-out-custom flex items-center gap-1">
              STATUS
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
            </a>
          </nav>

        </div>
      </footer>

    </div>
  );
}
