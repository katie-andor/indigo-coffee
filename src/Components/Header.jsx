import React from "react";
import "../index.css";
import logonobackground from "../images/general/logo-no-background.svg";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div className="w-full h-[60px] 2xl:h-[5vw] bg-[#560591] flex flex-row flex-nowrap justify-between items-center px-2">
      <Link to="/">
        <img src={logonobackground} alt="" className="w-[50px] 2xl:w-[4vw]" />
      </Link>
      <div className="flex flex-row items-center text-[18px] sm:text-[25px] 2xl:text-[1.5vw] font-semibold text-white">
        <Link to="/menu">
          <p className="mx-4">Menu</p>
        </Link>
        <Link to="/aboutus">
          <p className="mx-4">About</p>
        </Link>
        <Link to="/contact">
          <p className="mx-4">Contact</p>
        </Link>
      </div>
    </div>
  );
};

export default Header;
