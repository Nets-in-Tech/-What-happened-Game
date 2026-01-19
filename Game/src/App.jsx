import { useState } from "react";
import Wellcome from "./wellcome"
import Start from "./Start"

import './App.css'

function App() {
  const [page, setpage ]= useState(true);
  const [time, setime]= useState(0);

  const handlestart=()=>{
        setpage(!page);
        setime(time+5);
    }
    

  return ( 
  <>
  {page ?
  <Wellcome time={time} updateTime={setime} onstart={handlestart}/> 
  :
  <Start time={time} updateTime={setime}/>
  }
  </>
  )
}

export default App
