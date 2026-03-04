import { create2DArray } from "../utils/createArray.js"
import { displayBoardInConsole, displayCoordinatesInConsole } from "../utils/boardParsing.js"
import { playerOne, playerTwo } from "./teamManager.js"
import { Pawn } from "./pieces/extends/pawnClass.js"
import { Soldier } from "./pieces/extends/soldierClass.js"

import { DefaultTile } from "./tiles/tileClass.js"

export class Board {
    constructor(size) {
        if (!size) { size = {x: 5, y: 5} }
        this.boardArray = create2DArray(size.x, size.y)
        this.size = size

        this.markedMovementTiles = []
        this.markedAttackTiles = []

        for (let i = 0; i < size.x; i++) {
            for (let j = 0; j < size.y; j++) {
                this.boardArray[i][j] = { piece: null, tile: new DefaultTile(this, {x: i, y: j}), item: null, effect: null };
            }
        }
    }

    //Game Functions
    movePiece(origin, destination) {
        if (this.selectPiece(origin)) {
            this.selectPiece(origin).move(destination)
            console.log("Tried to move")
        }
    }

    spawnPiece(destination, spawnedPiece) {
        if (this.emptySpace(destination)) {
            spawnedPiece.coordinates = destination
            this.boardArray[destination.x][destination.y].piece = spawnedPiece
            return true
        } else {
            return false
        }
    }

    deletePiece(destination) {
        delete this.boardArray[destination.x][destination.y].piece
        this.boardArray[destination.x][destination.y].piece = null
        //console.log("Deleted a piece")
    }

    markMovementTiles(pieceCoordinates) {
        const piece = this.selectPiece(pieceCoordinates)
        if (piece) {
            this.markedMovementTiles = piece.possibleMoves()
        } else {
            this.flushMovementTiles()
        }
    }

    flushMovementTiles() {
        this.markedMovementTiles = []
    }

    //Helper Functions
    coordinates(xCoordinate,yCoordinate) { return {x: xCoordinate, y: yCoordinate} }
    selectPiece(coordinates) {return this.boardArray[coordinates.x][coordinates.y].piece}
    selectTile(coordinates) {return this.boardArray[coordinates.x][coordinates.y].tile}
    outOfBounds(coordinates) {
        return (
            coordinates.x < 0 || coordinates.y < 0 ||
            coordinates.x >= this.size.x || coordinates.y >= this.size.y
        );
    }
    display() {displayBoardInConsole(this.boardArray)}
    
    emptySpace(destination) {
        return (!this.outOfBounds(destination) && 
        !this.selectPiece(destination) &&
        (!this.selectTile(destination) || this.selectTile(destination).isValidMovementTarget == true))
    }
    piecesList(teamPiece) {
        let piecesList = []
        for (let row = 0; row < this.boardArray.length; row++) {
            for (let column = 0; column < this.boardArray[row].length; column++) {
                if (this.selectPiece({x: row, y:column})) {
                    let piece = this.selectPiece({x: row, y:column})
                    if (piece) {piecesList.push(piece)}
                }
            }
        }
        if (teamPiece) {piecesList = piecesList.filter(piece => piece.team == teamPiece)}
        return piecesList
    }
    pieceCount() {
        return this.piecesList().length
    }

    //Piece Functions
    possiblePieceMovements(coordinates) {
        this.markedMovementTiles = []
        if (this.selectPiece(coordinates)) {
            this.markedMovementTiles = this.selectPiece(coordinates).possibleMoves()
        }
    }
}

export const testBoard = new Board()
new Soldier(playerOne, {x: 2, y: 2}, testBoard)
new Pawn (playerOne, {x: 2, y: 1}, testBoard)
new Pawn (playerOne, {x: 2, y: 3}, testBoard)
new Pawn (playerOne, {x: 1, y: 2}, testBoard)
//testBoard.display()
//console.log(testBoard.selectPiece({x: 2, y: 2}).possibleAttacks())
//displayCoordinatesInConsole(testBoard, testBoard.selectPiece({x: 2, y: 2}).possibleAttacks())
//testBoard.display()
