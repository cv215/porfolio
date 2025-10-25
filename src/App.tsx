import { Route, Routes } from "react-router";
import About from "./components/About";
import Experiences from "./components/Experiences";
import Footer from "./components/Footer";
import Home  from "./components/Home";
import Navbar from "./components/Navbar";
import Project from "./components/Project";


export default function App() {
  return (
    <div>
      <div className="p-5 md:px-[15%]">
        <Navbar/>
        <Routes>
          <Route path="/" element={ <Home/>}/>
          <Route path="/about" element={ <About/>}/>
          <Route path="/experiences" element={ <Experiences/>}/>
          <Route path="/project" element={  <Project/>}/>
        </Routes>
      </div>
      <Footer/>
    </div>
  )
}