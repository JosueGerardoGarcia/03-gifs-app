import { describe, expect, test, vi } from "vitest";
import { CustomSearch } from "./SearchBar";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";

describe('SearchBar', () => {
    test('Should render searchbar correctly', () => {
        const onQuery = vi.fn();
        const { container } = render(<CustomSearch onQuery={onQuery}></CustomSearch>);
        expect(container).toMatchSnapshot();
    });
    test('Should call onQuery with the correct calue after 700ms', async () => {
        const onQuery = vi.fn();
        render(<CustomSearch onQuery={onQuery}></CustomSearch>);
        const input = screen.getByRole('textbox');
        fireEvent.change(input, { target: { value: 'test' } });
        await waitFor(() => {
            expect(onQuery).toHaveBeenCalled();
            expect(onQuery).toHaveBeenCalledWith('test');
        });
    });
    test('Should call only once with the last value (debounce)', async () => {
        const onQuery = vi.fn();
        render(<CustomSearch onQuery={onQuery}></CustomSearch>);
        const input = screen.getByRole('textbox');
        fireEvent.change(input, { target: { value: 't' } });
        fireEvent.change(input, { target: { value: 'te' } });
        fireEvent.change(input, { target: { value: 'tes' } });
        fireEvent.change(input, { target: { value: 'test' } });
        await waitFor(() => {
            expect(onQuery).toHaveBeenCalledTimes(1);
            expect(onQuery).toHaveBeenCalledWith('test');
        });
    });
    test('Should call onQuery when button clicket with the input value', async () => {
        const onQuery = vi.fn();
        render(<CustomSearch onQuery={onQuery}></CustomSearch>);
        const input = screen.getByRole('textbox');
        fireEvent.change(input, { target: { value: 'test' } });
        const button = screen.getByRole('button');
        fireEvent.click(button);
        await waitFor(() => {
            expect(onQuery).toHaveBeenCalledTimes(1);
            expect(onQuery).toHaveBeenCalledWith('test');
        });
    });
    test('Should the input has the correct placeholder value', () => {
        render(<CustomSearch onQuery={() => { }} placeHolder="Hola"></CustomSearch>);
        expect(screen.getByPlaceholderText('Hola')).toBeDefined();
    })
})