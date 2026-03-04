class PieceType {
    constructor (strongAgainst, weakAgainst, immuneAgainst) {
        (strongAgainst instanceof Array) ? strongAgainst : strongAgainst = []
        (weakAgainst instanceof Array) ? weakAgainst : weakAgainst = []
        (immuneAgainst instanceof Array) ? immuneAgainst : immuneAgainst = []
    }

    damageMultiplier(targetType) {
        let multiplier = 1
        if (this.strongAgainst.includes(targetType)) {multiplier *= (3/2)}
        if (this.weakAgainst.includes(targetType)) {multiplier /= (3/2)}
        if (this.immuneAgainst.includes(targetType)) {multiplier *= 0}

        return multiplier
    }
}

export const neutralType = new PieceType([], [], [])