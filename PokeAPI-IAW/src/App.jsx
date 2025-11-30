import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Gen1 from './pages/Gen1';
import Gen2 from './pages/Gen2';
import Gen3 from './pages/Gen3';
import NotFound from './pages/Error404';
import './App.css';

function App() {
  return (
    <Router>
      {/* NavBar */}
      <nav className="navbar">
        <Link to="/">Inicio</Link>
        <Link to="/gen1">Gen1</Link>
        <Link to="/gen2">Gen2</Link>
        <Link to="/gen3">Gen3</Link>
      </nav>
      {/* Rutas */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gen1" element={<Gen1 />} />
        <Route path="/gen2" element={<Gen2 />} />
        <Route path="/gen3" element={<Gen3 />} />
        {/* Rutas no encontradas */}
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/404" />} />
      </Routes>
    </Router>
  );
}

export default App;
