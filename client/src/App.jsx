// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Home from './pages/Home';
// import Blogs from "./pages/Blogs";
// import Contact from "./pages/Contact";
// import About from "./pages/AboutUs";
// import Services from "./pages/Services";
// import Team from "./pages/Team";
// import FloatingContactButtons from "./components/FloatingContactButtons";
// function App() {

//   const location = useLocation();
// const isAdminRoute = location.pathname.startsWith('/admin');

//   return (
//     <>
//      {!isAdminRoute && <Navbar />}
//       <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/blogs" element={<Blogs />} />
//         <Route path="/contact" element={<Contact />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/services" element={<Services />} />
//         <Route path="/team" element={<Team />} />

//         {/* Admin Routes */}
//         <Route path="/admin/login" element={<AdminLogin />} />
//         <Route path="/admin/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />

//       </Routes>

//       <FloatingContactButtons
//         phoneNumber="+919876543210"
//         whatsappNumber="919876543210"
//       />
//     </BrowserRouter>
//     </>
//   )
// }

// export default App




import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import FloatingContactButtons from "./components/FloatingContactButtons";
import Home from "./pages/Home";
import Blogs from "./pages/Blogs";
import Contact from "./pages/Contact";
import About from "./pages/AboutUs";
import Services from "./pages/Services";
import Team from "./pages/Team";

// Admin Components
import AdminLogin from "./admin/AdminLogin";
import Dashboard from "./admin/Dashboard";
import ProtectedRoute from "./admin/ProtectedRoute";
import Gallery from "./pages/Gallery";

function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdminRoute && <Navbar />}
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/team" element={<Team />} />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
      {!isAdminRoute && (
        <FloatingContactButtons
          phoneNumber="+919876543210"
          whatsappNumber="919876543210"
        />
      )}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
