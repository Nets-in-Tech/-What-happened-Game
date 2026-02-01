import React from "react";
import Wellcome from "./Wellcome"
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
