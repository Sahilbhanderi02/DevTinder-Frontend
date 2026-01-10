import {configureStore }from "@reduxjs/toolkit"
import userReducer from "./userSlice";
const appStore = configureStore({
reducer:{
    user : userReducer,
},
})
// provide this store to the application , so app can use it , go to root and wrap it in provider 
export default appStore;