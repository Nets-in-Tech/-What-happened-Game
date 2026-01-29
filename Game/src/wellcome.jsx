import { useGameStore } from "./store";

function Wellcome(){
const incrementTime = useGameStore((state) => state.incrementTime); 
const togglePage = useGameStore((state) => state.togglePage);

const handleStart = () => { 
  togglePage(); 
  incrementTime(5); 
};

    return(
     <div className="fixed top-0 left-0 right-0 h-full flex flex-col items-center justify-center border">
      
       <h1 className="mb-6">welcome to the house of words</h1>
       <p className="mb-3">First the rules:</p>
       <ul className="mb-6 ml-4">
         <li className="mb-2">memorize the words you see</li>
         <li className="mb-2">the house will vanish and come back but now you can't see the words</li>
         <li className="mb-2">you will be asked a where a word was before the darkness</li>
         <li className="mb-2">you remember its place and find it, then u win. if not you fail</li>
       </ul>
       <button onClick={handleStart} >Start game</button>
       
     </div>
    );
}
export default Wellcome;