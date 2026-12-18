import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./App.css";
import App from "./App.jsx";
import Data from "./Data.jsx";
import Data_srch from "./Search.jsx";
import Data_login from "./Login.jsx";
import Menu from "./Menu.jsx";
import AdminPanel from "./AdminPanel.jsx";
import Pagination from "./Pagination.jsx";
import ShoppingCart from "./ShoppingCart.jsx";
import ThemeToggle from "./ThemeToggle";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div className="page">
      <header className="page-header">
        <span className="eyebrow">ReactJS</span>
        <h1>Core Patterns Dashboard</h1>
        <p className="subtitle">
          Three real-world components: immutable state updates, API fetching
          with <code>useEffect</code>, and debounced search with{" "}
          <code>AbortController</code>.
        </p>
      </header>

      <main className="dashboard-grid">
        <section className="card">
          <div className="card-header">
            <span className="tag">Step 2 · State &amp; Forms</span>
            <h2>My Skills</h2>
          </div>
          <App />
        </section>

        <section className="card">
          <div className="card-header">
            <span className="tag">useEffect & Fetching Data from an API</span>
            <h2>Users From API</h2>
          </div>
          <Data />
        </section>

        <section className="card">
          <div className="card-header">
            <span className="tag">
              Debounced Search Bar (Preventing API Spam)
            </span>
            <h2>
              Real-life use: A search box (users, products, jobs) that calls
              your Python backend as the user types—without firing an API
              request on every single keystroke.
            </h2>
          </div>
          <Data_srch />
        </section>
        <section className="card">
          <div className="card-header">
            <span className="tag">Full-Stack Login Form</span>
            <h2>
              Real-life use: Submitting credentials to a FastAPI/Flask /login
              endpoint, disabling the button while loading, and showing backend
              errors cleanly.
            </h2>
          </div>
          <Data_login
            onLoginSuccess={(user) => alert(`Welcome ${user.firstName}!`)}
          />
        </section>

        <section className="card">
          <div className="card-header">
            <span className="tag">
              Dropdown / Modal with "Click Outside & Escape"
            </span>
            <h2>
              Real-life use: Profile menus, modals, or confirmation popups.
            </h2>
          </div>
          <Menu />
        </section>

        <section className="card">
          <div className="card-header">
            <span className="tag">Filterable Dashboard Table</span>
            <h2>
              Real-life use: Admin panels, order lists, or employee tables with
              search + status filter.
            </h2>
          </div>
          <AdminPanel
            tasks={[
              { id: 1, title: "Build React Login UI", status: "done" },
              { id: 2, title: "Setup FastAPI Backend", status: "open" },
              { id: 3, title: "Connect CORS & Auth", status: "open" },
              { id: 4, title: "Practice Python Questions", status: "done" },
            ]}
          />
        </section>

        <section className="card">
          <div className="card-header">
            <span className="tag">
              Pagination Component (Real-World Lists & Tables)
            </span>
            <h2>
              Where it's used: User lists, product catalogs, order
              history—anywhere you shouldn't render 500 rows at once.
            </h2>
          </div>
          <Pagination />
        </section>
        <section className="card">
          <div className="card-header">
            <span className="tag">Shopping Cart / Quantity Manager</span>
            <h2>
              Where it's used: E-commerce carts, invoice builders, subscription
              seat selectorssssssssss.
            </h2>
          </div>
          <ShoppingCart />
        </section>

        <section className="card">
          <div className="card-header">
            <span className="tag">
              Persistent Theme / Setting with localStorage (Lazy useState)
            </span>
            <h2>
              Where it's used: Dark/light mode, remembering sidebar collapsed
              state, saving draft form inputs...............
            </h2>
          </div>
          <ThemeToggle />
        </section>
      </main>
    </div>
  </StrictMode>,
);
