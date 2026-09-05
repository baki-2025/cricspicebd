import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import MatchDetails from './pages/MatchDetails';
import Stats from './pages/Stats';
import Series from './pages/Series';
import Teams from './pages/Teams';
import Videos from './pages/Videos';
import Navbar from './components/common/Navbar';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Navbar />
        <main className="main-content app-container" style={{ paddingTop: '100px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/match/:id" element={<MatchDetails />} />
            <Route path="/stats" element={<Stats />} />
            <Route path="/series" element={<Series />} />
            <Route path="/series/bpl-2026" element={<Series />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/news" element={<Home />} /> {/* For now, News redirects to Home which has news */}
            <Route path="/features" element={<Home />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;