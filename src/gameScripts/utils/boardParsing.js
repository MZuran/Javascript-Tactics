export function displayBoardInConsole(board) {
    console.log(" ");
    for (let row = 0; row < board.length; row++) {
        console.log(board[row].map(space => {
            if (!space.piece) return " ";
            else return space.piece.displayName.charAt(0); // Display only the first letter
        }));
    }
    console.log(" ");
}

export function displayCoordinatesInConsole(board, coordinates) {
    console.log(" ");
    for (let row = 0; row < board.size.x; row++) {
        let rowString = "";
        for (let column = 0; column < board.size.y; column++) {
            const currentCoordinates = { x: row, y: column };
            if (coordinates.some(coord => coord.x === currentCoordinates.x && coord.y === currentCoordinates.y)) {
                // If the current coordinates are in the provided list
                if (board.boardArray[row][column].piece) {
                    rowString += board.boardArray[row][column].piece.displayName.charAt(0).toUpperCase() + " ";
                } else {
                    rowString += "X "; // Or you can display any other indicator
                }
            } else {
                // If the current coordinates are not in the list, display an empty space
                rowString += "0 ";
            }
        }
        console.log(rowString);
    }
    console.log(" ");
}