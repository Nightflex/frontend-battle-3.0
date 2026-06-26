import React, { useState, useEffect } from 'react';

// Native SVG paths for required icons
const CogIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.43l-1.003.828c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.43l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
  </svg>
);

const CubeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
  </svg>
);

const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.602 10.602Z" />
  </svg>
);

const TrendingIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" />
  </svg>
);

const featureData = [
  {
    id: 0,
    title: 'AI Semantic Search',
    description: 'Instant, context-aware semantic search across your entire codebase and files. Our custom local indexing engine parses semantic intent directly without blocking threads.',
    tag: 'SEARCH',
    icon: SearchIcon,
    gridClass: 'lg:col-span-2 lg:row-span-1',
    metric: '94ms avg',
  },
  {
    id: 1,
    title: 'Real-time Metrics',
    description: 'Track code changes, build velocity, and performance regressions continuously.',
    tag: 'ANALYTICS',
    icon: TrendingIcon,
    gridClass: 'lg:col-span-1 lg:row-span-1',
    metric: '+48% speedup',
  },
  {
    id: 2,
    title: 'Modular Block Architecture',
    description: 'Deconstruct codebases into sandboxed components.',
    tag: 'MODULARITY',
    icon: CubeIcon,
    gridClass: 'lg:col-span-1 lg:row-span-1',
    metric: '0kb lock-in',
  },
  {
    id: 3,
    title: 'Automated Orchestration',
    description: 'Configure multi-threaded triggers, schedule background cron routines, and manage systems with an intuitive flow coordinator. Run CI pipelines in isolated virtual runtimes.',
    tag: 'AUTOMATION',
    icon: CogIcon,
    gridClass: 'lg:col-span-2 lg:row-span-1',
    metric: '99.99% uptime',
  },
];

export default function BentoAccordionWrapper() {
  const [isDesktop, setIsDesktop] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    // Check viewport width initially and on resize
    const checkViewport = () => {
      setIsDesktop(window.innerWidth >= 1024); // lg breakpoint
    };
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  return (
    <div className="w-full transition-all duration-reflow-custom ease-in-out-custom">
      {isDesktop ? (
        /* DESKTOP BENTO GRID LAYOUT (lg and up) */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {featureData.map((item, idx) => {
            const Icon = item.icon;
            const isActive = activeIndex === idx;
            return (
              <article
                key={item.id}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`group relative rounded-2xl border bg-[#114C5A]/10 p-8 flex flex-col justify-between overflow-hidden transition-all duration-hover-custom ease-out-custom transform ${item.gridClass} ${
                  isActive
                    ? 'border-mystic-mint bg-[#114C5A]/30 shadow-[0_0_24px_rgba(217,232,226,0.06)] -translate-y-1'
                    : 'border-[#114C5A]/30 hover:border-mystic-mint/40 hover:-translate-y-0.5'
                }`}
              >
                {/* Background decorative gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br from-[#114C5A]/20 via-transparent to-transparent opacity-0 transition-opacity duration-hover-custom ease-out-custom group-hover:opacity-100 pointer-events-none`}
                />

                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-6">
                    <span className="text-xs font-mono font-bold tracking-widest text-[#FFC801] bg-[#FFC801]/10 px-2.5 py-1 rounded-md">
                      {item.tag}
                    </span>
                    <span className="text-xs font-mono text-[#D9E8E2]/60">
                      {item.metric}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-heading text-[#F1F6F4] mb-3 flex items-center gap-3">
                    <span className={`p-2 rounded-lg transition-colors duration-hover-custom ease-out-custom ${
                      isActive ? 'bg-[#FFC801]/20 text-[#FFC801]' : 'bg-[#114C5A]/30 text-[#D9E8E2]'
                    }`}>
                      <Icon />
                    </span>
                    {item.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#D9E8E2]/80">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#114C5A]/20 flex justify-between items-center text-xs font-mono text-[#D9E8E2]/40 relative z-10">
                  <span>SYSTEM STATUS: STABLE</span>
                  <span className={`transition-colors duration-hover-custom ease-out-custom ${isActive ? 'text-[#FFC801]' : ''}`}>
                    LEARN MORE →
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        /* MOBILE ACCORDION LAYOUT (below lg) */
        <div className="flex flex-col gap-3 max-w-xl mx-auto px-4">
          {featureData.map((item, idx) => {
            const Icon = item.icon;
            const isOpen = activeIndex === idx;

            return (
              <article
                key={item.id}
                className={`border rounded-xl bg-[#114C5A]/10 overflow-hidden transition-all duration-hover-custom ease-out-custom ${
                  isOpen ? 'border-mystic-mint bg-[#114C5A]/20' : 'border-[#114C5A]/30'
                }`}
              >
                {/* Accordion Header */}
                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-center gap-3 text-base font-bold font-heading text-[#F1F6F4]">
                    <span className={`p-1.5 rounded-md ${
                      isOpen ? 'bg-[#FFC801]/20 text-[#FFC801]' : 'bg-[#114C5A]/30 text-[#D9E8E2]'
                    }`}>
                      <Icon />
                    </span>
                    {item.title}
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-[#FFC801]/80 bg-[#FFC801]/10 px-1.5 py-0.5 rounded">
                      {item.tag}
                    </span>
                    <svg
                      className={`w-5 h-5 text-[#D9E8E2] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>

                {/* Accordion Content wrapper utilizing CSS Grid to animate heights smoothly under 300ms without JS measurements */}
                <div
                  className={`grid transition-all duration-300 ease-in-out-custom ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="p-5 pt-0 border-t border-[#114C5A]/20 text-sm text-[#D9E8E2]/80 space-y-4">
                      <p>{item.description}</p>
                      <div className="flex justify-between items-center text-[10px] font-mono text-[#D9E8E2]/50">
                        <span>METRIC: {item.metric}</span>
                        <span>STATUS: ACTIVE</span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
