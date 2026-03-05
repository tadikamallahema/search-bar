import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  
  const [input,setInput]=useState("");
  const [recipe,setRecipe]=useState([]);
  const [showresults,setShowresults]=useState(false);
  const [index,setIndex]=useState(-1)
  const[cache,setCache]=useState({});//--> gives O(1) complexity

  const fetchData=async()=>{
    if(cache[input]){
      console.log("Cache return "+input);
    setRecipe(cache[input]);
    return ;
  }

    console.log("api call"+input)// now this works only when we stop typing/slow down
    const data =await fetch("https://dummyjson.com/recipes/search?q="+input);
    const json=await data.json();
    setRecipe(json?.recipes);
    setCache(prev=>({
      ...prev, [input]:json?.recipes})) //[input] is key so we need to use array
  }

    const handleKey=()=>{
    if(e.key==='ArrowDown'){
      setIndex(prev=>
        prev<recipe.length-1?prev+1:prev
      );
    }
    if(e.key==='ArrowUp'){
      setIndex(prev=>
        prev>0?prev-1:prev
      )
    }
    if(e.key==='Enter' && index>=0){
      setInput(recipe[index].name);
      setShowresults(false);
    }
  };
  useEffect(()=>{
    const timer=setTimeout(()=>{
      fetchData();
    },300);
    return()=>{
      clearTimeout(timer);
    } 
/*     fetchData()*/
  },[input]);

  {/*If we dont use debounce for hema , 4 api request will be sent(api call for each character ) , so we use debounce to overcome that 
    in case of debounce , here we can add delay , after dealy only api request will work */}
  return (
    <div className='app'>
      <h1> Auto Complete Search Bar</h1>
      <div>
        <input type='text' className='search-input' 
        value={input} 
        onChange={(e)=>setInput(e.target.value)}
         placeholder='Search bar'
         onKeyDown={handleKey}
         onFocus={()=>setShowresults(true)}
         />
         {showresults && (<div className='res-con'>
          {recipe.map((r)=> 
          <span className='result' key={r.id}>{r.name}</span>)}
         </div>)}
      </div>
    </div>
  )
}

export default App;
