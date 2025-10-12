import React, { useRef } from "react";
import { Link } from "react-router-dom";
//css import
import "../index.css";
//component import
import Header from "../Components/Header";
//data file imports
import menu_drinks from "../Data/menu_drinks";
import menu_pastries from "../Data/menu_pastries";
//helper import
import useMetaTagHelper from "../Helper/useMetaTagHelper";

const Menu = () => {
  useMetaTagHelper(
    "Menu",
    "Explore Indigo Coffee Co’s menu of small-batch roasted drinks and pastries, made for sustainability and rich flavor in every bite and sip."
  );

  const topRef = useRef(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    topRef.current.focus();
  };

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
          <a
            href="#drink-section"
            className="underline"
            ref={topRef}
            tabIndex={-1}
          >
            DRINKS
          </a>{" "}
          <span className="text-black">&#8226;</span>{" "}
          <a href="#pastry-section" className="underline">
            PASTRIES
          </a>
        </h2>
        <section
          id="drink-section"
          className="flex flex-row flex-wrap justify-around xl:justify-start mx-2 sm:mx-4 md:mx-8 lg:mx-18 mt-6"
        >
          {menu_drinks.map((menu_drink, index) => {
            return (
              <div
                key={index}
                className="product w-[43%] sm:w-[45%] md:w-[30%] lg:w-[28%] xl:w-[22%] mx-2 lg:mx-4 mt-10 focus:outline-offset-6"
                role="article"
                tabIndex={0}
              >
                <img
                  src={menu_drink.image}
                  alt={menu_drink.alt}
                  className="w-[80%] mr-auto ml-auto"
                />
                <h3 className="font-semibold text-[5.5vw] sm:text-[30px] 2xl:text-[2.6vw]">
                  {menu_drink.title}
                </h3>
                <p className="font-bold italic text-[5vw] sm:text-[25px] 2xl:text-[1.8vw] text-[#2E46E0]">
                  {menu_drink.calories}
                </p>
                <p className="mt-2 text-[4.1vw] sm:text-[18px] xl:text-[22px] 2xl:text-[1.3vw] font-light">
                  {menu_drink.description}
                </p>
              </div>
            );
          })}
        </section>
        <div className="flex justify-center">
          <Link
            onClick={scrollToTop}
            className="inline-flex items-center justify-center mt-12 mb-4 bg-black font-bold text-[19px] sm:text-[22px] xl:text-[1.6vw] text-white py-2 px-6 rounded-md mr-auto ml-auto focus focus:outline focus:outline-4 focus:outline-offset-2 focus:outline-[#560591] hover:bg-[#2E46E0]"
            role="button"
            aria-label="Back to the top"
          >
            Back to Top
          </Link>
        </div>
        <hr
          aria-hidden="true"
          className="w-[90%] color-[#560591] mt-12 mr-auto ml-auto border-2 border-[#560591]"
        ></hr>
        <section
          id="pastry-section"
          className="flex flex-row flex-wrap justify-around xl:justify-start mx-4 md:mx-8 lg:mx-18 mt-6"
        >
          {menu_pastries.map((menu_pastry, index) => {
            return (
              <div
                key={index}
                className="product w-[43%] sm:w-[45%] md:w-[30%] lg:w-[28%] xl:w-[22%] mx-2 lg:mx-4 mt-10 focus:outline-offset-6"
                role="article"
                tabIndex={0}
              >
                <img
                  src={menu_pastry.image}
                  alt={menu_pastry.alt}
                  className="w-[80%] mr-auto ml-auto"
                />
                <h3 className="font-semibold text-[5.5vw] sm:text-[30px] 2xl:text-[2.6vw]">
                  {menu_pastry.title}
                </h3>
                <p className="font-bold italic text-[5vw] sm:text-[25px] 2xl:text-[1.8vw] text-[#2E46E0]">
                  {menu_pastry.calories}
                </p>
                <p className="mt-2 text-[4.1vw] sm:text-[18px] xl:text-[22px] 2xl:text-[1.3vw] font-light">
                  {menu_pastry.description}
                </p>
              </div>
            );
          })}
        </section>
        <div className="flex justify-center">
          <Link
            onClick={scrollToTop}
            className="inline-flex items-center justify-center my-12 bg-black font-bold text-[19px] sm:text-[22px] xl:text-[1.6vw] text-white py-2 px-6 rounded-md mr-auto ml-auto focus focus:outline focus:outline-4 focus:outline-offset-2 focus:outline-[#560591] hover:bg-[#2E46E0]"
            role="button"
            aria-label="Back to the top"
          >
            Back to Top
          </Link>
        </div>
      </main>
    </div>
  );
};

export default Menu;
