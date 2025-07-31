import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import FarmerSignupForm from "./pages/FarmerSignupForm";
// import About from "./pages/About";
// import Contact from "./pages/Contact";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        {/* {/* <Route path="/about" element={<About />} /> */}
        <Route path="/signup/farmer" element={<FarmerSignupForm />} />
        {/* Add more routes as needed */}
      </Routes>
    </Router>
  );
}

export default App;
