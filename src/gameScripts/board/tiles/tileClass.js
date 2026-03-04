class Tile {
    constructor(damageMultiplier = 1, isValidMovementTarget = true, board, coordinates,
        imagePath = 'graphics/tiles/testTile.png',
        selectedImagePath = 'graphics/tiles/testTileSelected.png',
        attackedImagePath = 'graphics/tiles/testTileAttack.png') {

        this.coordinates = coordinates
        this.board = board
        this.imagePath = imagePath;
        this.selectedImagePath = selectedImagePath;
        this.attackedImagePath = attackedImagePath;
        this.damageMultiplier = damageMultiplier;
        this.isValidMovementTarget = isValidMovementTarget

    }

    isMarkedForMovement() {
        return this.board.markedMovementTiles.map(tile => JSON.stringify(tile)).includes(JSON.stringify(this.coordinates));
    }
    
    isMarkedForAttack() {
        return this.board.markedAttackTiles.map(tile => JSON.stringify(tile)).includes(JSON.stringify(this.coordinates));
    }
}

export class DefaultTile extends Tile {
    constructor(board, coordinates) {
        super(undefined, undefined, board, coordinates, undefined, undefined, undefined)
    }
}