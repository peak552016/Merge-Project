export function merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[] {
    const result: number[] = [];
    
    // collection_1: Max -> Min (Check last)
    let i = collection_1.length - 1; 
    
    // collection_2 and 3: Min -> Max (Check 1st)
    let j = 0;
    let k = 0;

    // Loop until all data has been retrieved.
    while (i >= 0 || j < collection_2.length || k < collection_3.length) {
        
        // If the index is still within the boundary, compare its value. 
        //If it is outside the boundary, set it to infinity (an infinitely large value) to prevent it from being selected.
        const val1 = i >= 0 ? collection_1[i] : Infinity;
        const val2 = j < collection_2.length ? collection_2[j] : Infinity;
        const val3 = k < collection_3.length ? collection_3[k] : Infinity;

        // Compare these three options to find the smallest one, then enter it in the result.
        if (val1 <= val2 && val1 <= val3) {
            result.push(val1);
            i--; // reverse
        } else if (val2 <= val1 && val2 <= val3) {
            result.push(val2);
            j++; // go
        } else {
            result.push(val3);
            k++; // go 
        }
    }

    return result;
}
