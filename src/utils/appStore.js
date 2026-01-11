import {configureStore }from "@reduxjs/toolkit"
import userReducer from "./userSlice";
import feedReducer from "./feedSlice";
import connectionReducer from "./connectionSlice"// added
const appStore = configureStore({
reducer:{
    user : userReducer,
    feed : feedReducer,
    connections : connectionReducer,// added 
},
})
// provide this store to the application , so app can use it , go to root and wrap it in provider 
export default appStore;