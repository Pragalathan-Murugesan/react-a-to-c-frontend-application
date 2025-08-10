import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import FarmerSignupForm from "./pages/farmer/FarmerSignupForm";
import FarmerLoginForm from "./pages/farmer/FarmerLoginForm"
// import About from "./pages/About";
// import Contact from "./pages/Contact";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        {/* {/* <Route path="/about" element={<About />} /> */}
        <Route path="/farmer/signup" element={<FarmerSignupForm />} />
        <Route path="/farmer/login" element={<FarmerLoginForm />} />
        {/* Add more routes as needed */}
      </Routes>
    </Router>
  );
}

export default App;
