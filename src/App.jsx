import {BrowserRouter, Routes, Route} from "react-router-dom"
import Login from "./Login"
import Profile from "./Profile"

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
            <Route path ="/signup" element={<Signup/>}/>
          </Route>

        </Routes>
      </BrowserRouter>
      
    </>
  )
}

export default App
