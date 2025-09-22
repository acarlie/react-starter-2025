export type CounterAction = { type: "decrement" } | { type: "increment" } | { type: "reset" };

export type CounterState = {
    count: number;
};

export function counterReducer(state: CounterState, action: CounterAction): CounterState {
    switch (action.type) {
        case "decrement":
            return { count: state.count - 1 };
            break;
        case "increment":
            return { count: state.count + 1 };
            break;
        case "reset":
        default:
            return { count: 0 };
            break;
    }
}
