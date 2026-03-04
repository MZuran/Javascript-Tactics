export function create2DArray(rows, cols) {
    // Initialize an empty array to hold the 2D array
    let array2D = [];

    // Iterate over the rows
    for (let i = 0; i < rows; i++) {
        // Initialize an empty array for each row
        let row = [];

        // Iterate over the columns
        for (let j = 0; j < cols; j++) {
            // Fill each cell with null
            row.push(null);
        }

        // Push the row into the 2D array
        array2D.push(row);
    }

    return array2D;
}