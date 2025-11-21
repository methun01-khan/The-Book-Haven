import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-base-100 shadow">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-xl font-bold">Book Haven</Link>
          <NavLink to="/all-books" className={({isActive}) => isActive ? 'font-medium' : ''}>All Books</NavLink>
          <NavLink to="/add-book" className={({isActive}) => isActive ? 'font-medium' : ''}>Add Book</NavLink>
          <NavLink to="/my-books" className={({isActive}) => isActive ? 'font-medium' : ''}>My Books</NavLink>
        </div>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          {!user ? (
            <>
              <NavLink to="/login" className="btn btn-ghost">Login</NavLink>
              <NavLink to="/register" className="btn">Register</NavLink>
            </>
          ) : (
            <>
              <button className="btn btn-ghost" onClick={logout}>LogOut</button>
              <div className="tooltip" data-tip={user?.displayName || user?.email}>
                {user?.photoURL ? (
                  <img src={user.photoURL} alt="avatar" className="w-9 h-9 rounded-full" />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center">
                    {user.displayName ? user.displayName[0].toUpperCase() : 'U'}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
