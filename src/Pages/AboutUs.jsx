import React from "react";
import { Link } from "react-router-dom";
//css import
import "../index.css";
//component import
import Header from "../Components/Header";
//image import
import logo from "../images/general/logo.png";
//helper import
import useMetaTagHelper from "../Helper/useMetaTagHelper";

const AboutUs = () => {
  useMetaTagHelper(
    "About Us",
    "Learn about Indigo Coffee Co’s story, where small-batch roasting, sustainability, and rich flavor come together in every cup."
  );

  return (
    <div>
      <header>
        <Header />
      </header>
      <main>
        <section
          aria-label="About us hero section"
          className="hero-holder-about-us h-[200px] sm:h-[35vw] flex justify-center items-center"
        >
          <div className="bg-white rounded-md">
            <h1 className="font-[Georgia] italic font-bold text-[50px] sm:text-[65px] 2xl:text-[5vw] px-4 md:px-8 py-2 md:py-4">
              ABOUT US
            </h1>
          </div>
        </section>
        <h2 className="font-semibold text-[30px] 2xl:text-[2.6vw] text-center my-6 sm:my-12">
          Fresh. Sustainable. Crafted.
        </h2>
        <p className="font-light text-[16px] sm:text-[20px] 2xl:text-[1.5vw] text-center mx-6 sm:mx-20 lg:mx-52 my-6 sm:my-12">
          At Indigo Coffee Co., we believe great coffee should respect the
          planet. Our story started with a simple realization—coffee tastes
          better when it’s responsibly sourced, thoughtfully roasted, and made
          with care. That moment sparked an idea: what if a coffee shop could
          deliver exceptional flavor while staying true to sustainability?
          <br />
          <br />
          From that moment, Indigo Coffee Co. was born. We set out to perfect a
          process that blends small-batch roasting, consistency, and
          craftsmanship in every cup. Our team is trained not just to make
          coffee, but to make it responsibly—turning mindful sourcing into an
          art form. Each bean is roasted with precision, each batch fresh, and
          each drink created with purpose.
          <br />
          <br />
          Whether you’re starting your day or savoring a quiet moment, Indigo
          Coffee Co. is where flavor meets responsibility—because great coffee
          should be good for you and the world.
        </p>
        <h3 className="font-light text-[30px] 2xl:text-[2.6vw] text-center mx-4 my-6 sm:my-12">
          Have Questions?{" "}
          <Link
            to="/contact"
            className="font-semibold text-[#560591] underline"
          >
            Contact Us
          </Link>
        </h3>
        <img
          src={logo}
          alt="Indigo Coffee Co. logo"
          className="w-[150px] 2xl:w-[12vw] mr-auto ml-auto mb-12"
        />
      </main>
    </div>
  );
};

export default AboutUs;
