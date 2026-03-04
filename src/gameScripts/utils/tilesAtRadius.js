export function getTilesAtRadius(radius) {
    const tiles = [];

    for (let dx = -radius; dx <= radius; dx++) {
        for (let dy = -radius; dy <= radius; dy++) {
            const distance = Math.abs(dx) + Math.abs(dy);
            if (distance == radius) {
                tiles.push({x: dx, y: dy})
            }
        }
    }

    return tiles;
}