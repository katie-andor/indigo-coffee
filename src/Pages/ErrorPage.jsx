import React from "react";
import "../index.css";

const ErrorPage = () => {
  return (
    <div className="text-center">
      <h1 className="font-bold text-[85px]">
        Error
        <span className="text-[#560591]"> 404</span>
      </h1>
      <p className="text-[25px]">The page you are looking for does not exist.</p>
    </div>
  );
};

export default ErrorPage;
