import React from "react";
import "../index.css";
import Header from "../Components/Header";
import logo from '../images/general/logo.png'

const AboutUs = () => {
  return (
    <div>
      <Header />
      <div className="hero-holder-about-us h-[650px] flex justify-center items-center">
        <div className="bg-white rounded-md">
          <h1 className="font-[Georgia] italic font-bold text-[65px] text-center px-8 py-4">
            ABOUT US
          </h1>
        </div>
      </div>
      <h2 className="font-semibold text-[30px] text-center my-12">
        Quick. Efficient. Consistent.
      </h2>
      <p className="font-light text-[20px] text-center mx-52 my-12">
        At Indigo Coffee Co., we believe great coffee shouldn’t take forever.
        Our story started with a simple frustration—a long line, a busy morning,
        and a cold cup of coffee that took far too long to make. That day
        sparked an idea: what if a coffee shop could serve exceptional coffee
        fast—without ever cutting corners?
        <br />
        <br />
        From that moment, Indigo Coffee Co. was born. We set out to perfect a
        process that blends speed, consistency, and craftsmanship in every cup.
        Our baristas are trained not just to move quickly, but to move smartly,
        turning efficiency into an art form. Each espresso shot is timed to
        perfection, each pour precise, and each drink delivered before you can
        check your email twice.
        <br />
        <br />
        Whether you’re grabbing your morning fuel or unwinding in the afternoon,
        Indigo Coffee Co. is where quick meets quality—because your time
        deserves great coffee, made fast.
      </p>
      <h3 className="font-light text-[30px] text-center my-12">Have Questions? <span className="font-semibold text-[#560591]">Contact Us</span></h3>
      <img src={logo} alt="" className="w-[150px] h-[100px] mr-auto ml-auto" />
    </div>
  );
};

export default AboutUs;
