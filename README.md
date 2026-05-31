# AURA X1 — Premium Wireless Headphones

A high-converting, single-page product landing page for the **AURA X1**, a fictional premium wireless headphone brand. Built with HTML5, Tailwind CSS (CDN), and vanilla JavaScript.

---

## Live Demo

Open `index.html` in any modern browser — no build step required.

---

## Fictional Product

**AURA X1** — Premium wireless headphones featuring studio-grade audio with 50mm titanium-coated drivers, adaptive noise cancellation that reads your environment in real time, 60-hour battery life, and Bluetooth 5.3 with multipoint pairing. Priced at $299 (down from $399).

---

## File Structure

```
aura-x1-landing-page/
├── index.html          Main HTML file (semantic HTML5 structure)
├── styles.css          Custom CSS for keyframes, scrollbar, and effects
├── script.js           Vanilla JS for interactions (ES6+)
├── README.md           This file
└── product-images/     AI-generated product photography
    ├── hero-headphones.png
    ├── gallery-1.png
    ├── gallery-2.png
    └── gallery-3.png
```

---

## Sections

| Section | Description |
|---------|-------------|
| **Navbar** | Fixed header that transitions from transparent to frosted glass on scroll. Includes mobile hamburger menu with slide animation. |
| **Hero** | Full-width dark gradient with ambient glow, product image, "Sound Beyond Boundaries" headline, pulse-glow CTA, and trust badges. |
| **Features & Benefits** | 4-card responsive grid (1→2→4 columns) highlighting Battery, ANC, Audio Quality, and Connectivity. Each card has a hover glow effect that tracks the mouse. |
| **Product Image Gallery** | Main image with 4 clickable thumbnails. Clicking a thumbnail crossfades the main image and highlights the active thumbnail. |
| **Social Proof / Testimonials** | 3 customer review cards with avatar initials, star ratings, and detailed review text. |
| **Pricing & Add to Cart** | Price with discount badge, quantity selector (+ / −), and "Add to Cart" button that triggers a non-intrusive toast notification. |
| **Footer** | Brand column with social icons, 3 navigation link columns (Product, Support, Company), and copyright bar. |

---

## Design Choices

### Color Palette
- **Primary accent**: Amber 500 (`#f59e0b`) — warm, premium, and attention-grabbing without the coldness of blue/purple tech clichés.
- **Backgrounds**: Stone scale (`stone-50` through `stone-950`) — neutral, elegant, and high-contrast for readability.
- **Success indicators**: Emerald 500 for checkmarks and savings badges.
- **Text hierarchy**: `stone-900` for headings, `stone-500` for body text, `stone-400` for subtle labels.

### Typography
- **Font**: Inter (Google Fonts) — a highly readable, modern sans-serif that renders beautifully at all sizes, from the 72px hero headline down to 12px footer text.
- **Weight scale**: 400 (body), 500 (labels), 600 (subheadings), 700 (headings), 800 (hero), 900 (brand).

### Layout Philosophy
- **Mobile-first**: All layouts start single-column and expand via `sm:`, `md:`, and `lg:` Tailwind prefixes.
- **Generous whitespace**: `py-20 md:py-28` section padding and `gap-6` card spacing create breathing room.
- **Max-width constraint**: `max-w-7xl mx-auto` centers content and prevents ultra-wide stretching on large monitors.

---

## How Tailwind CSS Was Used

Tailwind CSS (via CDN) handles **~95%** of all styling. Here's how its utility-first approach was applied:

| Technique | Example | Purpose |
|-----------|---------|---------|
| **Responsive prefixes** | `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4` | Mobile-first responsive grid |
| **State variants** | `hover:scale-105 hover:border-amber-500/30` | Micro-interactions on hover |
| **Animation utilities** | `animate-ping animate-bounce transition-all duration-300` | Subtle motion feedback |
| **Gradient backgrounds** | `bg-gradient-to-b from-stone-950 via-stone-900 to-stone-800` | Rich hero background |
| **Blur & backdrop** | `blur-[120px] backdrop-blur-lg` | Ambient glow and frosted glass |
| **Shadow system** | `shadow-xl shadow-amber-500/25` | Depth and emphasis |
| **Flexbox & Grid** | `flex flex-col md:flex-row items-center gap-4` | Flexible layout composition |
| **Typography scale** | `text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight` | Fluid responsive type |

Custom CSS in `styles.css` is used **only** for things Tailwind cannot easily express:
- Keyframe animations (`pulse-glow`, `toast-in`, `toast-out`)
- Custom scrollbar styling
- SVG grid overlay pattern
- Mouse-tracking radial gradient on feature cards
- Navbar scroll state transitions

---

## JavaScript Interactions (Vanilla ES6+)

All interactivity is implemented in pure JavaScript with no external libraries:

| Feature | Implementation |
|---------|---------------|
| **Navbar scroll** | Scroll listener adds `.scrolled` class to toggle frosted-glass effect |
| **Mobile menu** | Click toggle with max-height CSS transition and icon swap |
| **Gallery** | Click handler on thumbnails crossfades the main `img` via opacity transition |
| **Quantity selector** | + / − buttons update a quantity state variable and recalculate the total price |
| **Add to Cart toast** | Creates a DOM element with slide-in/slide-out animation, auto-dismisses after 3.5 seconds, pauses on hover |
| **Scroll reveal** | `IntersectionObserver` adds `.revealed` class when sections enter viewport |
| **Card glow** | `mousemove` listener sets CSS custom properties for a radial gradient that follows the cursor |

---

## Accessibility

- Semantic HTML5 elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- Descriptive `alt` text on all images
- `aria-label` on icon-only buttons (menu toggle, thumbnails, social links)
- Sufficient color contrast (WCAG AA compliant)
- Keyboard-accessible interactive elements with visible focus rings
- Touch-friendly targets (minimum 40×40px)

---

## Browser Support

Works in all modern browsers (Chrome, Firefox, Safari, Edge). Tailwind CSS CDN handles vendor prefixes automatically.

---

## Getting Started

1. Clone or download this repository
2. Open `index.html` in a web browser
3. That's it — no build tools, no npm install, no frameworks

---

## License

This project is for educational and portfolio purposes. The AURA X1 is a fictional product.
