import { useEffect, useState } from "react";


function Start({time, updateTime}){
  const words=["apple", "ball", "cat", "dog", "herb"]
  const [page, setpage]=useState(false)
  const [rule, setrule]=useState("don't forget to memorize where the words are")
  const [color, setcolor]= useState("")
  const [score, setscore]=useState(0)
  const [result, setresult]=useState("")

  const generatePositions = (words) => { 
    const getRandomPosition = () => { 
      const top = Math.floor(Math.random() * 80); 
      const left = Math.floor(Math.random() * 80); 
      return { top: `${top}%`, left: `${left}%` }; 
    }; 
    return words.map(() => getRandomPosition()); 
  }; 
  
  const [positions, setPositions] = useState(() => generatePositions(words));

  const restart=()=>{
     setresult("");
     setcolor("")
     setpage(false);
     setscore(0);
     setrule("don't forget to memorize where the words are");
     updateTime(5);
     setPositions(generatePositions(words));
  }
  const handlefill=()=>{
        setpage(true); 

        setTimeout(() => { 
            setpage(false); 
            const rule = ()=>{
               const index= Math.floor(Math.random() * 5);
               setrule(words[index]);
             }
             rule();
             setcolor("white")
        }, 2000); 
    };
  const handlescore=(clickedValue)=>{
    if (clickedValue===rule){
        setscore(score+1)
        setresult("correct");
    }
    else{
      setresult("wrong")
    }
  }
  useEffect(()=>{
    if (time>0){
      const timer = setTimeout(() => { 
        updateTime(time-1); 
      }, 1000);
      if (time===1){
        handlefill();
    }
      return () => clearTimeout(timer);
    }
  },[time])

    return(
     <> 
        {page ?
        <div className="fill">
          
        </div>
        :
        <div>
          <p>rule : memorize the words u see, ater the timer ends find the asked word</p>
         <p>{rule}</p>
        <p>{time}</p>
        <div className="Words">
        {words.map( (word, index)=>(
          <div onClick={() => handlescore(word)} className="word" style={{...positions[index], backgroundColor:color}} key={index}>{word}</div>
        ))
        }
        </div>
        <p>{score}</p>
        </div>
        }

        {result &&
          <div className="fill">
          <p>{result}</p>
          <button onClick={restart}>restart</button>
          </div>
          }
     </>
    );
}
export default Start;