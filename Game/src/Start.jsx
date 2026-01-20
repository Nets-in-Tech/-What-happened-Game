import { useEffect, useMemo, useState } from "react";


function Start({time, updateTime}){
  const words=["apple", "ball", "cat", "dog", "herb"]
  const [page, setpage]=useState(false)
  const [rule, setrule]=useState("don't forget to memorize where the words are")
  const [color, setcolor]= useState("")
  const [score, setscore]=useState(0)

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

const positions = useMemo(() => { 
    const getRandomPosition = () => { 
        const top = Math.floor(Math.random() * 80); 
        const left = Math.floor(Math.random() * 80); 
        return { top: `${top}%`, left: `${left}%` };
    }; 
    return words.map(() => getRandomPosition()); 
}, []);

    return(
     <> 
        {page ?
        <div className="fill"></div>
        :
        <div>
          <p>rule : memorize the words u see, ater the timer ends find the asked word</p>
         <p>{rule}</p>
        <p>{time}</p>
        <div>
        {words.map( (word, index)=>(
          <div className="word" style={{...positions[index], backgroundColor:color}} key={index} onClick={handlescore}>{word}</div>
        ))
        }
        </div>
        </div>
        }
     </>
    );
}
export default Start;