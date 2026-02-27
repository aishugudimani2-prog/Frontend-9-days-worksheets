import React from 'react'
import { useState } from 'react'
const App = () => {
  const[count,Setcount]=
  useState(0)
    return (
    <div>
    <h1>{count}</h1>
    <button onClick={()=>{
      Setcount(count+1)
    }} >increment</button>

     <button onClick={()=>{
      Setcount(count-1)
    }} >decrement</button>
    
    <button onClick={()=>{
      Setcount(0)
    }} >reset</button>
    </div>
  )
}

export default App