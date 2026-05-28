# ⚡ Knotens Gallery — Website Template Showcase Platform

A premium Angular portfolio platform showcasing **28 business website templates** across **14 categories**.

## 🚀 Live Demo

Browse templates for Hotels, Dental Clinics, CA Firms, Interior Designers, Architects, Event Planners, Furniture Stores, Boutiques, Car/Bike Dealers, Electronics Shops, Schools, Security Agencies, Packers & Movers, and Home Services.

---

## 📁 Project Structure

```
src/
├── app/
│   ├── core/
│   │   ├── models/website.model.ts       # TypeScript interfaces
│   │   └── services/template.service.ts  # Data service
│   ├── shared/components/
│   │   ├── navbar/                       # Global navbar
│   │   ├── footer/                       # Global footer
│   │   ├── category-card/                # Category card component
│   │   ├── website-card/                 # Template card component
│   │   └── page-header/                  # Page header with breadcrumbs
│   ├── pages/
│   │   ├── home/                         # Homepage with hero + categories
│   │   ├── category/                     # Category listing page
│   │   └── template-viewer/              # Dynamic template loader
│   └── templates/                        # 28 individual website templates
│       ├── hotels/                       # Luxury Hotel 01, Ocean Resort 02
│       ├── dental/                       # SmileCare, Bright Dental
│       ├── ca/                           # Elite Accounting, Prime Tax
│       ├── interior/                     # Luxe Interiors, Urban Design
│       ├── architects/                   # Forma Architects, Blueprint Studio
│       ├── event-planners/               # Grand Events, Bloom Events
│       ├── furniture/                    # WoodCraft, Modern Nest
│       ├── boutique/                     # Velvet Boutique, Chic Studio
│       ├── dealers/                      # SpeedZone Motors, MotoHub
│       ├── electronics/                  # TechPulse, Neon Gadgets
│       ├── schools/                      # BrightMinds School, Sunshine Daycare
│       ├── security/                     # Guardian Security, ShieldForce
│       ├── packers/                      # SwiftMove, SafeShift
│       └── home-services/                # FixItPro, HomeCare Plus
└── assets/
    └── data/websites.json                # All template metadata
```

---

## 🛠️ Tech Stack

- **Angular 19** (Standalone Components)
- **TypeScript** (Strict Mode)
- **SCSS** (Custom, no Bootstrap/Material)
- **Angular Router** (Lazy Loading + View Transitions)
- **HttpClient** (JSON-driven data)
- **RxJS** (Observables + shareReplay)

---

## 📦 Installation & Setup

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/website-template-gallery.git
cd website-template-gallery

# 2. Install dependencies
npm install

# 3. Start development server
ng serve

# 4. Open browser
# Navigate to http://localhost:4200
```

---

## 🏗️ Build Commands

```bash
# Development build
ng build --configuration=development

# Production build (optimized)
ng build --configuration=production

# Run tests
ng test

# Lint
ng lint
```

---

## 🌐 Deployment

### Netlify

```bash
# Build command
ng build --configuration=production

# Publish directory
dist/website-template-gallery/browser

# Create netlify.toml
```

Create `netlify.toml` in root:
```toml
[build]
  command = "ng build --configuration=production"
  publish = "dist/website-template-gallery/browser"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

Then deploy:
```bash
npm install -g netlify-cli
netlify deploy --prod
```

---

### Vercel

```bash
npm install -g vercel
vercel --prod
```

Create `vercel.json`:
```json
{
  "buildCommand": "ng build --configuration=production",
  "outputDirectory": "dist/website-template-gallery/browser",
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

---

### GitHub Pages

```bash
# Install angular-cli-ghpages
npm install -g angular-cli-ghpages

# Build with base href
ng build --configuration=production --base-href /website-template-gallery/

# Deploy
npx angular-cli-ghpages --dir=dist/website-template-gallery/browser
```

---

## 📋 Template Categories & Slugs

| # | Category | Slug | Templates |
|---|----------|------|-----------|
| 1 | Hotels / Resorts | `hotels-resorts` | Luxury Hotel 01, Ocean Resort 02 |
| 2 | Dental Clinics | `dental-clinics` | SmileCare Dental, Bright Dental Studio |
| 3 | CA / Accounting | `ca-accounting` | Elite Accounting, Prime Tax Advisors |
| 4 | Interior Designers | `interior-designers` | Luxe Interiors, Urban Design Studio |
| 5 | Architects | `architects` | Forma Architects, Blueprint Studio |
| 6 | Event Planners | `event-planners` | Grand Events Co., Bloom Events Studio |
| 7 | Furniture Stores | `furniture-stores` | WoodCraft Furniture, Modern Nest |
| 8 | Boutique / Fashion | `boutique-fashion` | Velvet Boutique, Chic Studio |
| 9 | Bike / Car Dealers | `bike-car-dealers` | SpeedZone Motors, MotoHub |
| 10 | Electronics Shops | `electronics-shops` | TechPulse Electronics, Neon Gadgets |
| 11 | Schools / Daycare | `schools-daycare` | BrightMinds School, Sunshine Daycare |
| 12 | Security Agencies | `security-agencies` | Guardian Security, ShieldForce |
| 13 | Packers & Movers | `packers-movers` | SwiftMove, SafeShift |
| 14 | Home Services | `home-services` | FixItPro, HomeCare Plus |

---

## 🎨 Design Styles Used

Each template uses a unique design system:

- **Luxury / Gold** — Hotels
- **Clean Medical Blue** — Dental
- **Corporate Navy** — CA/Accounting
- **Warm Creative** — Interior
- **Minimal Monochrome** — Architects
- **Bold Colorful** — Events
- **Wood & Neutral** — Furniture
- **Fashion Editorial** — Boutique
- **Dark Performance** — Dealers
- **Futuristic Neon** — Electronics
- **Friendly Bright** — Schools
- **Corporate Dark Blue** — Security
- **Trust & Logistics** — Packers
- **Fast Utility Green** — Home Services

---

## 🔗 Routes

| Route | Description |
|-------|-------------|
| `/` | Homepage with category grid |
| `/category/:slug` | Templates by category |
| `/template/:slug` | Full template demo |

---

## 📄 License

MIT License — Free to use for personal and commercial projects.

---

Built with ❤️ using Angular 19
