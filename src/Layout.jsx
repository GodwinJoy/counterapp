import React, { useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increment,reset,decrement, incrementByAmount } from './redux/counterSlice'

function Layout() {

  // to select state from redux storage
  const {count}=useSelector(state=>state.counterReducer)
  // using usedispatch hook to execute action
  const dispatch=useDispatch()
  const inputRef=useRef()

  const handleAmount=()=>{
    if(inputRef.current.value){
      dispatch(incrementByAmount(+inputRef.current.value))
    }else{
      alert("Input valid amount")
    }
  }

  return (
    <div className="d-flex justify-content-center align-items-center vh-100  ">
    <div>
      <h1 className='text-center p-3'>Counter App</h1>
      <div className='border shadow-lg rounded'>
        <h1 className='text-center p-3' style={{fontSize:'150px'}}>{count}</h1>
        <div className='d-flex justify-content-between align-items-center p-3'>
          <button className='btn btn-warning text-light' onClick={()=>dispatch(increment())}>INCREMENT</button>
          <button className='btn btn-danger' onClick={()=>dispatch(reset())}>RESET</button>
          <button className='btn btn-success' onClick={()=>dispatch(decrement())}>DECREMENT</button>
        </div>
        <div className='d-flex justify-content-center align-items-center p-3'>
          <input ref={inputRef} className='form-control me-2' type="text" placeholder='Increment counter amount'/>
          <button onClick={handleAmount} className='btn btn-primary'>Increment by amount</button>
        </div>
      </div>
    </div>
    
    


    
    </div>
  )
}

export default Layout