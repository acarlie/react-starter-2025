import { useCounterContext } from "./counter-provider";
import styles from "./counter.module.css";

export const CounterButtons = () => {
    const { dispatch } = useCounterContext();

    return (
        <>
            <div className="flex-05">
                <button
                    type="button"
                    aria-label="Decrement count"
                    className={styles.countButtonSquare}
                    onClick={() => dispatch({ type: "decrement" })}
                >
                    -
                </button>
                <button
                    type="button"
                    aria-label="Increment count"
                    className={styles.countButtonSquare}
                    onClick={() => dispatch({ type: "increment" })}
                >
                    +
                </button>
            </div>
            <div>
                <button
                    type="button"
                    className={styles.countButton}
                    onClick={() => dispatch({ type: "reset" })}
                >
                    Reset
                </button>
            </div>
        </>
    );
};
