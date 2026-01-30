# JUS' BIKES - Multi Brand Two Wheelers Website

A modern, production-ready Next.js website for JUS' BIKES, a multi-brand two-wheeler dealership in Chennai.

## Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **TypeScript**
- **Tailwind CSS**
- **Responsive Design** (Desktop + Mobile)
- **SEO Optimized**

## Features

- 🏍️ New & Used Bike Listings
- 🔍 Advanced Filtering (Brand, Price, Year)
- 📱 Fully Responsive Design
- 🎨 Dark Theme with Red Accents
- 💰 Finance Plans & EMI Calculator
- 🔄 Sell/Exchange Bike Form
- 📍 Google Maps Integration
- ⚡ Fast Performance
- 🔐 Type-Safe with TypeScript

## Pages

1. **Home** (`/`) - Hero section, featured bikes, services, reviews
2. **New Bikes** (`/new-bikes`) - Browse new bikes with filters
3. **Used Bikes** (`/used-bikes`) - Browse used bikes with filters
4. **Bike Details** (`/bikes/[id]`) - Detailed bike information
5. **Sell/Exchange** (`/sell-exchange`) - Form to sell or exchange bikes
6. **Finance** (`/finance`) - Finance plans and EMI calculator

## Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Development

Open [http://localhost:3000](http://localhost:3000) to view the website.

## Project Structure

```
jus-bikes-website/
├── app/
│   ├── layout.tsx          # Root layout with Navbar & Footer
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles
│   ├── new-bikes/
│   │   └── page.tsx        # New bikes listing
│   ├── used-bikes/
│   │   └── page.tsx        # Used bikes listing
│   ├── bikes/
│   │   └── [id]/
│   │       └── page.tsx    # Bike details page
│   ├── sell-exchange/
│   │   └── page.tsx        # Sell/Exchange form
│   └── finance/
│       └── page.tsx        # Finance plans
├── components/
│   ├── Navbar.tsx          # Navigation component
│   ├── Footer.tsx          # Footer component
│   └── BikeCard.tsx        # Bike listing card
├── data/
│   └── bikes.ts            # Mock bike data
└── public/                 # Static assets

```

## Data Structure

The bike data is stored in `/data/bikes.ts` with the following structure:

```typescript
interface Bike {
  id: string;
  name: string;
  brand: string;
  price: number;
  year: number;
  km: number;
  image: string;
  status: 'new' | 'used' | 'sold';
  featured: boolean;
  specifications: {
    engine: string;
    mileage: string;
    color: string;
    owners: number;
    registration: string;
  };
  financeAvailable: boolean;
  description: string;
}
```

## Connecting to API

To connect to a real API, update the data fetching in:

1. `/data/bikes.ts` - Replace mock data with API calls
2. `/app/sell-exchange/page.tsx` - Connect form submission to API
3. `/app/finance/page.tsx` - Connect EMI calculator to backend

## Business Information

**Name:** JUS' BIKES – Multi Brand Two Wheelers  
**Phone:** 098415 76000  
**Address:** D-170, Hindu Colony 2nd Main Rd, Opp. Kamakoti, Nanganallur, Hindu Colony, Chennai – 600061  
**Hours:** Monday – Sunday: 10:00 AM – 8:00 PM (Hours may vary on festival days)

## Customization

### Colors

Edit colors in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    DEFAULT: '#DC2626',
    dark: '#B91C1C',
    light: '#EF4444',
  },
}
```

### Content

- **Navbar:** `/components/Navbar.tsx`
- **Footer:** `/components/Footer.tsx`
- **Home Page:** `/app/page.tsx`

## SEO

Each page includes proper meta tags for SEO optimization. Update them in the page files:

```typescript
export const metadata: Metadata = {
  title: 'Page Title',
  description: 'Page Description',
  keywords: 'relevant, keywords',
}
```

## Performance

- Image optimization with Next.js Image component
- Code splitting with App Router
- Lazy loading of components
- Optimized CSS with Tailwind

## License

© 2024 JUS' BIKES. All rights reserved.
