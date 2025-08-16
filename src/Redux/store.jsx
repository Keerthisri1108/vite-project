import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";


const store=configureStore({
    reducer:{
        // counter:counterSlice,
        
        counter:counterReducer
    }
})

export default store;