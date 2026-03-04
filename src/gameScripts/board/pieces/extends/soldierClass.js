import { Piece } from "../pieceClass.js"
import { possibleMovesSpread } from "../pieceMethods.js"

export class Soldier extends Piece {
    constructor(team, coordinates, board) {
        const movement = 2
        const health = 100
        super(team, coordinates, board, null, "Soldier", health, 1, movement)
    }

    possibleMoves() { return possibleMovesSpread(this) }
}