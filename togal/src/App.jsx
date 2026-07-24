import { useState } from "react";
function App(){

  const [state,setState]=useState(false)

  return(
    <>
    <button onClick={()=>setState(!state)}>Show</button>
    {state && <h1>Dwarkesh</h1>}
    </>
  )
}
export default App