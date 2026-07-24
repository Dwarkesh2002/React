import { useState } from "react";

function App(){

  const[count,setCount]=useState(0)

  return(
    <>
    <button onClick={(e)=>setCount(count+1)} >buttou{count}</button>
    </>
  )
}
export default App