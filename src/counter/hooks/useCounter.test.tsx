import { renderHook } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { useCounter } from './useCounter';
import { act } from 'react';
describe('useCounter', () => {

    test('Should initialize with default value of 10', () => {
        const { result } = renderHook(() => useCounter())
        expect(result.current.counter).toBe(10)
    })
    test('Should initialize with value ', () => {
        const { result } = renderHook(() => useCounter(20))
        expect(result.current.counter).toBe(20)
    })
    test('Should increment counter when handledAdd is called', () => {
        const { result } = renderHook(() => useCounter())
        act(() => {
            result.current.handleAdd();
        })
        expect(result.current.counter).toBe(10 + 1)
    })
    test('Should decrement counter when handleSubtract is called', () => {
        const { result } = renderHook(() => useCounter())
        act(() => {
            result.current.handleSubtract();
        })
        expect(result.current.counter).toBe(10 - 1)
    })
    test('Should reset counter when handleReset is called', () => {
        const { result } = renderHook(() => useCounter())
        act(() => {
            result.current.handleAdd();
        })
        expect(result.current.counter).toBe(11)
        act(() => {
            result.current.handleReset();
        })
        expect(result.current.counter).toBe(10)
    })
})