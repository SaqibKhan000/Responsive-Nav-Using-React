import { useState } from "react"
import Nav from "./Components/Nav"
import SideNav from "./Components/SideNav"

const App = () => {

  const [show, setShow] = useState("-100%");

  return (
    <div className="h-screen w-full bg-black/80">
     <Nav setShow={setShow} />    
     <SideNav show={show} setShow={setShow} />  
    </div>
  )
}

export default App
