import { Piece } from "../pieceClass.js"

export class Pawn extends Piece {
    constructor(team, coordinates, board) {
        super(team, coordinates, board, null, "Pawn", 1, null, null, 'graphics/pieces/testPieceBlue.png')
    }

    possibleMoves() {
        return [this.board.coordinates(this.coordinates.x, this.coordinates.y + 2), this.board.coordinates(this.coordinates.x, this.coordinates.y + 1)]
    }
}