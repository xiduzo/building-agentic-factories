import { Button } from "@factories/ui/components/button";
import { SunMoon } from "lucide-react";
import { useCallback } from "react";

/** The key in `localStorage`. The script in the root route reads it too. */
export const THEME_KEY = "factories:theme";

/**
 * Runs before the first paint, so a stored or preferred dark theme does not
 * flash light first.
 */
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");var d=t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d)}catch(e){}})()`;

export function ThemeToggle() {
  const toggle = useCallback(() => {
    const dark = document.documentElement.classList.toggle("dark");
    localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
  }, []);
  return (
    <Button
      aria-label="Switch between light and dark"
      onClick={toggle}
      size="icon"
      variant="ghost"
    >
      <SunMoon />
    </Button>
  );
}
