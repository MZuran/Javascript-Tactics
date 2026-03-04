import { directions } from "./directions.js"

export function moveCoordinates(coordinates, direction, directionMultiplier) {
    directionMultiplier ? directionMultiplier : directionMultiplier = 1
    if (directions.includes(direction)) {
        return {
            x: coordinates.x + direction.x * directionMultiplier,
            y: coordinates.y + direction.y * directionMultiplier
        };
    } else {
        // Handle invalid direction
        return coordinates;
    }
}

export function addCoordinates(coordinatesA, coordinatesB) {
    return {x: coordinatesA.x + coordinatesB.x, y: coordinatesA.y + coordinatesB.y}
}