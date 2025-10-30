import React from "react";
import { Helmet } from "react-helmet";
import { ChevronRight } from "lucide-react";
import { Progress } from "../components/Progress";
import styles from "./_index.module.css";

export default function IndexPage() {
  const services = [
    "Diseño y desarrollo web",
    "Presentaciones multimedia",
    "Diseño de logotipos e identidad empresarial",
    "Gráfica y HTML para campañas publicitarias",
    "Venta y mantenimiento de equipos",
    "Insumos para hogares y oficinas",
    "Software, antivirus, aplicaciones",
  ];

  return (
    <>
      <Helmet>
        <title>PIXELBYTES - Diseño Web y Soluciones Informáticas</title>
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
                <h2 className={styles.heroSectionTitle}>¿Quienes somos?</h2>
                <p className={styles.heroSectionText}>
                  Somos un equipo especializado en diseño web, multimedia y
                  soluciones informáticas. Combinamos experiencia técnica con
                  planificación estratégica para desarrollar proyectos a medida
                  que se adaptan a tus necesidades reales.
                </p>
                <p className={styles.heroSectionText}>
                  Tu satisfacción es nuestra prioridad, y por eso te acompañamos en cada
                  etapa: asesoramiento, diseño e implementación, asegurando
                  resultados funcionales, estéticos y escalables.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Two Column Section */}
        <section className={styles.twoColumnSection}>
          <div className={styles.columnLeft}>
            <h2 className={styles.columnTitle}>Servicios</h2>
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
              <div className={styles.webBoxIcon}>Mi Web</div>
              <h3 className={styles.webBoxTitle}>Impulsamos tu presencia online</h3>
              <p className={styles.webBoxText}>
                Convertí tu idea en una aplicación web profesional. Te ayudamos a estar presente en internet con soluciones a medida que potencian tu emprendimiento. ¡Tu éxito también es el nuestro!
              </p>
              <div className={styles.satisfactionContainer}>
                <h3 className={styles.satisfactionTitle}>
                  <span>Satisfacción garantizada</span>
                  <span>100%</span>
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