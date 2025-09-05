# React TypeScript Starter

A modern, minimal starter template for React applications with TypeScript, Vite, and essential development tools pre-configured.

## Features

- **React 19** - Latest React with automatic JSX runtime
- **TypeScript 5.8** - Type-safe development with strict mode
- **Vite 7** - Lightning fast HMR and optimized builds
- **React Router DOM** - Client-side routing included
- **ESLint & Prettier** - Code quality and formatting configured
- **Path Aliases** - Import with `@/` prefix for cleaner imports
- **Sass Support** - Write styles with Sass/SCSS
- **Optimized Builds** - Vendor chunk splitting configured

## Quick Start

```bash
# Install dependencies
npm install
# or
yarn install

# Start development server
npm run dev
# or
yarn dev

# Build for production
npm run build
# or
yarn build

# Preview production build
npm run preview
# or
yarn preview
```

## Scripts

- `dev` - Start development server on port 4000
- `build` - Type check and build for production
- `preview` - Preview production build locally
- `lint` - Run ESLint
- `format` - Format code with Prettier

## Project Structure

```
├── src/
│   ├── App.tsx         # Root component
│   └── main.tsx        # Application entry point
├── public/             # Static assets
├── index.html          # HTML entry point
├── vite.config.ts      # Vite configuration
├── tsconfig.json       # TypeScript configuration
└── eslint.config.js    # ESLint configuration
```

## Customization

### Change Port

Edit `vite.config.ts`:
```typescript
server: {
    port: 4000,  // Change to your desired port
}
```

### Add Environment Variables

Create `.env` file in root:
```
VITE_API_URL=https://api.example.com
```

Access in code:
```typescript
const apiUrl = import.meta.env.VITE_API_URL
```

### Path Aliases

Already configured for `@/` → `src/`. Add more in `tsconfig.app.json` and `vite.config.ts`.

## Next Steps

1. **Add State Management** - Consider Redux Toolkit, Zustand, or Context API
2. **Add UI Library** - Material-UI, Ant Design, or Tailwind CSS
3. **Add Testing** - Vitest for unit tests, Playwright for E2E
4. **Add API Integration** - Axios, TanStack Query, or SWR
5. **Add Authentication** - Auth0, Firebase, or custom JWT

## License

MIT