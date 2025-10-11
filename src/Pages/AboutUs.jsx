import React from "react";
import "../index.css";
import Header from "../Components/Header";
import logo from "../images/general/logo.png";
import { Link } from "react-router-dom";
import useMetaTagHelper from "../Helper/useMetaTagHelper";

const AboutUs = () => {
  useMetaTagHelper("About Us", "Learn about Indigo Coffee Co's story, where speed, consistency, and quality coffee come together in every cup.");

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
          Quick. Efficient. Consistent.
        </h2>
        <p className="font-light text-[16px] sm:text-[20px] 2xl:text-[1.5vw] text-center mx-6 sm:mx-20 lg:mx-52 my-6 sm:my-12">
          At Indigo Coffee Co., we believe great coffee shouldn’t take forever.
          Our story started with a simple frustration—a long line, a busy
          morning, and a cold cup of coffee that took far too long to make. That
          day sparked an idea: what if a coffee shop could serve exceptional
          coffee fast—without ever cutting corners?
          <br />
          <br />
          From that moment, Indigo Coffee Co. was born. We set out to perfect a
          process that blends speed, consistency, and craftsmanship in every
          cup. Our baristas are trained not just to move quickly, but to move
          smartly, turning efficiency into an art form. Each espresso shot is
          timed to perfection, each pour precise, and each drink delivered
          before you can check your email twice.
          <br />
          <br />
          Whether you’re grabbing your morning fuel or unwinding in the
          afternoon, Indigo Coffee Co. is where quick meets quality—because your
          time deserves great coffee, made fast.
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
