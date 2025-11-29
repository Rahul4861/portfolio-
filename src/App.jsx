import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import './App.css';
import Navbar from "./Navbar";
import Home from "./Home";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects"
import Contact from "./Contact";

function App() {
  return (
    <div className="App">
 <Router>
<Navbar/>
  <Routes>
    <Route path="/Home" element={<Home/>}/>
     <Route path="/About" element={<About/>}/>
     <Route path="/Skills" element={<Skills/>}/>
     <Route path="/Projects" element={<Projects/>}/>
     <Route path="/Contact" element={<Contact/>}/>
  </Routes>
 </Router>
    </div>
  );
}

export default App;
