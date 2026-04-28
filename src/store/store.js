
import { configureStore } from "@reduxjs/toolkit";
import counterReducer from '../feautures/counterSlice.js'

export const store = configureStore({
    reducer:{
        counter:counterReducer
    }
})

