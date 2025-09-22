import { jest } from "@jest/globals";

import { render, screen } from "@testing-library/react";
import { Count } from "./count";
import { CounterContext } from "./counter-provider";

const mockDispatch = jest.fn();

describe("Count", () => {
    it("should display a number", () => {
        render(
            <CounterContext value={{ state: { count: 0 }, dispatch: mockDispatch }}>
                <Count />
            </CounterContext>
        );
        const integerRegex = /^-?\d+$/;
        const countText = screen.getByTestId("counter-count").textContent;
        expect(countText).toMatch(integerRegex);
    });
});
