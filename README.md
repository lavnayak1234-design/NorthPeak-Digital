# NorthPeak Digital — Premium Agency Single-Page Application

NorthPeak Digital is a production-grade, single-page website for an elite digital engineering and product design agency. Built with **React**, **Vite**, **Plain CSS (CSS Variables)**, and subtle **GSAP** UX micro-animations.

---

## 🚀 Tech Stack

- **Framework**: React 18 + Vite
- **Styling**: Pure CSS3 with CSS Variables, Dark Mode (`#070707`), Glassmorphism, and Flexbox/Grid
- **Animations**: GSAP 3 (Hero entrance timelines & micro-interactions) + CSS Keyframes
- **Icons**: React Icons (`react-icons/fa`)
- **Typography**: Google Fonts (Heading: *Outfit*, Body: *Inter*)
- **Tooling**: Node.js & Vite build pipeline

---

## 🎨 Design System & Style Tokens

- **Background**: `#070707`
- **Secondary Background**: `#0D0D0D`
- **Cards**: `#111111`
- **Primary Text / Accent**: `White` (`#FFFFFF`) / Electric Blue (`#3B82F6`)
- **Secondary Accent**: Teal (`#14B8A6`)
- **Soft Gray Text**: `#BDBDBD`
- **Border**: `rgba(255, 255, 255, 0.08)`
- **Border Radius**: `18px`

---

## ⚡ 12 Core Sections Included

1. **Sticky Navbar**: Brand logo, smooth-scroll links, "Start Project" CTA, active section scrollspy, and mobile drawer.
2. **Hero**: Headline, subhead, primary/secondary CTAs, floating ambient radial mesh background, key stats banner, and GSAP entrance animation.
3. **Trusted By**: Client brand marquee with infinite smooth loop.
4. **Services**: Exactly 6 capability cards with hover lift and glowing accent borders.
5. **Why Choose Us**: 4 core value proposition cards highlighting engineering standards.
6. **Portfolio**: 6 showcase cards with interactive category filters and a detail modal overlay.
7. **Process**: 4-step execution timeline (Discovery, Planning, Development, Launch).
8. **Testimonials**: 3 client quote cards with star ratings and avatar initials.
9. **Pricing**: 3 transparent tiers (Starter, Growth [Highlighted with popular badge], Enterprise).
10. **FAQ**: Accessible accordion with smooth height transition and ARIA expand states.
11. **Contact**: Form with client-side validation, service select, and success feedback state.
12. **Footer**: Quick navigation, social media icons, copyright, and mandatory credit link: `Built for Digital Heroes Training Task` (with "Digital Heroes" clickable).

---

## 🌐 Netlify Deployment Instructions

### Method 1: Netlify CLI (Recommended)
```bash
# 1. Install Netlify CLI globally (if not already installed)
npm install -g netlify-cli

# 2. Build production assets locally
npm run build

# 3. Deploy to Netlify
netlify deploy --prod --dir=dist
```

### Method 2: Netlify Web Interface (Git Integration)
1. Push this repository to GitHub or GitLab.
2. Log into your Netlify dashboard and click **Add new site > Import an existing project**.
3. Select your repository.
4. Netlify will automatically detect configuration from `netlify.toml`:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
5. Click **Deploy Site**.

---

## 📋 Optimization Checklist

- [x] **Zero Unused CSS**: Handcrafted CSS custom variables without massive CSS utility framework bloat.
- [x] **Code Splitting & Asset Organization**: Clean separation of components, sections, assets, and modular CSS files.
- [x] **Image Optimization**: Web-optimized visual assets with `loading="lazy"` attributes and explicit aspect ratios to prevent Layout Shift (CLS).
- [x] **Font Optimization**: Google Fonts preconnect (`fonts.googleapis.com` & `fonts.gstatic.com`) with `display=swap`.
- [x] **GSAP Cleanup**: All GSAP timelines managed within `gsap.context()` for automatic cleanup on component unmount.
- [x] **Touch & Mobile Ergonomics**: Tap targets sized at 44px+ with mobile hamburger navigation drawer.

---

## 💯 Lighthouse Optimization Checklist

| Metric | Target Score | Implementation Strategy |
| :--- | :---: | :--- |
| **Performance** | **95–100** | Pure CSS, no heavy dependencies, lazy loaded images, inline SVG icons, async fonts |
| **Accessibility** | **95–100** | High contrast ratios (4.5:1+), ARIA expanded/controls on FAQ & mobile menu, visible focus outlines |
| **Best Practices** | **100** | HTTPS security headers in `netlify.toml`, modern ES modules, clean console logs |
| **SEO** | **100** | Full OpenGraph tags, meta description, title tag, canonical URL link, semantic HTML5 tags (`header`, `main`, `section`, `footer`, `nav`) |

---

## 📝 Optimization Changelog

### Phase 1: Architecture & Structural Foundation
- Configured Vite project with minimal dependencies (`gsap`, `react-icons`).
- Created design system tokens inside `src/styles/variables.css` enforcing exact color palette (`#070707`, `#3B82F6`, `#14B8A6`, `18px` border-radius).

### Phase 2: UX & Accessibility Enhancements
- Implemented accessible keyboard focus visible states (`:focus-visible`) across all interactive elements.
- Formatted FAQ accordion with proper ARIA attributes (`aria-expanded`, `aria-controls`, `role="region"`).
- Added Escape key listener and backdrop focus trapping to the Portfolio detail modal.

### Phase 3: Performance Tuning & Deployment Configuration
- Added preconnect links for Google Fonts (*Outfit* and *Inter*) to minimize render-blocking font requests.
- Integrated `netlify.toml` with strict Security Headers (`Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`) and aggressive static asset caching (`Cache-Control: immutable`).
- Verified responsive layout across target viewports: `360px`, `768px`, `1024px`, and `1440px` with zero horizontal overflow.
- Included exact visible attribution in Footer: `Built for Digital Heroes Training Task`.
