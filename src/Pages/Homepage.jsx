import React from "react";
import { Link } from "react-router-dom";
//component imports
import Header from "../Components/Header";
//css imports
import "./Pages.css";
import "../index.css";
import homepage_products from "../Data/homepage_products";
//image imports
import logo from "../images/general/logo.png";
import runningicon from "../images/homepage/running-icon.svg";
import coffee1 from "../images/homepage/coffee-picture-1.png";
import coffee2 from "../images/homepage/coffee-picture-2.png";
import coffee3 from "../images/homepage/coffee-picture-3.png";
//helper import
import useMetaTagHelper from "../Helper/useMetaTagHelper";

const Homepage = () => {

  useMetaTagHelper(
    "Homepage", "Discover Indigo Coffee Co., where every small-batch roast is fresh and sustainably sourced. Explore our menu of rich, handcrafted drinks and treats made for people who value quality."
  )

  return (
    <div>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-18 font-semibold text-[20px] text-white"
      >
        Skip to main content
      </a>
      <header>
        <Header />
      </header>
      <main id="main-content" className="select-none">
        <div className="flex flex-col flex-nowrap justify-evenly h-[600px] 2xl:h-[35vw]">
          <div className="flex flex-row flex-wrap justify-center items-center gap-2 md:gap-6">
            <h1 className="font-[Georgia] text-center italic font-bold text-[50px] sm:text-[65px] md:text-[75px] 2xl:text-[6.2vw]">
              INDIGO COFFEE CO.
            </h1>
            <img
              src={logo}
              alt="Indigo Coffee Co. logo"
              className="w-[150px] h-[90px] 2xl:w-[10vw] 2xl:h-[6vw]"
            />
          </div>
          <div className="flex flex-col flex-wrap justify-center items-center gap-0 sm:gap-2">
            <h2 className="font-semibold text-center text-[26px] md:text-[45px] 2xl:text-[3vw]">
              Sustainable fuel for people <br/> on the Indi<span className="text-[#425AF6]">go</span>
            </h2>
            <img
              src={runningicon}
              alt=""
              aria-hidden="true"
              className="w-[50px] md:w-[70px] 2xl:w-[3.9vw] xl:mb-4"
            />
          </div>
          <div className="flex flex-row flex-nowrap justify-center items-center gap-6 2xl:gap-12">
            <img
              src={coffee1}
              alt=""
              aria-hidden="true"
              className="fade-in fade-in-1 w-[70px] 2xl:w-[5vw]"
            />
            <img
              src={coffee2}
              alt=""
              aria-hidden="true"
              className="fade-in fade-in-2 w-[70px] 2xl:w-[5vw]"
            />
            <img
              src={coffee3}
              alt=""
              aria-hidden="true"
              className="fade-in fade-in-3 w-[70px] 2xl:w-[5vw]"
            />
          </div>
          <hr className="w-[200px] 2xl:w-[20%] color-[#560591] mr-auto ml-auto border-2 2xl:border-4 border-[#560591]"></hr>
        </div>
        {/*Hidden hero on smaller screens*/}
        <section
          aria-label="Company value statement for large screens"
          className="hero-holder-homepage-large hidden md:h-[450px] 2xl:h-[27vw] lg:grid grid-cols-2"
        >
          <div className="w-1/3" aria-hidden="true"></div>
          <div className="flex flex-col justify-center items-center gap-2">
            <h3 className="font-semibold text-[30px] xl:text-[2.3vw] text-center text-white">
              Fresh. Sustainable. Crafted.
            </h3>
            <p className="text-[22px] xl:text-[1.5vw] font-light text-white lg:w-[72%] xl:w-[65%]">
              At Indigo Coffee Co., we roast small batches for freshness and prioritize sustainability. Every cup reflects mindful sourcing and eco-friendly practices—so you can enjoy rich flavor while supporting a greener future.
            </p>
          </div>
        </section>
        {/*Hidden hero on larger screens*/}
        <section
          aria-label="Company value statement for small screens"
          className="hero-holder-homepage-small lg:hidden h-[250px]"
        >
          <div className="h-[75%] flex flex-col flex-nowrap items-center justify-evenly">
            <h3 className="font-semibold text-[23px] md:text-[30px] text-white">
              Fresh. Sustainable. Crafted.
            </h3>
            <p className="text-[16px] md:text-[20px] font-light text-white mx-2 sm:mx-12">
              At Indigo Coffee Co., we roast small batches for freshness and prioritize sustainability. Every cup reflects mindful sourcing and eco-friendly practices—so you can enjoy rich flavor while supporting a greener future.
            </p>
          </div>
        </section>
        <section aria-labelledby="products-heading">
          <h2
            id="products-heading"
            className="font-bold text-[45px] 2xl:text-[3.4vw] ml-6 sm:ml-14 sm:my-10 mb-2 mt-4"
          >
            PRODUCTS
          </h2>
          <div className="flex flex-row flex-wrap justify-around mx-4 md:mx-8 lg:mx-18">
            {homepage_products.map((homepage_product, index) => {
              return (
                <div
                  key={index}
                  className="product w-[43%] sm:w-[45%] md:w-[30%] lg:w-[28%] xl:w-[22%] mx-2 lg:mx-4 mt-10 focus:outline-offset-6"
                  aria-labelledby={`product-title-${index}`}
                  role="article"
                  tabIndex={0}
                >
                  <img
                    src={homepage_product.image}
                    alt={homepage_product.alt}
                    className="w-[80%] mr-auto ml-auto"
                  />
                  <h3
                    id={`product-title-${index}`}
                    className="font-semibold text-[5.5vw] sm:text-[30px] 2xl:text-[2.6vw]"
                  >
                    {homepage_product.title}
                  </h3>
                  <p className="font-bold italic text-[5.1vw] sm:text-[25px] 2xl:text-[1.8vw] text-[#2E46E0]">
                    {homepage_product.calories}
                  </p>
                  <p className="mt-2 text-[4.1vw] sm:text-[18px] xl:text-[22px] 2xl:text-[1.3vw] font-light">
                    {homepage_product.description}
                  </p>
                </div>
              );
            })}
          </div>
          <div className="flex justify-center">
            <Link
              to="/menu"
              onClick={() => window.scrollTo(0, 0)}
              className="inline-flex items-center justify-center my-12 bg-black font-bold text-[19px] sm:text-[22px] xl:text-[1.6vw] text-white py-2 px-6 rounded-md mr-auto ml-auto focus focus:outline focus:outline-4 focus:outline-offset-2 focus:outline-[#560591] hover:bg-[#2E46E0]"
              role="button"
              aria-label="View the full menu"
            >
              View The Full Menu
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Homepage;
