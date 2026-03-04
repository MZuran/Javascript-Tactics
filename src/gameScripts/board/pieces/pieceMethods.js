import { directions } from "../../utils/directions.js";
import { getTilesAtRadius } from "../../utils/tilesAtRadius.js";
import { addCoordinates } from "../../utils/moveCoordinates.js";

export function possibleMovesSpread(piece, teamBlacklist) {
    if (!teamBlacklist) {teamBlacklist = []}
    let visited = new Set();
    let queue = [{ position: piece.coordinates, remainingRange: piece.movementModifier }];

    while (queue.length > 0) {
        let { position, remainingRange } = queue.shift();
        visited.add(JSON.stringify(position));

        for (let direction of directions) {
            let newPosition = { x: position.x + direction.x, y: position.y + direction.y };

            if (!piece.board.outOfBounds(newPosition) && !visited.has(JSON.stringify(newPosition))) {

                // piece.board.emptySpace checks for walls
                // if you blacklist a team you should be able to walk through it
                if (piece.board.emptySpace(newPosition) || teamBlacklist.includes(piece.board.selectPiece(newPosition).team)) {
                    if (remainingRange > 0) {

                        // could implement movement penalties here
                        queue.push({ position: newPosition, remainingRange: remainingRange - 1 });

                    }
                }
            }
        }
    }

    // Convert visited positions to valid move coordinates
    let validMoves = [];
    for (let positionString of visited) {
        let position = JSON.parse(positionString);
        if (piece.board.emptySpace(position)) {
            validMoves.push(piece.board.coordinates(position.x, position.y));
        }
    }

    return validMoves;
}

export function possibleAttacksRadius(piece, radius, teamBlacklist) {
    radius ? radius : radius = 1
    teamBlacklist ? teamBlacklist : teamBlacklist = [piece.team]

    let possibleSpots = getTilesAtRadius(radius)
    possibleSpots = possibleSpots.map((radiusSpot) => addCoordinates(radiusSpot, piece.coordinates))
    
    possibleSpots = possibleSpots.filter(spot => !piece.board.outOfBounds(spot))
    possibleSpots = possibleSpots.filter(spot => piece.board.selectPiece(spot) != null)
    possibleSpots = possibleSpots.filter(spot => !teamBlacklist.includes(piece.board.selectPiece(spot).team))

    return possibleSpots
}