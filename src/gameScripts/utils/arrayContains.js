export function arrayContains(array, item) {
    return array.some(arrayItem => arrayItem.x === item.x && arrayItem.y === item.y);
}