import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Header from "./component/share/Header.jsx";
import Footer from "./component/share/Footer.jsx";
import Home from "./assets/Pages/Home.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      
      <Header />
      
      <Routes>
        <Route path="/" element={<Home />} />
        
      
      </Routes>
     

      <Footer />
      
    </BrowserRouter>
    
  </StrictMode>,
);