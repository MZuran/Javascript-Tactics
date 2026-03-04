import React from 'react'
import { useContext } from 'react'
import { testBoard } from '../../gameScripts/board/boardManager.js'
import { useState } from 'react'
const TestBoardContext = React.createContext()

export function BoardContextProvider({ children }) {
  const [board, setBoard] = useState(testBoard);
  const [updatePing, setUpdatePing] = useState(0); // Initial value doesn't matter

  const updateBoard = (newBoard) => {
    setBoard(newBoard);
    setUpdatePing(prevPing => prevPing + 1); // Increment ping on board update
  };

  const contextValue = {
    board,
    updateBoard,
    updatePing // Pass updatePing to children
  };

  return (
    <TestBoardContext.Provider value={contextValue}>
      {children}
    </TestBoardContext.Provider>
  );
}

export function useTestBoardContext() {
  return useContext(TestBoardContext)
}
