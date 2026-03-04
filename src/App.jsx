import 'bootstrap/dist/css/bootstrap.min.css';

import { useState } from 'react'
import { BoardContextProvider } from './gameComponents/gameContextProviders/BoardContextProvider.jsx'
import { BoardSettingsContextProvider } from './gameComponents/gameContextProviders/BoardSettingsContextProvider.jsx'

import { Board } from './gameComponents/Board.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BoardContextProvider>
      <BoardSettingsContextProvider>
        <Board/>
      </BoardSettingsContextProvider>
    </BoardContextProvider>
  )
}

export default App
