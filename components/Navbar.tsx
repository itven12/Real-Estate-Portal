import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import { Menu, X, User as UserIcon } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path ? 'text-blue-600 font-semibold' : 'text-slate-600 hover:text-blue-600';

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <Logo className="h-10 w-auto" />
            </Link>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              <Link to="/" className={`inline-flex items-center px-1 pt-1 border-b-2 border-transparent ${isActive('/')}`}>
                Home
              </Link>
              <Link to="/search" className={`inline-flex items-center px-1 pt-1 border-b-2 border-transparent ${isActive('/search')}`}>
                Buy Properties
              </Link>
              <Link to="/post" className={`inline-flex items-center px-1 pt-1 border-b-2 border-transparent ${isActive('/post')}`}>
                Sell Properties
              </Link>
              <Link to="/post" className={`inline-flex items-center px-1 pt-1 border-b-2 border-transparent ${isActive('/post')}`}>
                Rent Properties
              </Link>
              <Link to="/admin" className={`inline-flex items-center px-1 pt-1 border-b-2 border-transparent ${isActive('/admin')}`}>
                Admin
              </Link>
            </div>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:items-center">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
              <UserIcon size={16} />
              Login / Register
            </button>
          </div>
          <div className="-mr-2 flex items-center sm:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="sm:hidden bg-white border-t border-slate-200">
          <div className="pt-2 pb-3 space-y-1">
            <Link to="/" className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-slate-600 hover:bg-slate-50 hover:border-slate-300">Home</Link>
            <Link to="/search" className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-slate-600 hover:bg-slate-50 hover:border-slate-300">Properties</Link>
            <Link to="/post" className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-slate-600 hover:bg-slate-50 hover:border-slate-300">Sell Property</Link>
            <Link to="/admin" className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-slate-600 hover:bg-slate-50 hover:border-slate-300">Admin</Link>
            <div className="mt-4 pl-3">
                 <button className="w-full text-left block px-4 py-2 text-base font-medium text-blue-600 bg-blue-50 rounded-md">
                   Login / Register
                 </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;