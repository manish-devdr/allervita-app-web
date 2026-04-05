# Allervita Web App

Modern web application built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS**.

## Features

- ⚡ **Next.js 16** with App Router and React Server Components
- 🎨 **Tailwind CSS 4** for rapid UI development
- 🔷 **TypeScript** for type safety
- 📱 **Mobile-first responsive design**
- 🔍 **SEO optimized** with metadata
- 🎯 **Path aliases** (@/* for imports)
- 🧪 **ESLint & Prettier** pre-configured

## Getting Started

### Prerequisites
- Node.js 18+ (LTS recommended)
- npm, yarn, or pnpm

### Installation

```bash
# Install dependencies
npm install
# or
yarn install
```

### Development

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking
- `npm run format` - Format code with Prettier

## Project Structure

```
src/
├── app/              # Next.js App Router
│   ├── layout.tsx   # Root layout
│   ├── page.tsx     # Home page
│   └── globals.css  # Global styles
├── components/       # Reusable components
└── lib/             # Utilities and helpers
```

## Configuration Files

- `tsconfig.json` - TypeScript configuration with path aliases
- `next.config.js` - Next.js configuration
- `tailwind.config.js` - Tailwind CSS customization
- `postcss.config.js` - PostCSS plugins
- `.eslintrc.json` - ESLint rules
- `.prettierrc.json` - Prettier formatting

## Customization

### Theme Colors
Edit `tailwind.config.js` to customize brand colors:

```js
theme: {
  extend: {
    colors: {
      brand: {
        primary: "#0066cc",
        secondary: "#f0f4f8",
      },
    },
  },
}
```

### Adding Components
Place reusable components in `src/components/` and import them:

```tsx
import { YourComponent } from "@/components/YourComponent"
```

## Environment Variables

Create a `.env.local` file in the root directory:

```env
# Add your environment variables here
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## Deployment

### Vercel (Recommended)

```bash
vercel deploy
```

### Docker

```dockerfile
FROM node:20-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .

RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
```

## Technologies

- **Next.js** - React framework
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Autoprefixer** - CSS vendor prefixes
- **ESLint** - Code quality
- **Prettier** - Code formatting

## Best Practices

- Use React Server Components by default
- Keep Client Components isolated
- Optimize images with `next/image`
- Use Font optimization with `next/font`
- Implement proper error boundaries
- Follow semantic HTML
- Maintain accessibility (WCAG)

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

## License

Private Project - Allervita
