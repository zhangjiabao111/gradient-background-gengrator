# Gradient Background Generator

A powerful Next.js application for creating stunning SVG gradient backgrounds with real-time preview and customizable color palettes.

## Features

- **Real-time Preview**: See your gradient backgrounds update instantly as you modify colors
- **Interactive Color Wheel**: Visual color selection with dual-mode support
  - **Free Selection Mode**: Manually choose any two colors on the color wheel
  - **Recommendation Mode**: AI-powered color harmony suggestions based on color theory
- **Color Harmony Algorithms**: Built-in support for 6 color harmony types
  - Complementary (互补色)
  - Analogous (类似色)
  - Triadic (三角色)
  - Split-Complementary (分裂互补色)
  - Tetradic (四角色)
  - Monochromatic (单色)
- **Harmony Score**: Real-time color harmony scoring to help you create perfect combinations
- **Preset Templates**: Choose from professionally designed color combinations
- **API Integration**: Generate gradients programmatically via REST API
- **SVG Export**: Download your creations as high-quality SVG files
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Color Wheel Selection Modes

### Free Selection Mode (自由选择模式)
In this mode, you can freely drag two color selectors on the color wheel to choose any colors you like. Perfect for when you know exactly what colors you want.

### Recommendation Mode (推荐选择模式)
When you select a primary color, the system automatically recommends the best matching secondary color based on color harmony theory:

- **Complementary**: Colors opposite on the color wheel (180° apart) - creates strong contrast
- **Analogous**: Colors adjacent on the color wheel (±30°) - creates harmony and unity
- **Triadic**: Three colors equally spaced on the color wheel (120° apart) - balanced and vibrant
- **Split-Complementary**: Base color plus colors on either side of its complement - contrast but softer
- **Tetradic**: Four colors forming a rectangle on the color wheel - rich and colorful
- **Monochromatic**: Same hue with different lightness and saturation - elegant and cohesive

The system also provides **Smart Recommendation** that automatically selects the best harmony type based on your primary color's saturation and lightness.

## Getting Started

Read the documentation at https://opennext.js.org/cloudflare.

## Develop

Run the Next.js development server:

```bash
npm run dev
# or similar package manager command
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Preview

Preview the application locally on the Cloudflare runtime:

```bash
npm run preview
# or similar package manager command
```

## Deploy

Deploy the application to Cloudflare:

```bash
npm run deploy
# or similar package manager command
```

## Custom Domain

The deployed application is available at:

**gbg.nuclearrockstone.xyz**

Configure your DNS and Cloudflare settings accordingly (add the appropriate CNAME/A records and route the domain to your Cloudflare deployment).

## API Usage

Generate gradients programmatically using the REST API:

```
GET https://gbg.nuclearrockstone.xyz/api?colors=hex_FF0000&colors=hex_00FF00&width=800&height=600
```

### Parameters:
- `colors`: Hex colors with `hex_` prefix (e.g., `hex_FF0000` for red)
- `width`: Image width in pixels (100-2000)
- `height`: Image height in pixels (100-2000)

## Testing

Run the color harmony algorithm tests:

```bash
# Run TypeScript test script
npx ts-node scripts/test-color-harmony.ts

# Or run with tsx (faster)
npx tsx scripts/test-color-harmony.ts
```

The test suite includes:
- Color conversion tests (Hex ↔ HSL)
- Harmony generation tests for all 6 harmony types
- Smart recommendation algorithm tests
- Harmony scoring tests
- Performance benchmarks

## Color Harmony Algorithm

The color recommendation system is based on established color theory principles:

### Algorithm Overview

1. **Color Space Conversion**: Converts HEX colors to HSL (Hue, Saturation, Lightness) for intuitive manipulation
2. **Harmony Calculation**: Applies angular offsets on the color wheel based on selected harmony type
3. **Smart Recommendation**: Analyzes the base color's properties (saturation, lightness) to suggest optimal harmony type
4. **Harmony Scoring**: Calculates a 0-100 score based on:
   - Hue relationship (70% weight)
   - Saturation similarity (15% weight)
   - Lightness contrast (15% weight)

### Implementation Files

- `src/lib/colorHarmony.ts` - Core color harmony algorithms
- `src/components/ColorWheel.tsx` - Interactive color wheel component
- `scripts/test-color-harmony.ts` - Test suite for algorithms

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── route.ts          # API endpoint for SVG generation
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Main gradient generator page
├── components/
│   ├── ui/                   # UI components (Button, Card, Input)
│   └── ColorWheel.tsx        # Interactive color wheel component
├── hooks/
│   └── useGradientGenerator.tsx  # Gradient generation hook
├── lib/
│   ├── services/
│   │   └── gradientGenerator.ts  # SVG generation logic
│   ├── colorHarmony.ts       # Color harmony algorithms
│   ├── constants.ts          # Color presets
│   └── utils.ts              # Utility functions
└── scripts/
    └── test-color-harmony.ts # Test script for color algorithms
```

## Learn More

To learn more about the technologies used:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API
- [Color Theory - Adobe](https://color.adobe.com/create/color-wheel) - understand color harmony
- [HSL Color Model](https://en.wikipedia.org/wiki/HSL_and_HSV) - how HSL works

Your feedback and contributions are welcome!
