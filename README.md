# React Core Patterns Dashboard

A practical ReactJS showcase built with **React 19** and **Vite**, demonstrating real-world frontend patterns commonly used in production applications and full-stack technical interviews.

## Tech Stack

- **Frontend:** React 19, JavaScript (ES6+), CSS3
- **Build Tool:** Vite
- **Linting:** Oxlint
- **APIs Used:** [JSONPlaceholder](https://jsonplaceholder.typicode.com/) & [DummyJSON](https://dummyjson.com/)

## Implemented Components & Concepts

| Component | File | React Concepts Demonstrated |
| --- | --- | --- |
| **Skills Manager** | `src/App.jsx` | Controlled form inputs, lifting state up, immutable array updates (`spread` & `.filter()`) |
| **Users From API** | `src/Data.jsx` | `useEffect` data fetching on mount, `loading` and `error` state handling |
| **Live Product Search** | `src/Search.jsx` | Debounced API search (`setTimeout` cleanup) and `AbortController` to prevent race conditions |
| **Login Form** | `src/Login.jsx` | Multi-field form state, async `POST` request, HTTP error checking (`!res.ok`), submit disabling |
| **Profile Dropdown** | `src/Menu.jsx` | `useRef` DOM access, click-outside & `Escape` key detection with event listener cleanup |
| **Filterable Task Table** | `src/AdminPanel.jsx` | Derived state with `useMemo` for combined search and status filtering |
| **Pagination** | `src/Pagination.jsx` | Client-side list slicing and boundary-disabled navigation controls |
| **Shopping Cart** | `src/ShoppingCart.jsx` | Nested immutable updates, quantity management, and derived totals via `.reduce()` |
| **Theme Toggle** | `src/ThemeToggle.jsx` | Lazy `useState` initialization and `localStorage` persistence via `useEffect` |

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm

### Installation & Local Development

```bash
# Install dependencies
npm install

# Start the Vite development server
npm run dev
```

Open `http://localhost:5173` in your browser.

### Production Build & Linting

```bash
# Build for production (outputs to dist/)
npm run build

# Preview production build locally
npm run preview

# Run linter
npm run lint
```

## Demo Notes

- **Live Login (`src/Login.jsx`):** Uses DummyJSON's test auth endpoint (`emilys` / `emilyspass` for a successful login, or any invalid credentials to test error handling).
- **Live Product Search (`src/Search.jsx`):** Try searching `"phone"` or `"laptop"`.
