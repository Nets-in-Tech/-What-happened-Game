import { useEffect, useState } from "react";

words=["apple", "ball", "cat", "dog", "herb"]

function Wellcome(){
  const [page, setpage ]= useState(true);
  const [time, setime]= useState(0);
  
  const handlestart=()=>{
      setpage(!page);
      setime(time+10);
  }
      
  useEffect(()=>{
    if (time>0){
      const timer = setTimeout(() => { 
        setime(time-1); 
      }, 1000);
      return () => clearTimeout(timer);
    }
  },[time])

    return(
     <>
       {page ?
       <div>
       <h1>welcome to the house of words</h1>
       <p>First the rules:</p>
       <ul>
         <li>memorize the words you see</li>
         <li>the house will vanish and come back but now you can't see the words</li>
         <li>you will be asked a where a word was before the darkness</li>
         <li>you remember its place and find it, then u win. if not you fail</li>
       </ul>
       <button onClick={handlestart}>Start game</button>
       </div>
       
        :
        
       <div>
        <p>don't forget to memorize where the words are</p>
        <p>{time}</p>
       </div>
      }
     </>
    );
}
export default Wellcome;