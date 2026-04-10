import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { HomePage } from './pages/HomePage';
import { SearchPage } from './pages/SearchPage';
import { DealsPage } from './pages/DealsPage';
import { MonitorPage } from './pages/MonitorPage';
import { CommunityPage } from './pages/CommunityPage';
import { CommunityPostPage } from './pages/CommunityPostPage';
import { DiscoverPage } from './pages/DiscoverPage';
import { DateRecommendPage } from './pages/DateRecommendPage';
import { FlightDetailPage } from './pages/FlightDetailPage';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/deals" element={<DealsPage />} />
          <Route path="/monitor" element={<MonitorPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/community/:id" element={<CommunityPostPage />} />
          <Route path="/discover" element={<DiscoverPage />} />
          <Route path="/date-recommend" element={<DateRecommendPage />} />
          <Route path="/flight/:id" element={<FlightDetailPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
