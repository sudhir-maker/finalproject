import { useState, useEffect } from "react";

function ThemePage() {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div className="page">
      <h1>Theme & LocalStorage</h1>

      <p>Current Theme: {theme}</p>

      <button
        onClick={() =>
          setTheme(
            theme === "light" ? "dark" : "light"
          )
        }
      >
        Switch Theme
      </button>
    </div>
  );
}

export default ThemePage;