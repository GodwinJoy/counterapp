import { configureStore } from "@reduxjs/toolkit";
import counterSlicerReducer from './counterSlice'

const counterStorage = configureStore({
    reducer:{
        // state updating reduccer 
        counterReducer:counterSlicerReducer
    }
})

export default counterStorage