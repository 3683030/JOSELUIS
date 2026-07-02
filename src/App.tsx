import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider, useApp } from './contexts/AppContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Gallery from './pages/Gallery';
import MapPage from './pages/MapPage';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import Team from './pages/Team';
import Faq from './pages/Faq';
import Testimonials from './pages/Testimonials';
import NotFound from './pages/NotFound';
import './styles/index.css';

function AppContent() {
  const { theme, fontSizePx } = useApp();

  return (
    <div style={{ fontSize: `${fontSizePx}px` }} data-theme={theme}>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="map" element={<MapPage />} />
            <Route path="services" element={<Services />} />
            <Route path="contact" element={<Contact />} />
            <Route path="blog" element={<Blog />} />
            <Route path="team" element={<Team />} />
            <Route path="faq" element={<Faq />} />
            <Route path="testimonials" element={<Testimonials />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
