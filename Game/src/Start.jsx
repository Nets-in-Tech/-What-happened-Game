import { useEffect, useMemo, useState } from "react";


function Start({time, updateTime}){
  const words=["apple", "ball", "cat", "dog", "herb"]
  const [page, setpage]=useState(false)

  const handlefill=()=>{
        setpage(true); 

        setTimeout(() => { 
            setpage(false); 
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
         <p>don't forget to memorize where the words are</p>
        <p>{time}</p>
        {words.map( (word, index)=>(
          <div className="word" style={positions[index]} key={index}>{word}</div>
        ))
        }
        </div>
        }
     </>
    );
}
export default Start;