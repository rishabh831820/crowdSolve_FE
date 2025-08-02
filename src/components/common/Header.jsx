import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';
import { logout } from '../../redux/reducers/UserReducer';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const linkClass = (path) =>
    isActive(path)
      ? 'text-blue-600 font-semibold'
      : 'text-gray-700 hover:text-blue-600';

  return (
    <header className="bg-white shadow-md top-0 left-0 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="text-2xl font-bold text-blue-600">
            <Link to="/">CrowdSolve</Link>
          </div>

          <nav className="hidden md:flex space-x-6">
            <Link to="/" className={linkClass('/')}>Home</Link>
            <Link to="/AddProblem" className={linkClass('/AddProblem')}>Add Problems</Link>
            <Link to="/myProblems" className={linkClass('/myProblems')}>My Problems</Link>
            <Link onClick={() => dispatch(logout())} className="text-red-600">Log Out</Link>
          </nav>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white shadow-md">
          <nav className="flex flex-col space-y-2 p-4">
            <Link to="/" className={linkClass('/')}>Home</Link>
            <Link to="/AddProblem" className={linkClass('/AddProblem')}>Add Problems</Link>
            <Link to="/myProblems" className={linkClass('/myProblems')}>My Problems</Link>
            <Link onClick={() => dispatch(logout())} className="text-red-600">Log Out</Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
