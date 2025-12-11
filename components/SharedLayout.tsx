import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { ThemeModeSwitch } from "./ThemeModeSwitch";
import { LanguageSwitch } from "./LanguageSwitch";
import { useTranslation } from "../helpers/translations";
import { useIsDarkMode } from "../helpers/useIsDarkMode";
import styles from "./SharedLayout.module.css";

const LOGO_LIGHT =
  "https://assets.floot.app/b8a35fa9-4ace-4571-b758-450ba6aec3cb/df9430b6-c0bc-447f-a958-1e012f045ae9.png";
const LOGO_DARK =
"https://assets.floot.app/b8a35fa9-4ace-4571-b758-450ba6aec3cb/0c590ab0-234c-4a9d-bc11-820178285593.png";

interface SharedLayoutProps {
  children: React.ReactNode;
}

export const SharedLayout = ({ children }: SharedLayoutProps) => {
  const t = useTranslation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isDarkMode = useIsDarkMode();
  const logoSrc = isDarkMode ? LOGO_DARK : LOGO_LIGHT;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <Link to="/" onClick={closeMobileMenu}>
            <img
              src={logoSrc}
              alt="PIXELBYTES"
              className={styles.logo}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className={styles.desktopNav}>
            <Link to="/">{t.nav_home}</Link>
            <span className={styles.navSeparator}>|</span>
            <Link to="/aplicaciones">{t.nav_apps}</Link>
            <span className={styles.navSeparator}>|</span>
            <Link to="/webs">{t.nav_websites}</Link>
            <span className={styles.navSeparator}>|</span>
            <Link to="/contacto">{t.nav_contact}</Link>
            <span className={styles.navSeparator}>|</span>
            <ThemeModeSwitch />
            <LanguageSwitch />
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className={styles.mobileMenuToggle}
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <>
          <div 
            className={styles.mobileMenuOverlay}
            onClick={closeMobileMenu}
          />
          <nav className={styles.mobileMenu}>
            <Link 
              to="/" 
              onClick={closeMobileMenu}
              className={location.pathname === '/' ? styles.activeLink : ''}
            >
              {t.nav_home}
            </Link>
            <Link 
              to="/aplicaciones" 
              onClick={closeMobileMenu}
              className={location.pathname === '/aplicaciones' ? styles.activeLink : ''}
            >
              {t.nav_apps}
            </Link>
            <Link 
              to="/webs" 
              onClick={closeMobileMenu}
              className={location.pathname === '/webs' ? styles.activeLink : ''}
            >
              {t.nav_websites}
            </Link>
            <Link 
              to="/contacto" 
              onClick={closeMobileMenu}
              className={location.pathname === '/contacto' ? styles.activeLink : ''}
            >
              {t.nav_contact}
            </Link>
            <div className={styles.mobileMenuThemeSwitch}>
              <ThemeModeSwitch showLabel={true} onThemeChange={closeMobileMenu} />
              <LanguageSwitch showLabel={true} onLanguageChange={closeMobileMenu} />
            </div>
          </nav>
        </>
      )}

      <main className={styles.main}>{children}</main>
      
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerLeft}>
            <img
              src={logoSrc}
              alt="PIXELBYTES"
              className={styles.footerLogo}
            />
          </div>
          <div className={styles.footerCenter}>
            <p className={styles.footerInfo}>info@pixelbytes.com.ar | +54-351-3659054 | +39-344-6620302</p>
          </div>
        </div>
      </footer>
    </div>
  );
};