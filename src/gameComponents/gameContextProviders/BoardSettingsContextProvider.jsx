import React, { useContext } from 'react';

const BoardSettingsContext = React.createContext();

export function BoardSettingsContextProvider({ children }) {

  const settings = {
    size: 80
  };
  
  return (
    <BoardSettingsContext.Provider value={settings}>
      {children}
    </BoardSettingsContext.Provider>
  );
}

export function useBoardSettingsContext() {
  return useContext(BoardSettingsContext);
}
