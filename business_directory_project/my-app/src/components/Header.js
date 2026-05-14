import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaHome,
  FaListUl,
  FaInfoCircle,
  FaAddressBook,
  FaSignInAlt,
} from 'react-icons/fa';

import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <h1 className="logo">Vocal For Local</h1>
      <nav>
        <ul className="nav-links">
          <li>
            <Link to="/">
              <FaHome />
              Home
            </Link>
          </li>
          <li>
            <Link to="/Directory">
              <FaListUl />
              Directory
            </Link>
          </li>
          <li>
            <Link to="/about">
              <FaInfoCircle />
              About
            </Link>
          </li>
          <li>
            <Link to="/contact">
              <FaAddressBook />
              Contact
            </Link>
          </li>
          <li>
            <Link to="/login">
              <FaSignInAlt />
              Login
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
