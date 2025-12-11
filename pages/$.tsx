import React from "react";
import { Helmet } from "react-helmet";
import { useTranslation } from "../helpers/translations";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { NOT_FOUND_IMAGE_URL } from "../helpers/assetUrls";
import { Button } from "../components/Button";
import styles from "./$.module.css";

export default function NotFoundPage() {
  const t = useTranslation();
  
  return (
    <>
      <Helmet>
        <title>{t.notfound_title} - PIXELBYTES</title>
        <meta name="description" content={t.notfound_title} />
      </Helmet>
      <main className={styles.container}>
        <div className={styles.content}>
          <img
            src={NOT_FOUND_IMAGE_URL}
            alt="PIXELBYTES"
            className={styles.image}
          />
          <h1 className={styles.constructionText}>{t.notfound_title}</h1>
          <Button asChild size="lg">
            <Link to="/">
              <ArrowLeft size={20} />
              {t.notfound_button}
            </Link>
          </Button>
        </div>
      </main>
    </>
  );
}