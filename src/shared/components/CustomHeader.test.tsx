import { describe, expect, test } from "vitest";
import { CustomHeader } from "./CustomHeader";
import { render, screen } from "@testing-library/react";
interface Props {
    title: string,
    description?: string
}
const mockProps: Props = {
    title: 'Test Title',
    description: 'Test Description'
}
describe('CustomHeader', () => {
    // METODO PARA REFRESCAR TODAS LAS PRUEBAS
    // afterEach(() => {
    //     vi.clearAllMocks();
    // })
    test('should render the title corectly', () => {
        const { } = render(<CustomHeader title={mockProps.title}></CustomHeader>)
        expect(screen.getByText(mockProps.title)).toBeDefined();

    })
    test('should render the description when provided', () => {
        const { } = render(<CustomHeader title={mockProps.title} description={mockProps.description}></CustomHeader>)
        expect(screen.getByText(mockProps.description!)).toBeDefined();

    })
    test('should render description when not provided', () => {
        const { container } = render(<CustomHeader title={mockProps.title}></CustomHeader>);
        const divElement = container.querySelector('.content-center');
        const h1 = divElement?.querySelector('h1');
        expect(h1?.innerHTML).toBe(mockProps.title)
        const p = divElement?.querySelector('p');
        expect(p).toBeNull()
    })
})