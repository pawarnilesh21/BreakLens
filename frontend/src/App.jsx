import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Analyzer from './pages/Analyzer';

const App = () => {
  return (
    <div className="min-h-screen bg-[#090d15] text-slate-100">

      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">

        <Routes>
          <Route path="/" element={<Analyzer />} />

          <Route
            path="/history"
            element={<h1>Report History</h1>}
          />

          <Route
            path="/report/:id"
            element={<h1>Comparison Report</h1>}
          />

          <Route
            path="*"
            element={<h1>Page Not Found</h1>}
          />
        </Routes>

      </main>

    </div>
  );
};

export default App;