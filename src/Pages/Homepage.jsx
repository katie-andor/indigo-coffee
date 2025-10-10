import React from "react";
import { Link } from "react-router-dom";
//file imports
import Header from "../Components/Header";
import "./Pages.css";
import "../index.css";
import homepage_products from "../Data/homepage_products";
//image imports
import logo from "../images/general/logo.png";
import runningicon from "../images/homepage/running-icon.svg";
import coffee1 from "../images/homepage/coffee-picture-1.png";
import coffee2 from "../images/homepage/coffee-picture-2.png";
import coffee3 from "../images/homepage/coffee-picture-3.png";

const Homepage = () => {
  return (
    <div>
      <Header />
      <div className="flex flex-col flex-nowrap justify-evenly h-[600px]">
        <div className="flex flex-row flex-nowrap justify-center items-center gap-6">
          <h1 className="font-[Georgia] italic font-bold text-[85px]">
            INDIGO COFFEE CO.
          </h1>
          <img src={logo} alt="" className="w-[150px] h-[100px]" />
        </div>
        <div className="flex flex-row flex-nowrap justify-center items-center gap-2">
          <h2 className="font-semibold text-[45px]">
            For people on the Indi<span className="text-[#425AF6]">go</span>
          </h2>
          <img src={runningicon} alt="" className="w-[70px]" />
        </div>
        <div className="flex flex-row flex-nowrap justify-center items-center gap-6">
          <img src={coffee1} alt="" className="w-[70px]" />
          <img src={coffee2} alt="" className="w-[70px]" />
          <img src={coffee3} alt="" className="w-[70px]" />
        </div>
        <hr className="w-[200px] color-[#560591] mr-auto ml-auto border-2 border-[#560591]"></hr>
      </div>
      <div className="hero-holder-homepage h-[450px] grid grid-cols-2">
        <div className="w-1/3"></div>
        <div className="flex flex-col justify-center items-center gap-2">
          <h3 className="font-semibold text-[30px] text-center text-white">
            Quick. Efficient. Consistent.
          </h3>
          <p className="text-[22px] font-light text-white w-[65%]">
            At Indigo Coffee Co., we serve quality coffee fast, without
            compromise. Every cup is crafted with care and delivered with
            precision—so you can count on the same great taste, every time.
          </p>
        </div>
      </div>
      <h2 className="font-bold text-[45px] ml-14 my-10">PRODUCTS</h2>
      <div className="flex flex-row flex-wrap justify-between mx-14">
        {homepage_products.map((homepage_product, index) => {
          return (
            <div key={index} className="w-[30%] mx-4">
              <img
                src={homepage_product.image}
                alt={homepage_product.alt}
                className="w-[80%] mr-auto ml-auto"
              />
              <h3 className="font-semibold text-[30px]">
                {homepage_product.title}
              </h3>
              <p className="font-bold italic text-[22px] text-[#425AF6]">
                {homepage_product.calories}
              </p>
              <p className="mt-4 text-[18px] font-light">
                {homepage_product.description}
              </p>
            </div>
          );
        })}
      </div>
      <Link to="/menu">
        <button onClick={() => window.scrollTo(0, 0)} className="flex justify-center bg-black my-18 font-bold text-[22px] text-white py-2 px-6 rounded-md mr-auto ml-auto">
          View The Full Menu
        </button>
      </Link>
    </div>
  );
};

export default Homepage;
