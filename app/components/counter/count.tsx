import React from "react";
import { useCounterContext } from "./counter-provider";
import styles from "./counter.module.css";

export const Count = () => {
    const { state } = useCounterContext();

    return (
        <div data-testid="counter-count" className={styles.count}>
            {state?.count}
        </div>
    );
};
