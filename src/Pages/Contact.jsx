import React, { useState } from "react";
//css import
import "../index.css";
//component import
import Header from "../Components/Header";
//helper import
import useMetaTagHelper from "../Helper/useMetaTagHelper";

const Contact = () => {
  useMetaTagHelper(
    "Contact",
    "Get in touch with Indigo Coffee Co. for questions, orders, or feedback. We're here to serve you quality coffee."
  );

  //initialize formData
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    message: "",
  });

  //get form data
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  //log data in console and clear the fields
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      message: "",
    });
  };

  return (
    <div>
      <header>
        <Header />
      </header>
      <main>
        <h1 className="font-[Georgia] italic font-bold text-[65px] 2xl:text-[5vw] text-center">
          Contact
        </h1>
        <div className="flex flex-col">
          <form onSubmit={handleSubmit} className="flex flex-col items-center">
            <div className="flex flex-col flex-wrap justify-evenly w-[90%] sm:w-[70%] lg:w-[50%] xl:w-[60%] xl:h-[34vw] mx-auto bg-[#560591] rounded-md gap-6 xl:gap-2 font-light text-[16px] sm:text-[20px] xl:text-[1.5vw] px-2 xl:px-4 py-4 xl:py-0">
              <div className="flex flex-row flex-wrap w-full sm:justify-between">
                <div className="flex flex-col flex-nowrap w-full sm:w-[45%] 2xl:w-[48%]">
                  <label
                    htmlFor="firstName"
                    className="mb-1 ml-2 text-white font-semibold"
                  >
                    First Name *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="mx-2 bg-white rounded-sm pl-2 text-black"
                  />
                </div>
                <div className="flex flex-col flex-nowrap w-full sm:w-[45%] 2xl:w-[48%] mr-4 mt-4 sm:mt-0">
                  <label
                    htmlFor="lastName"
                    className="mb-1 ml-2 text-white font-semibold"
                  >
                    Last Name *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="w-full mx-2 bg-white rounded-sm pl-2 text-black"
                  />
                </div>
              </div>
              <div className="flex flex-col flex-nowrap">
                <label
                  htmlFor="email"
                  className="mb-1 ml-2 text-white font-semibold"
                >
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="mx-2 bg-white rounded-sm pl-2 text-black"
                />
              </div>
              <div className="flex flex-col flex-nowrap">
                <label
                  htmlFor="phoneNumber"
                  className="mb-1 ml-2 text-white font-semibold"
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phoneNumber"
                  name="phoneNumber"
                  placeholder="Phone Number"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  className="mx-2 bg-white rounded-sm pl-2 text-black"
                />
              </div>
              <div className="flex flex-col flex-nowrap">
                <label
                  htmlFor="message"
                  className="mb-1 ml-2 text-white font-semibold"
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Write your message here."
                  value={formData.message}
                  onChange={handleChange}
                  maxLength={250}
                  required
                  rows={4}
                  className="mx-2 bg-white rounded-sm pl-2 text-black"
                ></textarea>
              </div>
            </div>
            <button
              type="submit"
              className="mt-6 bg-black font-bold text-[19px] sm:text-[22px] xl:text-[1.6vw] text-white py-2 px-6 rounded-md mr-auto mb-12 ml-auto focus focus:outline focus:outline-4 focus:outline-offset-2 focus:outline-[#560591] hover:bg-[#2E46E0]"
            >
              Send
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Contact;
