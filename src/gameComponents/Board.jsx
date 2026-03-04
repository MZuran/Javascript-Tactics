import React from "react";
import { useEffect, useState } from "react";

import { useTestBoardContext } from "./gameContextProviders/BoardContextProvider.jsx";

import Tile from "./Tile.jsx";
import Piece from "./Piece.jsx";

export function Board() {
  const { board, updateBoard } = useTestBoardContext();
  const { x: width, y: height } = board.size;

  let tiles = board.boardArray.map(
    (row, rowIndex) => (
      <div className="d-flex flex-row" key={`${rowIndex}-col`}>
        {row.map(
          (column, colIndex) => { return <Tile tile={column.tile} key={`${rowIndex}-${colIndex}`} />; })
        }
      </div>
    ));

  let pieces = board.piecesList().map((pieceElement, pieceIndex) => {
    return <Piece piece={pieceElement} key={`piece-${pieceIndex}`} />;
  });

  return (
    <>
      {tiles}
      {pieces}
    </>
  );
}
