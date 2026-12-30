# Nexus Medical AI

A responsive React website for **Nexus**, presenting the Nexus Fusion AI healthcare concept. The site includes animated navigation, particle and fiber effects, product cards, statistics, team information, and smooth section navigation.

## Features

- React 19 single-page experience
- Vite development and production tooling
- TypeScript source
- Tailwind CSS 4 integration
- Responsive desktop and mobile layouts
- Canvas-based particle, fiber, and ambient effects
- Smooth anchor navigation between page sections
- Static production build with no server-side runtime requirement

## Tech stack

- React
- React DOM
- TypeScript
- Vite
- Tailwind CSS
- Vanilla Canvas APIs

## Prerequisites

Install the following before running the project:

- **Node.js 20.19+ or 22.12+**
- **npm** (included with Node.js)
- A browser (Duh)

Check the installed versions:

```bash
node --version
npm --version
```

## Installation

From the project directory, install the exact dependency versions in `package-lock.json`:

```bash
npm ci
```

Use `npm install` instead if you need to update dependencies or add a new package.

## Run locally

Start the Vite development server:

```bash
npm run dev
```

Open the URL printed by Vite, normally:

```text
http://localhost:5173/
```

The page reloads automatically when source files change.

To expose the local server to devices on the same network:

```bash
npm run dev -- --host
```

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create an optimized production build in `dist/` |
| `npm run preview` | Serve the existing production build locally |
| `npm run typecheck` | Check TypeScript types without emitting files |

## Production build

Create the production build:

```bash
npm run build
```

Preview the built site:

```bash
npm run preview
```

The preview URL is normally:

```text
http://localhost:4173/
```

Deploy the contents of the generated `dist/` directory to any static web host.

Because the website uses root-relative assets such as `/logo-upscaled.png`, deploy it at the domain root unless you update the asset URLs and Vite base configuration for a subdirectory deployment.

## Project structure

```text
.
├── index.html                 # HTML entry document
├── package.json               # Scripts and dependencies
├── package-lock.json          # Locked dependency versions
├── vite.config.ts             # Vite and React/Tailwind plugins
├── tsconfig.json              # TypeScript configuration
├── public/                    # Static files copied to the site root
│   ├── logo-upscaled.png
│   ├── logo.jpeg
│   ├── colors.jpeg
│   └── brand-sheet.jpeg
├── Photos/                    # Source/reference image files
└── src/
    ├── main.tsx               # Main React application
    ├── styles.css             # Site styles and responsive rules
    └── components/
        ├── GooeyNav.tsx       # Animated navigation component
        ├── GhostFibers.tsx    # Hero fiber animation
        └── ParticleText.tsx   # Particle-based heading effect
```

## Configuration

No environment variables, API keys, database, or backend setup are required for the current website.

The stylesheet loads Manrope and DM Mono through Google Fonts. The site remains usable with fallback fonts if Google Fonts is unavailable. All logo and brand assets used by the application are stored in `public/`.

## Editing the website

- Update page content and section structure in `src/main.tsx`.
- Update colors, spacing, layout, and responsive behavior in `src/styles.css`.
- Update or configure reusable visual components in `src/components/`.
- Add public-facing static images to `public/` and reference them from URLs beginning with `/`.
- Update the browser title or description metadata in `index.html`.

## Deployment

The build is fully static. A typical deployment flow is:

```bash
npm ci
npm run typecheck
npm run build
```

Upload `dist/` to the host of your choice. For single-domain static hosting, no route rewrites are required because this page uses section anchors rather than client-side application routes.

## Troubleshooting

### `npm ci` fails

- Confirm Node.js is 20.19+ or 22.12+.
- Delete `node_modules/` and run `npm ci` again.
- On Windows, run the terminal as an Administrator only if npm permissions require it.

### Port 5173 is already in use

Start Vite on another port:

```bash
npm run dev -- --port 3000
```

### Assets do not load after deployment

- Confirm the files under `public/` are included in `dist/`.
- If deploying under a subdirectory, use that subdirectory as Vite's `base` in `vite.config.ts` and update root-relative asset URLs.
- Confirm the hosting provider is serving static files rather than expecting a Node.js server.

### Fonts or animations do not appear

- Allow network access to Google Fonts if fonts are not loading.
- Open the browser developer console and check for blocked resources or JavaScript errors.
- Use a current browser for best Canvas and CSS support.
