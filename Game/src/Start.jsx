import { useEffect, useState } from "react";

function Start({time, updateTime}){
  const words=["apple", "ball", "cat", "dog"]
  const [page, setpage]=useState(false)
  const [rule, setrule]=useState("")
  const [color, setcolor]= useState("black")
  const [score, setscore]=useState(0)
  const [result, setresult]=useState("")
  const [play, setplay]=useState(false)

  // Define slots: each slot is a safe zone rectangle
const slots = [
  { top: 50, left: 50, width: 100, height: 100 },
  { top: 200, left: 150, width: 100, height: 100 },
  { top: 350, left: 250, width: 100, height: 100 },
  { top: 500, left: 100, width: 100, height: 100 },
];

// Track used slots
function getRandomSlot(slots, used) { 
  if (used.size >= slots.length) 
    return { top: 0, left: 0 }; 
  let slot; 
  do { 
    slot = slots[Math.floor(Math.random() * slots.length)]; 
  } while (used.has(slot)); 
  used.add(slot); 
  return { 
    top: slot.top + Math.random() * slot.height, 
    left: slot.left + Math.random() * slot.width, 
  }; 
}

const [positions, setPositions] = useState(() => { 
  const used = new Set(); 
  return words.map(() => getRandomSlot(slots, used)); });

function resetPositions() { 
  const used = new Set(); 
  const newPositions = words.map(() => getRandomSlot(slots, used)); setPositions(newPositions); }

  const restart=()=>{
     setresult("");
     setcolor("black")
     setpage(false);
     setscore(0);
     setrule("");
     updateTime(5);
     setplay(false);
     resetPositions();
  }


  const handlefill=()=>{
        setpage(true); 

        setTimeout(() => { 
            setpage(false); 
            const rule = ()=>{
               const index= Math.floor(Math.random() * 4);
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
         {words.map((word, i) => (
          <p key={word} onClick={()=>{handlescore(word)}} className="word" style={{ top: positions[i].top, left: positions[i].left, backgroundColor:color }} >
            {word}
          </p>
        )
      )}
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