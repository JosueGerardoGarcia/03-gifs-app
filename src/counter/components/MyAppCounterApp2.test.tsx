import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { MyAppCounterApp } from "./MyAppCounterApp";

const handleAddMock = vi.fn();
const handlSubtractMock = vi.fn()
const handleResetMock = vi.fn()
vi.mock('../hooks/useCounter', () => ({
    useCounter: () => ({
        counter: 40,
        handleAdd: handleAddMock,
        handleSubtract: handlSubtractMock,
        handleReset: handleResetMock
    })
}));

describe('MyAppCounterApp', () => {
    test('Should render the component', () => {
        render(<MyAppCounterApp></MyAppCounterApp>);
        screen.debug();
        expect(screen.getByRole('heading', { level: 1 }).innerHTML).toContain('counter: 40');
        expect(screen.getByRole('button', { name: '+1' })).toBeDefined();
        expect(screen.getByRole('button', { name: '-1' })).toBeDefined();
        expect(screen.getByRole('button', { name: 'Reset' })).toBeDefined();
    });
    test('should call handelAdd if button is clicked', () => {
        render(<MyAppCounterApp></MyAppCounterApp>);
        fireEvent.click(screen.getByRole('button', { name: '+1' }));
        expect(handleAddMock).toHaveBeenCalled();
        expect(handlSubtractMock).not.toHaveBeenCalled();
        expect(handleResetMock).not.toHaveBeenCalled();
    });
});