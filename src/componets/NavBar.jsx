import React, { useState } from 'react';
import { Link } from "react-router-dom";
import Title from "./Title";
import LinkNavBar from "./Link.NavBar";

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="bg-blue-600 text-white shadow-md p-1 xs:p-2 sm:p-3 md:p-4 lg:p-5 xl:p-6 2xl:p-7 3xl:p-8 relative">
      <div className="container mx-auto flex justify-between items-center">
        <Title>Dashboard Clima</Title>

        {/* Bottone menu hamburger per schermi piccoli */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="focus:outline-none focus:text-gray-200">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              ></path>
            </svg>
          </button>
        </div>

        {/* Menu desktop */}
        <ul className="hidden md:flex space-x-4">
          <LinkNavBar to="/">Home</LinkNavBar>
          <LinkNavBar to="/temperature">Temperatura</LinkNavBar>
          <LinkNavBar to="/co2">CO2</LinkNavBar>
          <LinkNavBar to="/methane">Metano</LinkNavBar>
          <LinkNavBar to="/no2">NO₂</LinkNavBar>
          <LinkNavBar to="/arctic-ice">Ghiaccio Artico</LinkNavBar>
        </ul>
      </div>

      {/* Menu mobile (visualizzato condizionalmente) */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-blue-700 shadow-lg z-10 py-2">
          <ul className="flex flex-col items-center space-y-2">
            <LinkNavBar to="/" onClick={closeMenu}>Home</LinkNavBar>
            <LinkNavBar to="/temperature" onClick={closeMenu}>Temperatura</LinkNavBar>
            <LinkNavBar to="/co2" onClick={closeMenu}>CO2</LinkNavBar>
            <LinkNavBar to="/methane" onClick={closeMenu}>Metano</LinkNavBar>
            <LinkNavBar to="/no2" onClick={closeMenu}>NO₂</LinkNavBar>
            <LinkNavBar to="/arctic-ice" onClick={closeMenu}>Ghiaccio Artico</LinkNavBar>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default NavBar;