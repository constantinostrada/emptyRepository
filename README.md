# Empty test repository

A production-ready React application demonstrating the **LocalStorage API** for client-side data persistence. Built with Vite, React 18, and vanilla CSS3.

---

## Features

- **Persistent notes** — all data survives page refreshes via `localStorage`
- **Cross-tab sync** — changes made in one browser tab are reflected in others
- **Search & filter** — real-time note filtering without any extra state libraries
- **Dark mode** — automatic via `prefers-color-scheme` media query
- **Accessible** — semantic HTML5, ARIA labels, keyboard navigation, focus styles

---

## Tech Stack

| Layer        | Technology                |
|--------------|---------------------------|
| UI framework | React 18 + JSX            |
| Language     | JavaScript (ES2024)       |
| Styling      | CSS3 with custom properties |
| Markup       | HTML5                     |
| Persistence  | LocalStorage API          |
| Build tool   | Vite 6                    |
| Linting      | ESLint 9 (flat config)    |
| Formatting   | Prettier 3                |

---

## Project Structure

```
empty-test-repository/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── NoteCard/
│   │   │   ├── NoteCard.jsx        # Single note display
│   │   │   └── NoteCard.css
│   │   ├── NoteForm/
│   │   │   ├── NoteForm.jsx        # Note creation form
│   │   │   └── NoteForm.css
│   │   └── NoteList/
│   │       ├── NoteList.jsx        # List of NoteCard components
│   │       └── NoteList.css
│   ├── hooks/
│   │   └── useLocalStorage.js      # useState + localStorage sync hook
│   ├── utils/
│   │   └── localStorage.js         # Raw localStorage helpers
│   ├── styles/
│   │   ├── index.css               # Design tokens, reset, global utilities
│   │   └── App.css                 # App-level layout styles
│   ├── App.jsx                     # Root component
│   └── main.jsx                    # React DOM entry point
├── index.html                      # Vite HTML template
├── vite.config.js
├── eslint.config.js
├── .prettierrc
├── .editorconfig
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm v9+ (bundled with Node.js) **or** [pnpm](https://pnpm.io/) / [yarn](https://yarnpkg.com/)

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (opens at http://localhost:3000)
npm run dev
```

### Available Scripts

| Command          | Description                               |
|------------------|-------------------------------------------|
| `npm run dev`    | Start Vite dev server with HMR            |
| `npm run build`  | Production build → `dist/`               |
| `npm run preview`| Locally preview the production build     |
| `npm run lint`   | Run ESLint over `src/`                   |
| `npm run lint:fix` | Auto-fix ESLint issues                 |
| `npm run format` | Format all source files with Prettier    |

---

## Using the LocalStorage Hook

The `useLocalStorage` hook is a drop-in replacement for `useState` that automatically persists its value:

```js
import useLocalStorage from './hooks/useLocalStorage';

function MyComponent() {
  // Works exactly like useState, but persists across page loads
  const [count, setCount] = useLocalStorage('my_count', 0);

  return (
    <button onClick={() => setCount(c => c + 1)}>
      Clicked {count} times
    </button>
  );
}
```

### Raw utility helpers

For non-component code (services, tests, etc.) use the utilities in `src/utils/localStorage.js`:

```js
import { getItem, setItem, removeItem, isAvailable } from './utils/localStorage';

if (isAvailable()) {
  setItem('user', { name: 'Alice', theme: 'dark' });
  const user = getItem('user');           // { name: 'Alice', theme: 'dark' }
  removeItem('user');
}
```

---

## Code Style

This project uses **ESLint** (flat config) and **Prettier** for consistent code style.

- ESLint rules: `eslint.config.js`
- Prettier options: `.prettierrc`
- Editor integration: `.vscode/settings.json` (VS Code auto-format on save)

---

## License

MIT
