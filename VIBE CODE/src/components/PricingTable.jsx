import React, { useState, useEffect, useRef } from 'react';

// Pricing Configuration Matrix
// Dynamic rates, tier info, and features. No hardcoding in markup.
const pricingConfig = {
  currencies: [
    { code: 'USD', symbol: '$', name: 'US Dollar' },
    { code: 'EUR', symbol: '€', name: 'Euro' },
    { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
  ],
  intervals: [
    { code: 'monthly', label: 'Monthly' },
    { code: 'annual', label: 'Annually (-20%)' },
  ],
  tiers: [
    {
      id: 'basic',
      name: 'Starter Workspace',
      description: 'Ideal for indie developers, hobbyists, and small teams launching new apps.',
      features: [
        '3 Active container workspaces',
        'AI Semantic Search (50 queries/day)',
        'Modular block architectures (up to 5)',
        'Basic build reports & core metrics',
        'Community Discord assistance',
      ],
      rates: {
        USD: 19,
        EUR: 17,
        INR: 1499,
      },
    },
    {
      id: 'pro',
      name: 'Professional Dev',
      description: 'Perfect for scaling developers and teams needing maximum velocity and analytics.',
      features: [
        'Unlimited active container workspaces',
        'Uncapped AI Semantic Search queries',
        'Unlimited modular block architectures',
        'Real-time metrics & automated CI crons',
        'Priority Slack & Email support (1hr SLA)',
        'Team access controls and audit logs',
      ],
      rates: {
        USD: 49,
        EUR: 45,
        INR: 3999,
      },
      popular: true,
    },
    {
      id: 'enterprise',
      name: 'Custom Enterprise',
      description: 'Tailored solutions for organizations requiring dedicated runners and custom SLAs.',
      features: [
        'Dedicated virtual cluster runners',
        'SAML/SSO & advanced Active Directory',
        '24/7 Dedicated VIP Phone & Slack support',
        'Custom Uptime & performance SLAs',
        'On-premise deploy or VPC isolation',
        'White-glove migration services',
      ],
      rates: {
        USD: 149,
        EUR: 135,
        INR: 11999,
      },
    },
  ],
};

// Create a state isolation store (Pub-Sub pattern)
const createPricingStore = () => {
  let currency = 'USD';
  let interval = 'monthly';
  const subscribers = new Set();

  const subscribe = (callback) => {
    subscribers.add(callback);
    return () => subscribers.delete(callback);
  };

  const notify = () => {
    subscribers.forEach((cb) => cb(currency, interval));
  };

  return {
    getCurrency: () => currency,
    getInterval: () => interval,
    setCurrency: (val) => {
      if (currency !== val) {
        currency = val;
        notify();
      }
    },
    setInterval: (val) => {
      if (interval !== val) {
        interval = val;
        notify();
      }
    },
    subscribe,
  };
};

// Isolated Currency Selector Component
function CurrencySelector({ store }) {
  const [activeCode, setActiveCode] = useState(store.getCurrency());

  useEffect(() => {
    return store.subscribe((currency) => {
      setActiveCode(currency);
    });
  }, [store]);

  return (
    <div className="inline-flex rounded-xl p-1 bg-[#114C5A]/20 border border-[#114C5A]/30">
      {pricingConfig.currencies.map((curr) => {
        const isActive = activeCode === curr.code;
        return (
          <button
            key={curr.code}
            onClick={() => store.setCurrency(curr.code)}
            className={`px-4 py-2 text-xs font-mono font-medium rounded-lg transition-all duration-hover-custom ease-out-custom ${
              isActive
                ? 'bg-[#FFC801] text-[#172836] font-bold shadow-sm'
                : 'text-[#D9E8E2] hover:bg-[#114C5A]/30 hover:text-white'
            }`}
          >
            {curr.code}
          </button>
        );
      })}
    </div>
  );
}

// Isolated Billing Interval Selector Component
function IntervalToggle({ store }) {
  const [activeInterval, setActiveInterval] = useState(store.getInterval());

  useEffect(() => {
    return store.subscribe((_, interval) => {
      setActiveInterval(interval);
    });
  }, [store]);

  const isMonthly = activeInterval === 'monthly';

  return (
    <div className="flex items-center gap-3">
      <span className={`text-sm font-sans transition-colors duration-hover-custom ease-out-custom ${isMonthly ? 'text-[#FFC801] font-semibold' : 'text-[#D9E8E2]/60'}`}>
        Monthly Billing
      </span>
      <button
        type="button"
        onClick={() => store.setInterval(isMonthly ? 'annual' : 'monthly')}
        className="w-12 h-6 rounded-full bg-[#114C5A]/30 border border-[#114C5A]/50 relative flex items-center p-0.5 transition-colors duration-hover-custom ease-out-custom focus:outline-none"
        aria-label="Toggle billing duration"
      >
        <div
          className={`w-4.5 h-4.5 rounded-full bg-[#FFC801] shadow-md transform transition-transform duration-hover-custom ease-out-custom ${
            isMonthly ? 'translate-x-0.5' : 'translate-x-6'
          }`}
        />
      </button>
      <span className={`text-sm font-sans transition-colors duration-hover-custom ease-out-custom ${!isMonthly ? 'text-[#FFC801] font-semibold' : 'text-[#D9E8E2]/60'}`}>
        Annual Billing
        <span className="text-[10px] text-[#FF9932] font-semibold font-mono bg-[#FF9932]/15 px-1.5 py-0.5 rounded ml-1.5">
          -20%
        </span>
      </span>
    </div>
  );
}

// Isolated Pricing Node utilizing refs to directly modify the DOM element content
// without triggering React component rendering.
function PriceTextNode({ tier, store }) {
  const priceRef = useRef(null);

  useEffect(() => {
    const updateDOMPrice = (currency, interval) => {
      const baseRate = tier.rates[currency];
      const selectedCurrency = pricingConfig.currencies.find(c => c.code === currency);
      const symbol = selectedCurrency ? selectedCurrency.symbol : '$';
      
      let finalPrice = baseRate;
      let totalAnnualInfo = '';

      if (interval === 'annual') {
        // Apply flat 20% discount multiplier for annual
        finalPrice = Math.round(baseRate * 0.8);
        totalAnnualInfo = `${symbol}${Math.round(finalPrice * 12).toLocaleString()}/year`;
      }

      if (priceRef.current) {
        priceRef.current.innerHTML = `
          <div class="flex items-baseline justify-center">
            <span class="text-2xl font-bold font-mono text-[#D9E8E2]/60 mr-1">${symbol}</span>
            <span class="text-5xl font-extrabold font-mono tracking-tight text-[#FFC801]">${finalPrice.toLocaleString()}</span>
            <span class="text-sm font-sans text-[#D9E8E2]/50 ml-2">/ month</span>
          </div>
          ${
            interval === 'annual'
              ? `<div class="text-xs font-mono text-[#FF9932]/90 mt-1 h-4">Billed ${totalAnnualInfo}</div>`
              : `<div class="text-xs font-mono text-transparent mt-1 h-4">Monthly schedule</div>`
          }
        `;
      }
    };

    // Initialize DOM state
    updateDOMPrice(store.getCurrency(), store.getInterval());

    // Subscribe to changes
    return store.subscribe(updateDOMPrice);
  }, [tier, store]);

  return (
    <div ref={priceRef} className="py-6 flex flex-col justify-center items-center min-h-[96px] select-none" />
  );
}

export default function PricingTable() {
  // Create store once on initialization
  const storeRef = useRef(createPricingStore());
  const store = storeRef.current;

  // Track parent renders to prove re-render guardrail works
  const renderCounterRef = useRef(0);
  renderCounterRef.current += 1;

  const parentCounterRef = useRef(null);

  useEffect(() => {
    if (parentCounterRef.current) {
      parentCounterRef.current.textContent = renderCounterRef.current;
    }
  });

  return (
    <article className="w-full max-w-6xl mx-auto py-12 px-4 transition-all duration-reflow-custom ease-in-out-custom">
      
      {/* Header controls inside pricing wrapper */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 border-b border-[#114C5A]/30 pb-8">
        <div className="text-left">
          <p className="text-xs font-mono tracking-widest text-[#D9E8E2]/60 uppercase mb-1">
            Flexible Licensing System
          </p>
          <h3 className="text-2xl font-bold font-heading text-white">
            Choose your deployment model
          </h3>
        </div>

        {/* Controls - These execute changes locally without re-rendering parent structure */}
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <CurrencySelector store={store} />
          <IntervalToggle store={store} />
        </div>
      </div>

      {/* Render Counter Validation badge */}
      <div className="flex items-center justify-center gap-2 mb-8 bg-[#114C5A]/20 border border-[#114C5A]/45 rounded-lg px-4 py-2 w-fit mx-auto select-none">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-xs font-mono text-[#D9E8E2]">
          Parent Container Render Count: <span ref={parentCounterRef} className="font-extrabold text-[#FFC801]">1</span>
        </span>
        <span className="text-[10px] bg-[#D9E8E2]/10 text-[#D9E8E2]/80 px-1.5 py-0.5 rounded font-mono ml-2">
          STATE ISOLATED
        </span>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {pricingConfig.tiers.map((tier) => {
          return (
            <section
              key={tier.id}
              className={`relative flex flex-col justify-between rounded-2xl p-8 border bg-[#114C5A]/10 transition-all duration-hover-custom ease-out-custom ${
                tier.popular
                  ? 'border-mystic-mint ring-1 ring-mystic-mint/30 shadow-[0_8px_32px_rgba(17,76,90,0.25)] md:-translate-y-2'
                  : 'border-[#114C5A]/30 hover:border-[#114C5A]/60'
              }`}
            >
              {tier.popular && (
                <div className="absolute top-0 right-8 transform -translate-y-1/2">
                  <span className="bg-[#FFC801] text-[#172836] text-[10px] font-mono font-bold tracking-wider uppercase px-3 py-1 rounded-full shadow-sm">
                    MOST POPULAR
                  </span>
                </div>
              )}

              {/* Card Header */}
              <div>
                <h4 className="text-lg font-bold font-heading text-[#F1F6F4]">{tier.name}</h4>
                <p className="text-xs text-[#D9E8E2]/60 mt-2 min-h-[36px]">{tier.description}</p>
                
                {/* Isolated Pricing display updates directly inside ref */}
                <PriceTextNode tier={tier} store={store} />

                {/* Features List */}
                <ul className="space-y-3.5 mt-6 border-t border-[#114C5A]/25 pt-6 text-left">
                  {tier.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start text-xs text-[#D9E8E2]/90 gap-2.5">
                      <svg
                        className="w-4 h-4 text-[#FFC801] shrink-0 mt-0.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="mt-8">
                <button
                  type="button"
                  className={`w-full py-3 rounded-xl text-xs font-mono font-bold tracking-wide uppercase transition-all duration-hover-custom ease-out-custom ${
                    tier.popular
                      ? 'bg-[#FFC801] text-[#172836] hover:bg-[#FFC801]/90 shadow-md shadow-[#FFC801]/10 hover:translate-y-[-1px]'
                      : 'bg-[#114C5A]/40 text-[#F1F6F4] hover:bg-[#114C5A]/60 border border-[#114C5A]/50 hover:translate-y-[-1px]'
                  }`}
                >
                  Deploy {tier.name}
                </button>
              </div>
            </section>
          );
        })}
      </div>
    </article>
  );
}
