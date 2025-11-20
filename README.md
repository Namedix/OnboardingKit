# OnboardingKit Landing Page

A modern, responsive landing page for OnboardingKit - a dev-first onboarding builder for mobile apps.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **React 18**

## Design Features

- Shopify-inspired developer documentation aesthetic
- Pixel-art micro accents
- Light tech/cyber aesthetic with gradient overlays
- Grid and dot pattern backgrounds
- Responsive design for all screen sizes
- Clean, minimal, high-performance

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the landing page.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main landing page
│   └── globals.css         # Global styles and Tailwind
├── components/
│   ├── Hero.tsx            # Hero section with countdown & waitlist
│   ├── Features.tsx        # Features grid
│   ├── ConversionProof.tsx # Stats and success stories
│   ├── TemplatesGallery.tsx # Template showcase
│   ├── Footer.tsx          # Documentation-style footer
│   ├── PixelSparkle.tsx    # Decorative pixel sparkle element
│   └── PixelIcon.tsx       # Feature icons with pixel aesthetic
├── tailwind.config.ts      # Tailwind configuration
└── package.json
```

## Key Sections

1. **Hero Section** - Headline, subheader, countdown timer, waitlist form
2. **Features Section** - 6 feature cards with pixel-art icons
3. **Conversion Proof** - Stats and testimonials
4. **Templates Gallery** - Showcase of pre-built onboarding templates
5. **Footer** - Minimal documentation-style footer

## Customization

- Modify countdown target date in `components/Hero.tsx`
- Update feature content in `components/Features.tsx`
- Customize colors in `tailwind.config.ts`
- Adjust template data in `components/TemplatesGallery.tsx`

## Performance

- No heavy external libraries
- Optimized Tailwind CSS
- Next.js automatic code splitting
- SVG icons for crisp rendering

## License

MIT

