export function merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[] {
    const result: number[] = [];
    
    // collection_1: มาก -> น้อย (เริ่มเช็คจากตัวท้ายสุด)
    let i = collection_1.length - 1; 
    
    // collection_2 และ 3: น้อย -> มาก (เริ่มเช็คจากตัวแรก)
    let j = 0;
    let k = 0;

    // วนลูปจนกว่าจะดึงข้อมูลมาครบทุกตัว
    while (i >= 0 || j < collection_2.length || k < collection_3.length) {
        
        // ถ้า index ยังไม่หลุดขอบ ให้เอาค่ามาเทียบ ถ้าหลุดแล้วให้เป็น Infinity (ค่ามหาศาล) เพื่อไม่ให้ถูกเลือก
        const val1 = i >= 0 ? collection_1[i] : Infinity;
        const val2 = j < collection_2.length ? collection_2[j] : Infinity;
        const val3 = k < collection_3.length ? collection_3[k] : Infinity;

        // เปรียบเทียบหาตัวที่น้อยที่สุดใน 3 ตัวนี้ แล้วใส่ใน result
        if (val1 <= val2 && val1 <= val3) {
            result.push(val1);
            i--; // ถอยหลัง
        } else if (val2 <= val1 && val2 <= val3) {
            result.push(val2);
            j++; // เดินหน้า
        } else {
            result.push(val3);
            k++; // เดินหน้า
        }
    }

    return result;
}