import { configureStore } from "@reduxjs/toolkit";  
import weatherapi from "./wethreApiSlice"; 

export const store = configureStore({
    reducer: {
        weth : weatherapi , 
    } , 
})