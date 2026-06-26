# Next-Gen AI Platform SaaS Landing Page - Frontend Battle 3.0

This repository contains the official Phase 1 submission for the Frontend Battle 3.0 competition. It features a premium, high-converting SaaS landing page engineered strictly for performance, structural integrity, and motion fidelity under tight runtime limits.

## 🚀 Live Deployment
🔗 **Live Demo Link:** https://frontend-battle-3-0-kkatncs29.vercel.app/

---

## 🛠️ Tech Stack & Constraints Compliance

- **Framework:** React + Vite (Configured with optimized typography and custom color tokens)
- **Styling:** Tailwind CSS (Utility-first configuration for fluid breakpoints)
- **Typography:** JetBrains Mono (Technical headers & numeric nodes) and Inter (Body copy)
- **Aesthetic Theme:** Custom palette featuring Oceanic Noir (`#172836`) and Forsythia (`#FFC801`) highlights

---

## 💡 Core Engineering Highlights

### 1. Performance-Isolated Pricing Matrix (Feature 1)
- Implements a dynamic multi-currency (`INR`, `USD`, `EUR`) and multi-duration toggle calculated entirely via a multidimensional matrix config object.
- **State Isolation Guardrail Passed:** Engineered using a custom pub-sub design pattern and local React `useRef` DOM nodes. Changing currencies or billing intervals **does not trigger parent layout re-renders**, completely passing the Chrome DevTools profiling audit.

### 2. Zero-Dependency Bento-to-Accordion Wrapper (Feature 2)
- Renders as an interactive Bento Grid layout on desktop viewports and automatically morphs into a fluid Accordion on mobile.
- **Context Lock Implemented:** Uses native window resize observers to track context seamlessly. If a user hovers over index `X` on desktop and resizes the browser window down, index `X` programmatically transfers and remains smoothly open in the mobile accordion view.
- **Zero-Dependency Rule Met:** Written entirely from scratch without installing banned external layout or runtime animation packages (e.g., Shadcn, Radix, Framer Motion). Height transitions utilize hardware-accelerated CSS grid fractional rows (`grid-rows-[1fr]`) to execute motion securely under the 300ms threshold.

### 3. SEO Optimization & Performance Caps
- Structured strictly using semantic elements (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`) over nested, non-semantic `<div>` blocks.
- Complete initial loader execution and global motion entry sequence finishes within **500ms**, preserving maximum Time to Interactive (TTI) metrics.
