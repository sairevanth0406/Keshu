import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import MemoryDetailPage from './pages/MemoryDetailPage';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import PhotosPage from './pages/PhotosPage';

function App() {
  return (
    <Router>
      <Navbar />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* Restore Memory detail route */}
        <Route path="/memory/:memoryId" element={<MemoryDetailPage />} />
        <Route path="/photos" element={<PhotosPage />} />
      </Routes>
    </Router>
  );
}

export default App;
