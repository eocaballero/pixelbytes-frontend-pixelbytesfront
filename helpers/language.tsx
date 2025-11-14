import { useState, useEffect, useCallback } from "react";

export type Language = "es" | "en" | "it";

const LANGUAGE_STORAGE_KEY = "pixelbytes-language";

/**
 * Parses the browser's language code to determine the best match.
 * "es", "es-*" -> "es"
 * "en", "en-*" -> "en"
 * "it", "it-*" -> "it"
 * Defaults to "es" for any other language.
 * @returns {Language} The detected language.
 */
function getBrowserLanguage(): Language {
  if (typeof window === "undefined") {
    return "es";
  }
  const lang = window.navigator.language.toLowerCase();
  if (lang.startsWith("es")) return "es";
  if (lang.startsWith("en")) return "en";
  if (lang.startsWith("it")) return "it";
  return "es";
}

/**
 * Gets the current language from localStorage, falling back to the browser's
 * preferred language, and finally defaulting to Spanish ('es').
 * @returns {Language} The current language.
 */
export function getCurrentLanguage(): Language {
  if (typeof window === "undefined") {
    return "es";
  }
  try {
    const storedLang = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (storedLang === "es" || storedLang === "en" || storedLang === "it") {
      return storedLang;
    }
  } catch (error) {
    console.error("Failed to read language from localStorage", error);
  }
  return getBrowserLanguage();
}

/**
 * Sets the application language and persists it to localStorage.
 * @param {Language} lang The language to set.
 */
export function setLanguage(lang: Language): void {
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    // Dispatch a storage event to notify other tabs/windows
    window.dispatchEvent(
      new StorageEvent("storage", {
        key: LANGUAGE_STORAGE_KEY,
        newValue: lang,
      })
    );
  } catch (error) {
    console.error("Failed to save language to localStorage", error);
  }
}

/**
 * A React hook to get and set the current application language.
 * It initializes from localStorage/browser settings and syncs across tabs.
 * @returns {[Language, (lang: Language) => void]} A tuple containing the current language and a function to set it.
 */
export function useLanguage(): [Language, (lang: Language) => void] {
  const [language, setLangState] = useState<Language>(getCurrentLanguage);

  const setLanguageCallback = useCallback((lang: Language) => {
    setLanguage(lang);
    setLangState(lang);
  }, []);

  useEffect(() => {
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === LANGUAGE_STORAGE_KEY && event.newValue) {
        if (
          event.newValue === "es" ||
          event.newValue === "en" ||
          event.newValue === "it"
        ) {
          setLangState(event.newValue);
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  return [language, setLanguageCallback];
}