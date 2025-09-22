import React from "react";
import styles from "./card.module.css";

type CardProps = { title: string; children?: React.ReactNode };

export const Card = ({ title, children }: CardProps) => (
    <section className={styles.card}>
        <h2 className={styles.cardTitle}>{title}</h2>
        {children}
    </section>
);
