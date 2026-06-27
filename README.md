# Synora 乂 Development — Website

React + TypeScript + Vite website, Vercel deploy ke liye ready.

## Pages
- `/` — Home (hero, key features, "Join the Hub" section)
- `/our-team` — Our Team (3 members with role tags)

## Naye features (latest update)
- Stats section: sirf "24/7 Support" aur "70% Free / 30% Paid" dikhta hai
- Our Team page: har member ke multiple role tags hain (pills)
- Navbar mobile bug fix — "Our Team" link ab guaranteed dikhega hamburger menu me
- Copy protection: right-click, Ctrl+S, Ctrl+U, dev tools shortcuts disabled with warning toast
- Open Graph / Twitter Card meta tags — jab link kahin bhi share karoge (Discord, WhatsApp, Telegram) to professional preview card dikhega `public/og-image.png` ke saath

## Local me chalane ke liye

```bash
npm install
npm run dev
```

## GitHub pe changes push karne ke liye (existing repo update)

Agar tum already GitHub web upload / github.dev se kaam kar rahe ho:
1. github.dev pe apna repo kholo
2. Updated files ko upload/replace karo (jo niche list hai)
3. Source Control tab se commit + push karo

Vercel automatically naya deployment trigger kar dega — kuch minute me live ho jayega.

## Is update me kin files me changes hain
```
src/pages/Home.tsx
src/pages/OurTeam.tsx
src/components/Navbar.tsx
src/components/Layout.tsx
src/components/CopyProtection.tsx   ← naya file
src/styles/index.css
src/styles/layout.css
src/styles/pages.css
index.html
public/og-image.png                ← naya file
```

## OG image / domain note

`index.html` me Open Graph URLs `https://skyzra.vercel.app/` pe set hain. Agar tum custom domain add karte ho Vercel pe, to `index.html` me ye 3 jagah update kar dena:
- `og:image`
- `og:url`
- `twitter:image`

## Vercel pe deploy

Tumhara project already GitHub se connected hai aur Vercel pe live hai (`skyzra.vercel.app`). Bas updated files GitHub pe push karo — Vercel khud redeploy kar dega.

Naye project ke liye:
1. GitHub repo banao, code push karo
2. [vercel.com](https://vercel.com) → "Add New Project" → repo import karo
3. Framework: Vite (auto-detect), Deploy daba do

## Structure
```
src/
  components/
    icons.tsx          → all icons (no emojis)
    Navbar.tsx
    Footer.tsx
    Layout.tsx
    CopyProtection.tsx → right-click/save/devtools block + warning
    TerminalFeed.tsx   → hero ka animated signature element
  pages/
    Home.tsx
    OurTeam.tsx
  styles/
    index.css          → design tokens + base resets + copy-warning toast
    layout.css          → navbar/footer styles
    pages.css           → hero/features/team styles
```

Design: dark graphite background, signal-green accent, Space Grotesk (display) + JetBrains Mono (code/labels). Fully responsive — desktop/tablet pehle priority, mobile bhi clean. Reduced-motion respected.

## Copy protection ke baare me

Browser-level copy protection (right-click disable, Ctrl+S block) **determined user ko nahi rok sakta** — koi bhi browser dev tools ya view-source se HTML dekh sakta hai agar wo chahe. Ye protection casual copying discourage karta hai aur ek professional/official signal deta hai, lekin ye absolute security nahi hai. Agar code ko truly protect karna ho to server-side rendering ya backend logic me sensitive parts rakhna padega.

