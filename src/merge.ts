export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[],
): number[] {
  const result: number[] = [];
  let i = 0; // collection_1: read front to back
  let j = 0; // collection_2: read front to back
  let k = collection_3.length - 1; // collection_3: read back to front

  const total = collection_1.length + collection_2.length + collection_3.length;

  while (result.length < total) {
    // A used-up array counts as Infinity, so it is never picked
    const a = i < collection_1.length ? collection_1[i]! : Infinity;
    const b = j < collection_2.length ? collection_2[j]! : Infinity;
    const c = k >= 0 ? collection_3[k]! : Infinity;

    if (a <= b && a <= c) {
      result.push(a);
      i++;
    } else if (b <= c) {
      result.push(b);
      j++;
    } else {
      result.push(c);
      k--;
    }
  }

  return result;
}
