"use client";
import styles from "./Footer.module.css";


import { useEffect, useState } from "react";

export function CurrentYear() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <span>{year ?? ""}</span>;
}

const Footer = () => {

    return(
        <footer className={styles.footer}>
            <p className={styles.footer__text}> &copy; <CurrentYear /> Viajinx - Todos os direitos reservados.</p>
        </footer>
    );
}

export default Footer;