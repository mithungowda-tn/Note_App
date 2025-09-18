import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Notes from "./pages/Notes";
import CreateNote from "./pages/CreateNote";
import About from "./pages/About";
import "./index.css";
import UpdateNote from "./pages/UpdateNote";
import { ToastContainer, toast } from 'react-toastify';
import InfoPage from "./components/InfoPage";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/create" element={<CreateNote />} />
          <Route path="/about" element={<About />} />
          <Route path="/update/:id" element={<UpdateNote />} />
           <Route path="/info/:id" element={<InfoPage />} />
        </Routes>
        <ToastContainer/>
      </div>
    </BrowserRouter>
  );
}
