// import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import FloatingContactButtons from "./components/FloatingContactButtons";
// import Home from "./pages/Home";
// import Blogs from "./pages/Blogs";
// import Contact from "./pages/Contact";
// import About from "./pages/AboutUs";
// import Services from "./pages/Services";
// import Team from "./pages/Team";

// // Admin Components
// import AdminLogin from "./admin/AdminLogin";
// import Dashboard from "./admin/Dashboard";
// import ProtectedRoute from "./admin/ProtectedRoute";
// import Gallery from "./pages/Gallery";
// import ScrollToTop from "./components/ScrollToTop";
// import VibrantickPage from "./pages/VibrantickPage";

// function AppContent() {
//   const location = useLocation();
//   const isAdminRoute = location.pathname.startsWith("/admin");
//   const isVibrantickRoute = location.pathname === "/vibrantick";
// const hideLayout = isAdminRoute || isVibrantickRoute;


//   return (
//     <>
//       {!isAdminRoute && <Navbar />}
//       <Routes>
//         {/* Public Routes */}
//         <Route path="/" element={<Home />} />
//         <Route path="/blogs" element={<Blogs />} />
//         <Route path="/contact" element={<Contact />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/services" element={<Services />} />
//         <Route path="/gallery" element={<Gallery />} />
//         <Route path="/team" element={<Team />} />
//         <Route path="/vibrantick" element={<VibrantickPage />} />

//         {/* Admin Routes */}
//         <Route path="/admin/login" element={<AdminLogin />} />
//         <Route
//           path="/admin/dashboard"
//           element={
//             <ProtectedRoute>
//               <Dashboard />
//             </ProtectedRoute>
//           }
//         />
//       </Routes>
//       {!isAdminRoute && (
//         <FloatingContactButtons
//           phoneNumber="+919876543210"
//           whatsappNumber="919876543210"
//         />
//       )}
//     </>
//   );
// }

// function App() {
//   return (
//     <BrowserRouter>
//      <ScrollToTop />
//       <AppContent />
//     </BrowserRouter>
//   );
// }

// export default App;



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
import ScrollToTop from "./components/ScrollToTop";
import VibrantickPage from "./pages/VibrantickPage";

function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");
  const isVibrantickRoute = location.pathname === "/vibrantick";
  const hideLayout = isAdminRoute || isVibrantickRoute;

  return (
    <>
      {!hideLayout && <Navbar />}
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/team" element={<Team />} />
        <Route path="/vibrantick" element={<VibrantickPage />} />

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
      {!hideLayout && (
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
      <ScrollToTop />
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
