import React from "react";
import "../index.css";
import Header from "../Components/Header";
import menu_drinks from '../Data/menu_drinks';
import menu_pastries from "../Data/menu_pastries";

const Menu = () => {
  return (
    <div>
      <Header />
      <h1 className="font-[Georgia] italic font-bold text-[65px] text-center mt-8">
        Menu
      </h1>
      <h2 className="font-semibold text-[28px] text-[#560591] text-center">
        <a href="#drink-section">DRINKS</a> <span className="text-black">&#8226;</span> <a href="#pastry-section">PASTRIES</a>
      </h2>
      <div id="drink-section" className="flex flex-row flex-wrap justify-between mx-18 mt-6">
        {menu_drinks.map((menu_drink, index) => {
          return (
            <div key={index} className="w-[30%] mx-4 mt-10">
              <img
                src={menu_drink.image}
                alt={menu_drink.alt}
                className="w-[80%] mr-auto ml-auto"
              />
              <h3 className="font-semibold text-[30px]">
                {menu_drink.title}
              </h3>
              <p className="font-bold italic text-[22px] text-[#425AF6]">
                {menu_drink.calories}
              </p>
              <p className="mt-4 text-[18px] font-light">
                {menu_drink.description}
              </p>
            </div>
          );
        })}
      </div>
      <hr className="w-[90%] color-[#560591] mt-12 mr-auto ml-auto border-2 border-[#560591]"></hr>
      <div id="pastry-section" className="flex flex-row flex-wrap justify-between mx-18 mt-6">
        {menu_pastries.map((menu_pastry, index) => {
          return (
            <div key={index} className="w-[30%] mx-4 mt-10">
              <img
                src={menu_pastry.image}
                alt={menu_pastry.alt}
                className="w-[80%] mr-auto ml-auto"
              />
              <h3 className="font-semibold text-[30px]">
                {menu_pastry.title}
              </h3>
              <p className="font-bold italic text-[22px] text-[#425AF6]">
                {menu_pastry.calories}
              </p>
              <p className="mt-4 text-[18px] font-light">
                {menu_pastry.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Menu;
