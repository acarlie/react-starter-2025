// Example unit tests - this code really doesn't need testing though.

import { counterReducer, type CounterState, type CounterAction } from "./counter-reducer";

describe("counterReducer", () => {
    const initialState: CounterState = { count: 0 };

    it("should increment the count", () => {
        const action: CounterAction = {
            type: "increment",
        };
        const newState = counterReducer(initialState, action);
        expect(newState.count).toBe(1);
    });

    it("should decrement the count", () => {
        const action: CounterAction = {
            type: "decrement",
        };
        const newState = counterReducer(initialState, action);
        expect(newState.count).toBe(-1);
    });
});
