import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div>
      <nav>
        <ul>
          <Link to='/'>
            <li>Home</li>
          </Link>
          <Link to='/demo'>
            <li>Demo</li>
          </Link>
        </ul>
      </nav>
      <h1>My Website</h1>
      <hr />
    </div>
  );
};

export default Navbar;
