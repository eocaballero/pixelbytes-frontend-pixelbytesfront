import { useState, useEffect } from "react";

/**
 * A custom hook that detects if the application is currently in dark mode.
 * It observes the "dark" class on document.body, which is toggled by the themeMode helper.
 *
 * @returns {boolean} True if dark mode is active, false otherwise.
 */
export function useIsDarkMode(): boolean {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Function to check the current state
    const checkDarkMode = () => {
      setIsDarkMode(document.body.classList.contains("dark"));
    };

    // Initial check
    checkDarkMode();

    // Create an observer instance linked to the callback function
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (
          mutation.type === "attributes" &&
          mutation.attributeName === "class"
        ) {
          checkDarkMode();
        }
      }
    });

    // Start observing the target node for configured mutations
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });

    // Clean up
    return () => {
      observer.disconnect();
    };
  }, []);

  return isDarkMode;
}