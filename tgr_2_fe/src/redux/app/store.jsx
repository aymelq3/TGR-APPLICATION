import { configureStore } from "@reduxjs/toolkit";
import pertReducer from "../features/PretSlice"


export const store=configureStore({
    reducer:{
        pert:pertReducer
    }
})