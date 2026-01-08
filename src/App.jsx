import {BrowserRouter, Routes, Route} from "react-router-dom"
import Login from "./Login"
import Profile from "./Profile"
import Body from "./Body"

function App() {

  // daisy UI !!! compatible wiht tailwind , gives you all built int tailwind css components 
  // BAAP CHE 
  // note badhu index.css ma lakho @import tailwind and @plugin daisyui
  
  return (
    <>
      <BrowserRouter basename="/">
        <Routes>
          <Route path="/" element={<Body/>}>
            <Route path ="/login" element={<Login/>}/>
            <Route path ="/profile" element={<Profile/>}/>
          </Route>

        </Routes>
      </BrowserRouter>
      
    </>
  )
}

export default App
