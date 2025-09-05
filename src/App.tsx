import { useEffect, useState } from "react";
import "./App.css";
import Login from "./pages/login";
import { LanguageProvider } from "./context/LanguageContext";
import Settings from "./pages/Settings";

function App() {
  const [currentPage, setCurrentPage] = useState<"login" | "settings">("login"); // <-- page courante
  const [menuPos, setMenuPos] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      setMenuPos({ x: e.clientX, y: e.clientY });
    };

    const handleClick = () => setMenuPos(null);

    window.addEventListener("contextmenu", handleContextMenu);
    window.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("contextmenu", handleContextMenu);
      window.removeEventListener("click", handleClick);
    };
  }, []);

  // Fonction pour rendre la page en fonction du state
  const renderPage = () => {
    switch (currentPage) {
      case "login":
        return <Login goToSettings={() => setCurrentPage("settings")} />;
      case "settings":
        return <Settings goToLogin={() => setCurrentPage("login")} />;
      default:
        return <Login goToSettings={() => setCurrentPage("settings")} />;
    }
  };

  return (
    <LanguageProvider>
      <main>
        {renderPage()}

        {/* Menu contextuel custom */}
        {menuPos && (
          <div
            style={{
              position: "absolute",
              top: menuPos.y,
              left: menuPos.x,
              background: "var(--xfjksdx)",
              color: "#fff",
              padding: "8px",
              borderRadius: "4px",
              zIndex: 1000,
              minWidth: "120px",
            }}
          >
            <p style={{ margin: 0, padding: "4px 8px", cursor: "pointer" }}>
              Option 1
            </p>
            <hr />
            <p style={{ margin: 0, padding: "4px 8px", cursor: "pointer" }}>
              Option 2
            </p>
            <hr />
            <p style={{ margin: 0, padding: "4px 8px", cursor: "pointer" }}>
              Option 3
            </p>
          </div>
        )}
      </main>
    </LanguageProvider>
  );
}

export default App;
