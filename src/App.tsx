import { BrowserRouter, Routes, Route } from 'react-router-dom';
import RootLayout from './components/common/RootLayout';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Dashboard from './pages/Dashboard';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="about" element={<About />} />
          <Route path="dashboard" element={<Dashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
