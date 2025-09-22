import { jest } from "@jest/globals";
import { render, screen, fireEvent } from "@testing-library/react";
import { CounterButtons } from "./counter-buttons";
import { CounterContext } from "./counter-provider";

const mockDispatch = jest.fn();

describe("CounterButtons", () => {
    beforeEach(() => {
        mockDispatch.mockClear();
    });

    it("calls dispatch with decrement when - button clicked", () => {
        render(
            <CounterContext value={{ state: { count: 0 }, dispatch: mockDispatch }}>
                <CounterButtons />
            </CounterContext>
        );
        fireEvent.click(screen.getByRole("button", { name: /decrement count/i }));
        expect(mockDispatch).toHaveBeenCalledWith({ type: "decrement" });
    });

    it("calls dispatch with increment when + button clicked", () => {
        render(
            <CounterContext value={{ state: { count: 0 }, dispatch: mockDispatch }}>
                <CounterButtons />
            </CounterContext>
        );
        fireEvent.click(screen.getByRole("button", { name: /increment count/i }));
        expect(mockDispatch).toHaveBeenCalledWith({ type: "increment" });
    });

    it("calls dispatch with reset when reset button clicked", () => {
        render(
            <CounterContext value={{ state: { count: 0 }, dispatch: mockDispatch }}>
                <CounterButtons />
            </CounterContext>
        );
        fireEvent.click(screen.getByRole("button", { name: /reset/i }));
        expect(mockDispatch).toHaveBeenCalledWith({ type: "reset" });
    });
});
