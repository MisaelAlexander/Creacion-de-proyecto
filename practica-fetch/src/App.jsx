import { BrowserRouter as Router, Routes, Route  } from "react-router"
import Home from "../src/pages/Home";
import DraGon from "../src/pages/DragonBall";
import Rick from "../src/pages/RickAndMorty.jsx";
import Nav from "./components/Nava.jsx";
function App() {
  return (
    <>
      <Router>
        <Nav/>
          <Routes>
            <Route path ="/" element={<Home/>}/>
            <Route path="/dragon" element={<DraGon/>}/>
            <Route path="/rick" element={<Rick/>}/>
          </Routes>
      </Router>
    </>
  )
}

export default App
