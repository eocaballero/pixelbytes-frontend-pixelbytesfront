import React from "react";
import { Languages } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./DropdownMenu";
import { Button } from "./Button";
import { Language, useLanguage } from "../helpers/language";
import { useTranslation } from "../helpers/translations";
import styles from "./LanguageSwitch.module.css";

export interface LanguageSwitchProps {
  /**
   * Optional CSS class to apply to the component.
   */
  className?: string;
  /**
   * If true, displays the language label next to the icon.
   */
  showLabel?: boolean;
  /**
   * Optional callback to invoke after language change.
   */
  onLanguageChange?: (lang: Language) => void;
}

export const LanguageSwitch = ({
  className,
  showLabel = false,
  onLanguageChange,
}: LanguageSwitchProps) => {
  const [currentLanguage, setLanguage] = useLanguage();
  const t = useTranslation();

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    onLanguageChange?.(lang);
  };

  const getLanguageLabel = (lang: Language) => {
    switch (lang) {
      case "es":
        return "Español";
      case "en":
        return "English";
      case "it":
        return "Italiano";
      default:
        return "Español";
    }
  };

  const languages: { key: Language; label: string }[] = [
    { key: "es", label: "Español" },
    { key: "en", label: "English" },
    { key: "it", label: "Italiano" },
  ];

  return (
    <div className={`${styles.container} ${className || ""}`}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size={showLabel ? "md" : "icon-md"}
            aria-label={t.lang_aria(getLanguageLabel(currentLanguage))}
            className={`${styles.switchButton} ${
              showLabel ? styles.buttonWithLabel : ""
            }`}
          >
            <Languages className={styles.icon} />
            {showLabel && (
              <span className={styles.label}>
                {getLanguageLabel(currentLanguage)}
              </span>
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {languages.map(({ key, label }) => (
            <DropdownMenuItem
              key={key}
              className={currentLanguage === key ? styles.activeItem : ""}
              onClick={() => handleLanguageChange(key)}
            >
              <span className={styles.langCode}>{key.toUpperCase()}</span>
              {label}
              {currentLanguage === key && (
                <span className={styles.checkmark}>✓</span>
              )}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};