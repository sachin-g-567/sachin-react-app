import { useEffect, useState } from "react";

function ThemeToggle() {
  // Lazy initializer: reads localStorage only ONCE on first render
  const [dark, setDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <div
      style={{
        padding: "16px",
        borderRadius: "8px",
        background: dark ? "#1f2028" : "#f4f3ec",
        color: dark ? "#f3f4f6" : "#08060d",
      }}
    >
      <p>Current theme: {dark ? "Dark" : "Light"}</p>
      <button onClick={() => setDark((prev) => !prev)}>
        Switch to {dark ? "Light" : "Dark"}
      </button>
    </div>
  );
}

export default ThemeToggle;