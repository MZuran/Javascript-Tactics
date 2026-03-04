import { arrayContains } from "../../utils/arrayContains.js";
import { playerOne, playerTwo } from "../teamManager.js";
import { possibleAttacksRadius } from "./pieceMethods.js";
import { possibleMovesSpread } from "./pieceMethods.js";
import { neutralType } from "./pieceTypes.js";

export class Piece {
    constructor(team, coordinates, board, type, displayName, health, attackPoints, movementModifier, imagePath) {
        //Declaration
        this.team = team !== undefined ? team : playerOne;
        this.type = type !== undefined ? type : neutralType;
        this.displayName = displayName !== undefined ? displayName : "piece";
        this.health = health !== undefined ? health : 100;
        this.attackPoints = attackPoints !== undefined ? attackPoints : 0;
        this.movementModifier = movementModifier !== undefined ? movementModifier : 0;
        this.board = board !== undefined ? board : null; 
        this.imagePath = imagePath !== undefined ? imagePath : 'graphics/pieces/testPieceRed.png'; 

        this.maxHealth = health

        const hasSpawned = board.spawnPiece(coordinates, this)
        this.coordinates = hasSpawned ? coordinates : null;
        if (!hasSpawned) {
            console.log(this, "Failed to spawn")
            delete this
        }

        //Piece Variables
        this.component = "piece"
        this.isPiece = true
        this.isValidAttackTarget = true
        //this.isValidMovementTarget = false //Two pieces can never coexist in the same spot
        this.hasMoved = false
    }

    move(destination) {
        if (arrayContains(this.possibleMoves(), destination)) {
            this.board.deletePiece({x: this.coordinates.x, y: this.coordinates.y})
            this.board.spawnPiece(destination, this)
            this.coordinates = destination
            if (!this.hasMoved) {this.hasMoved = true}
        }
    }

    possibleMoves() { return possibleMovesSpread(this) }

    possibleAttacks() {
        return possibleAttacksRadius(this, 1)
    }

    die() { this.board.deletePiece(this.coordinates) }

    takeDamage(amount) {
        amount = Math.round(amount); // Convert amount to the closest integer
        amount = (amount >= 1) ? amount : 1; // Ensure amount is at least 1
        this.health -= amount;
        if (this.health <= 0) { this.die(); }
    }

    healDamage(amount) {
        amount = Math.round(amount); // Convert amount to the closest integer
        amount = (amount >= 1) ? amount : 1; // Ensure amount is at least 1
        this.health += amount;
        if (this.health > this.maxHealth) { this.health = this.maxHealth }
    }

    attack(target) {
        if (possibleAttacksRadius().includes(target)) {
            const targetPiece = this.board.selectPiece(target)
            const typeMultiplier = this.type.damageMultiplier(target.type)
            targetPiece.takeDamage(this.attackPoints * typeMultiplier)
        }
    }


}