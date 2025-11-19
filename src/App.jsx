import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Qualification from './pages/Qualification';
import Services from './pages/Services';
import Project from './pages/Project';
import Testimonial from './pages/Testimonial';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 font-sans">
        <Header />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/qualification' element={<Qualification />} />
          <Route path='/services' element={<Services />} />
          <Route path='/project' element={<Project />} />
          <Route path='/Testimonial' element={<Testimonial />} />
          <Route path='/contact' element={<Contact />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;