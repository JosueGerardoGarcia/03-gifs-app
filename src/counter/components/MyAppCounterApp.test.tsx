import { describe, expect, test } from "vitest";
import { MyAppCounterApp } from "./MyAppCounterApp";
import { fireEvent, render, screen } from "@testing-library/react";

describe('MyAppCounterApp', () => {
    test('Should render the component', () => {
        render(<MyAppCounterApp></MyAppCounterApp>);
        screen.debug();
        expect(screen.getByRole('heading', { level: 1 }).innerHTML).toContain('counter: 10');
        expect(screen.getByRole('button', { name: '+1' })).toBeDefined();
        expect(screen.getByRole('button', { name: '-1' })).toBeDefined();
        expect(screen.getByRole('button', { name: 'Reset' })).toBeDefined();
    })
    test('Should increment the counter', () => {
        render(<MyAppCounterApp></MyAppCounterApp>);
        fireEvent.click(screen.getByRole('button', { name: '+1' }));
        expect(screen.getByRole('heading', { level: 1 }).innerHTML).toContain('counter: 11')
    })
    test('Should decrement the counter', () => {
        render(<MyAppCounterApp></MyAppCounterApp>);
        fireEvent.click(screen.getByRole('button', { name: '-1' }));
        expect(screen.getByRole('heading', { level: 1 }).innerHTML).toContain('counter: 9')
    })
    test('Should reset the counter', () => {
        render(<MyAppCounterApp></MyAppCounterApp>);
        fireEvent.click(screen.getByRole('button', { name: '+1' }));
        expect(screen.getByRole('heading', { level: 1 }).innerHTML).toContain('counter: 11');
        fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
        expect(screen.getByRole('heading', { level: 1 }).innerHTML).toContain('counter: 10')
    })
})