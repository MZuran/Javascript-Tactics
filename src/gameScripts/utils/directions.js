export const directions = [
    { x: 0, y: 1 },   // Right
    { x: 0, y: -1 },  // Left
    { x: 1, y: 0 },   // Down
    { x: -1, y: 0 }   // Up
];

export const dir = {
    up: directions[3],
    down: directions[2],
    left: directions[1],
    right: directions[0]
}