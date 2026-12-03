import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './pages/Home';
import Blogs from "./pages/Blogs";
import Contact from "./pages/Contact";
import About from "./pages/AboutUs";
import Services from "./pages/Services";
import Team from "./pages/Team";
import FloatingContactButtons from "./components/FloatingContactButtons";
function App() {

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/team" element={<Team />} />

      </Routes>

      <FloatingContactButtons
        phoneNumber="+919876543210"
        whatsappNumber="919876543210"
      />
    </BrowserRouter>
    </>
  )
}

export default App
