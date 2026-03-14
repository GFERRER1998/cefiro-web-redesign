import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Applications from './pages/Applications';
import SuccessCases from './pages/SuccessCases';
import Company from './pages/Company';
import Guide from './pages/Guide';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            
            <Route path="/productos" element={<Products />} />
            <Route path="/productos/:id" element={<ProductDetail />} />
            
            <Route path="/aplicaciones" element={<Applications />} />
            <Route path="/casos-de-exito" element={<SuccessCases />} />
            <Route path="/empresa" element={<Company />} />
            <Route path="/guia-ventilacion" element={<Guide />} />
            <Route path="/contacto" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
