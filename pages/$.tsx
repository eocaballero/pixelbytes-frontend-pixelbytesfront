import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "../components/Button";
import styles from "./$.module.css";

export default function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>Página no encontrada - PIXELBYTES</title>
        <meta name="description" content="Página no encontrada." />
      </Helmet>
      <main className={styles.container}>
        <div className={styles.content}>
          <img
            src="https://assets.floot.app/b8a35fa9-4ace-4571-b758-450ba6aec3cb/f964a9c4-e1fa-4e97-9cdf-2a32aada2a84.png"
            alt="PIXELBYTES"
            className={styles.image}
          />
          <h1 className={styles.constructionText}>Sitio en construcción</h1>
          <Button asChild size="lg">
            <Link to="/">
              <ArrowLeft size={20} />
              Volver al inicio
            </Link>
          </Button>
        </div>
      </main>
    </>
  );
}