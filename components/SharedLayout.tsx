import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import styles from "./SharedLayout.module.css";

interface SharedLayoutProps {
  children: React.ReactNode;
}

export const SharedLayout = ({ children }: SharedLayoutProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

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
              src="https://assets.floot.app/b8a35fa9-4ace-4571-b758-450ba6aec3cb/26ebbd22-7395-4fe7-a10f-681d25e1f3fd.png" 
              alt="PIXELBYTES" 
              className={styles.logo}
            />
          </Link>
          
          {/* Desktop Navigation */}
          <nav className={styles.desktopNav}>
            <Link to="/">Inicio</Link>
            <span className={styles.navSeparator}>|</span>
            <Link to="/aplicaciones">Aplicaciones</Link>
            <span className={styles.navSeparator}>|</span>
            <Link to="/webs">Webs</Link>
            <span className={styles.navSeparator}>|</span>
            <Link to="/contacto">Contacto</Link>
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
              Inicio
            </Link>
            <Link 
              to="/aplicaciones" 
              onClick={closeMobileMenu}
              className={location.pathname === '/aplicaciones' ? styles.activeLink : ''}
            >
              Aplicaciones
            </Link>
            <Link 
              to="/webs" 
              onClick={closeMobileMenu}
              className={location.pathname === '/webs' ? styles.activeLink : ''}
            >
              Webs
            </Link>
            <Link 
              to="/contacto" 
              onClick={closeMobileMenu}
              className={location.pathname === '/contacto' ? styles.activeLink : ''}
            >
              Contacto
            </Link>
            <div className={styles.mobileMenuSecondary}>
              <Link 
                to="/faqs" 
                onClick={closeMobileMenu}
                className={location.pathname === '/faqs' ? styles.activeLink : ''}
              >
                Faq's
              </Link>
              <Link 
                to="/aviso-legal" 
                onClick={closeMobileMenu}
                className={location.pathname === '/aviso-legal' ? styles.activeLink : ''}
              >
                Aviso Legal
              </Link>
              <Link 
                to="/mapa" 
                onClick={closeMobileMenu}
                className={location.pathname === '/mapa' ? styles.activeLink : ''}
              >
                Mapa del Sitio
              </Link>
              <Link 
                to="/enlaces" 
                onClick={closeMobileMenu}
                className={location.pathname === '/enlaces' ? styles.activeLink : ''}
              >
                Enlaces
              </Link>
            </div>
          </nav>
        </>
      )}

      <main className={styles.main}>{children}</main>
      
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerLeft}>
            <img 
              src="https://assets.floot.app/b8a35fa9-4ace-4571-b758-450ba6aec3cb/26ebbd22-7395-4fe7-a10f-681d25e1f3fd.png" 
              alt="PIXELBYTES" 
              className={styles.footerLogo}
            />
          </div>
          <div className={styles.footerCenter}>
            <p className={styles.footerInfo}>info@pixelbytes.com.ar | +54-351-3659054</p>
          </div>
        </div>
      </footer>
    </div>
  );
};