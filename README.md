# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
# cv-app

A web application for creating and managing CVs (Curriculum Vitae) with features like template-based CV creation, ATS checking, PDF export, email sending, and more.

## Tech Stack

- **React** (^19.2.7)
- **TypeScript**
- **Vite** (^6.0.3)
- **Ant Design** (^6.5.3)
- **Redux Toolkit** (^2.12.0)
- **React-PDF** (^4.5.1)
- **React-Email** (^6.9.0)
- **@pranavraut033/ats-checker** (^2.0.0)
- **pdfjs-dist** (^6.2.108)
- **idb** (^8.0.3)
- **lucide-react** (^1.24.0)
- **@react-email/components** (^1.0.12)

## Features

- **Multiple CV templates**: Includes `charcoalCream`, `greenTimeline`, `mau72`, `minimal2col`, `orangeRight`, and `rotterdam`.
- **Personal information management**: Avatar, name, email, phone, address, etc.
- **Manage education, experience, projects, skills, languages, hobbies, awards, and certifications**.
- **ATS checking**: Uses `@pranavraut033/ats-checker` to analyze CV against ATS standards.
- **PDF export**: Uses `@react-pdf/renderer` to generate PDF files from the CV.
- **Email sending**: Uses `react-email` and `emailService` to send CV via email.
- **AI assistance**: Includes `cohereAIService` and `fakeAIService` to generate content suggestions (for job descriptions, summaries, etc.).
- **CV import**: Supports importing from files (PDF or JSON) via `importCV.ts`.
- **Local storage**: Uses `idb` (IndexedDB) and various storage utilities to persist user data.
- **Command Palette**: Quick search and navigation within the app.

## Project Structure

```
.
├── public/                  # Static assets (favicon, images)
├── src/
│   ├── assets/              # Images, icons
│   ├── components/          # React components
│   │   ├── ai/              # AI prompt modal
│   │   ├── ats/             # ATS check drawer
│   │   ├── awards/          # Awards management
│   │   ├── certifications/  # Certifications management
│   │   ├── education/       # Education management
│   │   ├── hobbies/         # Hobbies management
│   │   ├── import/          # CV import
│   │   ├── jobs/            # Job management
│   │   ├── languages/       # Languages management
│   │   ├── pdf/             # PDF templates
│   │   ├── personal/        # Personal information
│   │   ├── preview/         # CV preview
│   │   ├── projects/        # Projects management
│   │   ├── skills/          # Skills management
│   │   └── templates/       # Template selection
│   ├── data/                # Sample data (job profiles, skill templates, ...)
│   ├── hooks/               # Custom hooks (useATSCheck, useProjectEffect)
│   ├── layouts/             # Header, Footer
│   ├── services/            # AI service, email service, fake AI service
│   ├── store/               # Redux store (slices: cv, job, ui)
│   ├── types/               # TypeScript types
│   ├── utils/               # Utility functions (storage, import, generate content, ...)
│   ├── App.tsx              # Main component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── .env.example             # Environment variable template
├── .env.local               # Local environment variables (not committed)
├── index.html               # HTML entry
├── package.json             # npm configuration
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
├── eslint.config.js         # ESLint configuration
└── README.md                # This file
```

## Getting Started

### Prerequisites

- Node.js (>= 18)
- npm (>= 9)

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd cv-app
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env.local` file from `.env.example` and fill in any required variables (if any).

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

Create a production build:

```bash
npm run build
```

The output will be in the `dist/` directory.

### Preview

Preview the production build locally:

```bash
npm run preview
```

### Lint

Run ESLint:

```bash
npm run lint
```

## Scripts

- `npm run dev` – Start Vite dev server
- `npm run build` – Type-check and build for production
- `npm run preview` – Preview the production build
- `npm run lint` – Run ESLint

## Notes

- The project uses **React 19** and **Vite 6**.
- PDF templates are located in `src/components/pdf/templates/`.
- Redux slices are in `src/store/slices/`.
- AI services are in `src/services/`.
- Utility functions are in `src/utils/`.

---

*This README was generated based on the project structure.*
