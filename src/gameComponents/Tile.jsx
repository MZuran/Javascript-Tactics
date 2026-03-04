import React from 'react'
import { useBoardSettingsContext } from './gameContextProviders/BoardSettingsContextProvider.jsx'
import { useTestBoardContext } from './gameContextProviders/BoardContextProvider.jsx';

import { useEffect, useState } from 'react';

import { boardTileStyle } from './componentsUtils.js';

function Tile({tile}) {
    let {board, updateBoard, updatePing} = useTestBoardContext()
    const settings = useBoardSettingsContext()

    const defaultStyle = boardTileStyle(tile.imagePath, settings)
    const movementStyle = boardTileStyle(tile.selectedImagePath, settings)
    const attackedStyle = boardTileStyle(tile.attackedImagePath, settings)

    const [style, setStyle] = useState(defaultStyle)

    useEffect(() => {
      if (tile.isMarkedForMovement()) {setStyle(movementStyle)}
      if (tile.isMarkedForAttack()) {setStyle(attackedStyle)}
      if (!tile.isMarkedForMovement() && !tile.isMarkedForAttack()) {setStyle(defaultStyle)}

    }, [updatePing])

    const handleClick = () => {
      console.log("Tile", tile.coordinates)
      board.flushMovementTiles()
      updateBoard(board)
    };

  return (
    <div style={style} onClick={handleClick}/>
  )
}

export default Tile
