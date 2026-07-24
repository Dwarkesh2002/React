function  App(){
  const li=['a','b','c']
   return(
    <>
    <ul>
      {li.map((li,index)=>(
        <li key={index}>{li}</li>
      ))}
    </ul>
    </>
   )
}
export default App