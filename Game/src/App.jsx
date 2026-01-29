import Wellcome from "./wellcome"
import Start from "./Start"
import { useGameStore } from "./store";

import './App.css'

function App() {
  const page = useGameStore((state) => state.page);

  return ( 
  <> {page ? <Wellcome /> : <Start />} </>
  )
}

export default App
