import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Analyzer from './pages/Analyzer';
import Report from './pages/Report';
import History from './pages/History';

const App = () => {
  return (
    <div className="min-h-screen bg-[#090d15] text-slate-100">

      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">

        <Routes>

          <Route
            path="/"
            element={<Analyzer />}
          />

          <Route
            path="/report/:id"
            element={<Report />}
          />

          <Route
            path="/history"
            element={<History />}
          />

          <Route
            path="*"
            element={
              <div className="flex min-h-96 items-center justify-center">
                <h1 className="text-2xl font-semibold text-slate-400">
                  404 - Page Not Found
                </h1>
              </div>
            }
          />

        </Routes>

      </main>

    </div>
  );
};

export default App;