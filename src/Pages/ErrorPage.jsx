import React from "react";
import { Link } from "react-router-dom";
//css import
import "../index.css";

//error page is only used when running locally, otherwise Netlify uses _registers to send wrong urls back to homepage

const ErrorPage = () => {
  return (
    <div className="text-center">
      <h1 className="font-bold text-[65px] md:text-[85px] 2xl:text-[6.2vw]">
        Error
        <span className="text-[#560591]"> 404</span>
      </h1>
      <p className="text-[20px] md:text-[25px] 2xl:text-[2.1vw] mx-2">
        The page you are looking for does not exist.
      </p>
      <Link to="/">
        <button className="mt-6 bg-black font-bold text-[19px] sm:text-[22px] xl:text-[1.6vw] text-white py-2 px-6 rounded-md mr-auto ml-auto">
          Back to Home
        </button>
      </Link>
    </div>
  );
};

export default ErrorPage;
