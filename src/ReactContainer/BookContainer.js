
import {Increment_Action,Decrement_Action,Reset_Action} from "./BookAction"
import { useDispatch } from "react-redux"
import { useSelector } from "react-redux"
const BookContainer=()=>{
    const noOfBooks=useSelector(state=>state.value)
    const dispatch=useDispatch()
    return(
        <>
        <h1>Book Shop</h1>
        <h2>No of Books={noOfBooks}</h2>
        <button onClick={()=>dispatch(Increment_Action())}>Increment</button>
        <button onClick={()=>dispatch(Decrement_Action())}>Decrement</button>
        <button onClick={()=>dispatch(Reset_Action())}>Reset</button>
        </>
    )

}
export default BookContainer