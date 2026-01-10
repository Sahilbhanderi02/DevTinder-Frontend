import {BrowserRouter, Routes, Route} from "react-router-dom"
import Login from "./components/Login"
import Profile from "./components/Profile"
import Body from "./components/Body"

import { Provider } from "react-redux"
import appStore from "./utils/appStore"
import Feed from "./components/Feed"

function App() {

  // daisy UI !!! compatible wiht tailwind , gives you all built int tailwind css components 
  // BAAP CHE 
  // note badhu index.css ma lakho @import tailwind and @plugin daisyui
  
  return (
    <>
    <Provider store={appStore}>    
      {/* this is central store , store can conist of slcies , and there can be different types of slices  */}
      {/*  pachi userSlcie banavo utils ma  */}
      <BrowserRouter basename="/">
        <Routes>
          <Route path="/" element={<Body/>}>
            <Route path="/" element={<Feed/>}/>  
            <Route path ="/login" element={<Login/>}/>
            <Route path ="/profile" element={<Profile/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
      
    </>
  )
}

export default App
