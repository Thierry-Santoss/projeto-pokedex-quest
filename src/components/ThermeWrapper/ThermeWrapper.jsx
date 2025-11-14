import { useDarkMode } from "../../context/darkModeContext";
import { useEffect } from "react";

export default function ThermeWrapper({ children }) {
  const { darkMode } = useDarkMode();

  useEffect(() => {
    document.body.className = darkMode ? "dark-mode" : "";
  }, [darkMode]);

  return children;
}
