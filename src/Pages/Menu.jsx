import React from "react";
import "../index.css";
import Header from "../Components/Header";
import menu_drinks from "../Data/menu_drinks";
import menu_pastries from "../Data/menu_pastries";

const Menu = () => {
  return (
    <div>
      <header>
        <Header />
      </header>
      <main>
        <h1 className="font-[Georgia] italic font-bold text-[65px] 2xl:text-[5vw] text-center mt-8">
          Menu
        </h1>
        <h2 className="font-semibold text-[28px] 2xl:text-[2vw] text-[#560591] text-center">
          <a href="#drink-section" className="underline">DRINKS</a>{" "}
          <span className="text-black">&#8226;</span>{" "}
          <a href="#pastry-section" className="underline">PASTRIES</a>
        </h2>
        <section
          id="drink-section"
          className="flex flex-row flex-wrap justify-around xl:justify-start mx-4 md:mx-8 lg:mx-18 mt-6"
        >
          {menu_drinks.map((menu_drink, index) => {
            return (
              <div
                key={index}
                className="w-full sm:w-[45%] md:w-[30%] lg:w-[28%] xl:w-[22%] mx-2 lg:mx-4 mt-10"
              >
                <img
                  src={menu_drink.image}
                  alt={menu_drink.alt}
                  className="w-[80%] mr-auto ml-auto"
                />
                <h3 className="font-semibold text-[36px] sm:text-[30px] 2xl:text-[2.6vw]">{menu_drink.title}</h3>
                <p className="font-bold italic text-[22px] sm:text-[25px] 2xl:text-[1.8vw] text-[#2E46E0]">
                  {menu_drink.calories}
                </p>
                <p className="mt-2 text-[23px] sm:text-[18px] xl:text-[22px] 2xl:text-[1.3vw] font-light">
                  {menu_drink.description}
                </p>
              </div>
            );
          })}
        </section>
        <hr aria-hidden="true" className="w-[90%] color-[#560591] mt-12 mr-auto ml-auto border-2 border-[#560591]"></hr>
        <section
          id="pastry-section"
          className="flex flex-row flex-wrap justify-around xl:justify-start mx-4 md:mx-8 lg:mx-18 mt-6"
        >
          {menu_pastries.map((menu_pastry, index) => {
            return (
              <div key={index} className="w-full sm:w-[45%] md:w-[30%] lg:w-[28%] xl:w-[22%] mx-2 lg:mx-4 mt-10">
                <img
                  src={menu_pastry.image}
                  alt={menu_pastry.alt}
                  className="w-[80%] mr-auto ml-auto"
                />
                <h3 className="font-semibold text-[36px] sm:text-[30px] 2xl:text-[2.6vw]">{menu_pastry.title}</h3>
                <p className="font-bold italic text-[22px] sm:text-[25px] 2xl:text-[1.8vw] text-[#2E46E0]">
                  {menu_pastry.calories}
                </p>
                <p className="mt-2 text-[23px] sm:text-[18px] xl:text-[22px] 2xl:text-[1.3vw] font-light">
                  {menu_pastry.description}
                </p>
              </div>
            );
          })}
        </section>
      </main>
    </div>
  );
};

export default Menu;
