class Team {
    constructor(teamNumber, xMultiplier, yMultiplier) {
        this.teamNumber = teamNumber
        this.xMultiplier = xMultiplier
        this.yMultiplier = yMultiplier
    }

    ownedPieces(board) {
        return board.piecesList(this.teamNumber)
    }

    directionMultiplier(coordinates) {
        return {x: coordinates.x * this.xMultiplier, y: coordinates.y * this.yMultiplier}
    }
}

export const playerOne = new Team(1, 1, 1);
export const playerTwo = new Team(2, 1, -1)