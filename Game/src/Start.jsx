import { useEffect, useState } from "react";


function Start({time, updateTime}){
  const words=["apple", "ball", "cat", "dog", "herb"]
  const [page, setpage]=useState(false)
  const [rule, setrule]=useState("")
  const [color, setcolor]= useState("black")
  const [score, setscore]=useState(0)
  const [result, setresult]=useState("")
  const [play, setplay]=useState(false)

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
     setcolor("black")
     setpage(false);
     setscore(0);
     setrule("");
     updateTime(5);
     setplay(false);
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
             setplay(true)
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
          <p> memorize the words u see, ater the timer ends find the asked word</p>
         <p>{play && "Find the Word: "}<b>{rule}</b></p>
        <p>{!play && time}</p>
        <div className="words bg-[url('../public/img1.jpg')] bg-cover bg-center">
        {words.map( (word, index)=>(
          <div onClick={() => handlescore(word)} className="word" style={{...positions[index], backgroundColor:color}} key={index}>{word}</div>
        ))
        }
        </div>
        </div>
        }

        {result &&
          <div className="fill">
          <p>{result}</p>
          <p>score: {score}</p>
          <button onClick={restart}>restart</button>
          </div>
        }
     </>
    );
}
export default Start;