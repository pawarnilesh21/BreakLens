import { NavLink } from 'react-router-dom';
import { ScanSearch, History, Braces } from 'lucide-react';

const Navbar = () => {
  const linkStyle = ({ isActive }) =>
    `flex items-center gap-2 px-4 py-2 rounded-lg text-sm
    font-medium transition-colors ${
      isActive
        ? 'bg-indigo-500/15 text-indigo-400'
        : 'text-slate-400 hover:text-white hover:bg-slate-800'
    }`;

  return (
    <header className="border-b border-slate-800 bg-[#0d111a]">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <Braces size={22} className="text-white" />
          </div>

          <span className="text-xl font-bold tracking-tight text-white">
            Break<span className="text-indigo-400">Lens</span>
          </span>
        </NavLink>

        {/* Navigation */}
        <div className="flex items-center gap-2">
          <NavLink to="/" end className={linkStyle}>
            <ScanSearch size={18} />
            <span className="hidden sm:block">Analyzer</span>
            <span className="sm:hidden sr-only">Analyzer</span>
          </NavLink>

          <NavLink to="/history" className={linkStyle}>
            <History size={18} />
            <span className="hidden sm:block">History</span>
            <span className="sm:hidden sr-only">History</span>
          </NavLink>
        </div>

      </nav>
    </header>
  );
};

export default Navbar;