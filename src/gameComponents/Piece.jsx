import React from 'react'
import { useBoardSettingsContext } from './gameContextProviders/BoardSettingsContextProvider.jsx'
import { useTestBoardContext } from './gameContextProviders/BoardContextProvider.jsx';

import { boardPieceStyle } from './componentsUtils.js';

function Piece({piece}) {
    const {board, updateBoard} = useTestBoardContext()
    const settings = useBoardSettingsContext()

    const style = boardPieceStyle(piece, settings)

    const handleClick = () => {
      console.log("Piece", piece.coordinates);
      board.markMovementTiles(piece.coordinates)
      console.log(board.markedMovementTiles)
      updateBoard(board)
    };

  return (
    <div style={style} onClick={handleClick}/>
  )
}

export default Piece
