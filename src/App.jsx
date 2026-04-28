import React,{useState} from "react";
import { useSelector,useDispatch } from "react-redux";
import { increment,decrement,changeByAmount } from "./feautures/counterSlice";

// a sample program to understand redux toolkit 
export default function App(){
  const count = useSelector((state) =>state.counter.value)
  const dispatch = useDispatch()

  const [value,setValue] = useState("")
  //console.log(typeof value)
  return (
    <>
      <h2>The count is {count}</h2>
      <button 
      onClick={()=>dispatch(increment())}
      >increase</button>
      <button 
      onClick={()=>dispatch(decrement())}
      >decrease</button>

      <input type="number" onChange={(e)=>setValue(e.target.value)}/>
      
      <button onClick={()=>dispatch(changeByAmount(Number(value)))}>
        Change the value 
      </button>
    </>
  )
}