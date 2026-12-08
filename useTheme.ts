import { useEffect, useState } from "react";

// Light or dark mode, remembered in localStorage and applied as data-t on <html>.
export function useTheme() {
  const [dark, setDark] = useState(
    () => localStorage.getItem("myroot_dark") === "1",
  );
  useEffect(() => {
    document.documentElement.dataset.t = dark ? "dark" : "";
    localStorage.setItem("myroot_dark", dark ? "1" : "0");
  }, [dark]);
  return { dark, toggle: () => setDark((d) => !d) };
}
