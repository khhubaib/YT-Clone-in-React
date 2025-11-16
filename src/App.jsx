import Navbar from "./Components/Navbar/Navbar";
import { Routes,Route } from "react-router-dom";
import HomePage from "./Pages/Home/Home";
import VideoPage from "./Pages/Video/Video";
import { useState } from "react";

export default function App(){




  const[sidebar,setSidebar]=useState(true);
  return(<>
  
  
  <Navbar setSidebar={setSidebar}></Navbar>
  <Routes>
    <Route path="/" element={<HomePage sidebar={sidebar}/>}></Route>
    <Route path="/videopage" element={<VideoPage/>}/>
  </Routes>
  
  
  </>);
}