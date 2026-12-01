import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Projects from './pages/Projects.jsx';
import Services from './pages/Services.jsx';
import Header from "./components/Header";
import Footer from "./components/Footer"; // <-- Added Footer import

export default function App() {
  return (
    <>
      {/* The Navigation */}
      <Header />
      
      {/* The Route Matcher */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      {/* The Footer */}
      <Footer /> {/* <-- Added Footer here */}
    </>
  );
}