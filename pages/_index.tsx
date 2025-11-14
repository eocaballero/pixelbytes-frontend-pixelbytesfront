import React from "react";
import { Helmet } from "react-helmet";
import { ChevronRight } from "lucide-react";
import { Progress } from "../components/Progress";
import { useTranslation } from "../helpers/translations";
import styles from "./_index.module.css";

export default function IndexPage() {
  const t = useTranslation();
  
  const services = [
    t.home_service1,
    t.home_service2,
    t.home_service3,
    t.home_service4,
    t.home_service5,
    t.home_service6,
    t.home_service7,
  ];

  return (
    <>
      <Helmet>
        <title>Pixelbytes - {t.home_hero_title}</title>
        <meta
          name="description"
          content="Somos un grupo que reúne los requisitos necesarios para llevar a cabo sus proyectos de diseño web, multimedia y soluciones informáticas en general."
        />
      </Helmet>
      <div className={styles.pageContainer}>
        {/* Hero Section */}
        <section className={styles.heroSection}>
          <div className={styles.heroContent}>
            <div className={styles.heroSectionContent}>
              <div className={styles.imageGrid}>
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=600&auto=format&fit=crop&q=80" 
                  alt="Equipo trabajando en colaboración" 
                  className={styles.gridImage}
                />
                <img 
                  src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=600&auto=format&fit=crop&q=80" 
                  alt="Desarrollo y código" 
                  className={styles.gridImage}
                />

              </div>
              <div className={styles.textContent}>
                <h2 className={styles.heroSectionTitle}>{t.home_hero_title}</h2>
                <p className={styles.heroSectionText}>
                  {t.home_hero_text1}
                </p>
                <p className={styles.heroSectionText}>
                  {t.home_hero_text2}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Two Column Section */}
        <section className={styles.twoColumnSection}>
          <div className={styles.columnLeft}>
            <h2 className={styles.columnTitle}>{t.home_services_title}</h2>
            <ul className={styles.servicesList}>
              {services.map((service, index) => (
                <li key={index} className={styles.serviceItem}>
                  <ChevronRight size={16} className={styles.serviceIcon} />
                  <span>{service}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.columnRight}>
            <div className={styles.webBox}>
              <div className={styles.webBoxIcon}>{t.home_miweb_title}</div>
              <h3 className={styles.webBoxTitle}>{t.home_miweb_title}</h3>
              <p className={styles.webBoxText}>
                {t.home_miweb_description}
              </p>
              <div className={styles.satisfactionContainer}>
                <h3 className={styles.satisfactionTitle}>
                  <span>{t.home_satisfaction}</span>
                  <span>{t.home_satisfaction_percentage}</span>
                </h3>
                <Progress value={100} className={styles.satisfactionProgress} />
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}