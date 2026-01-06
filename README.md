# Project UX/UI - Micro-Frontend Monorepo

This project is a Next.js Monorepo using [Turborepo](https://turborepo.com/), designed with a shared Design System and Micro-Frontend architecture.

## Structure

- **apps/web**: Main web application.
- **apps/docs**: Documentation application (example of a second micro-frontend).
- **packages/ui**: Shared UI library and Design Tokens.

## Design System & Variables

The project uses a centralized set of CSS Variables (Design Tokens) for easy editing of colors, spacing, borders, etc.

### How to Edit Variables

1. Open `packages/ui/src/styles.css`.
2. Modify the variables in the `:root` block.

Example:
```css
:root {
  --primary: #2563eb;       /* Change primary color */
  --radius-lg: 1rem;        /* Change border radius */
  --gap-md: 1rem;           /* Change gap size */
}
```

These changes will automatically reflect across ALL apps (`web` and `docs`).

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) to see the Web app.
4. Open [http://localhost:3001](http://localhost:3001) to see the Docs app.

## Good Practices Implemented

- **Monorepo Structure**: Separation of concerns between apps and shared packages.
- **Shared Design Tokens**: Single source of truth for styling.
- **TypeScript**: Strict type checking.
- **ESLint**: Code linting.
- **Component Reusability**: Shared UI components in `@repo/ui`.
