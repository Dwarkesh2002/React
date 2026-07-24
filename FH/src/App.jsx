import { useState } from "react";

function App(){

const[input,setInput]=useState('')
const[value,setValue]=useState('')

const he=()=>{
  setValue(input)
}

return(
  <>
  <input type="text" onChange={(e)=>setInput(e.target.value)}/>
  <button onClick={he}>Show</button>
  <p>{value}</p>
  </>
)
}
export default App