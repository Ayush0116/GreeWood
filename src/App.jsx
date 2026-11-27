import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';

// Direct Page Imports (or React.lazy)
import Home from './pages/Home/Home';
import About from './pages/About/About';
import Services from './pages/Services/Services';
import Kitchen from './pages/Kitchen/Kitchen';
import Wardrobe from './pages/Wardrobe/Wardrobe';
import Office from './pages/Office/Office';
import Projects from './pages/Projects/Projects';
import Process from './pages/Process/Process';
import Contact from './pages/Contact/Contact';
import NotFound from './pages/NotFound/NotFound';

export const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="services/modular-kitchen" element={<Kitchen />} />
        <Route path="services/wardrobes" element={<Wardrobe />} />
        <Route path="services/office-furniture" element={<Office />} />
        <Route path="projects" element={<Projects />} />
        <Route path="process" element={<Process />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default App;
