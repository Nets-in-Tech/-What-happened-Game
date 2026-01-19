
function Wellcome({onstart}){


    return(
     <>
       <h1>welcome to the house of words</h1>
       <p>First the rules:</p>
       <ul>
         <li>memorize the words you see</li>
         <li>the house will vanish and come back but now you can't see the words</li>
         <li>you will be asked a where a word was before the darkness</li>
         <li>you remember its place and find it, then u win. if not you fail</li>
       </ul>
       <button onClick={onstart}>Start game</button>
     </>
    );
}
export default Wellcome;