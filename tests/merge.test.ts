import { merge } from '../src/merge';

describe('merge function', () => {
    
    test('should merge and sort correctly', () => {
        const c1 = [10, 5, 1]; // Max -> Min
        const c2 = [2, 4, 8];  // Min -> Max
        const c3 = [3, 6, 9];  // Min -> Max

        const result = merge(c1, c2, c3);
        
        expect(result).toEqual([1, 2, 3, 4, 5, 6, 8, 9, 10]);
    });

    test('should handle empty arrays', () => {
        const result = merge([], [], []);
        expect(result).toEqual([]);
    });
});