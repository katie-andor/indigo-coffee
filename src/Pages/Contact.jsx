import React, { useState } from "react";
import "../index.css";
import Header from "../Components/Header";

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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
      <Header />
      <h1 className="font-[Georgia] italic font-bold text-[65px] 2xl:text-[5vw] text-center mt-8">
        Contact
      </h1>
      <div className="flex flex-col">
          <form onSubmit={handleSubmit} className="flex flex-col items-center">
            <div className="flex flex-col flex-wrap justify-evenly w-[90%] sm:w-[70%] lg:w-[50%] xl:w-[60%] xl:h-[25vw] mx-auto bg-[#560591] rounded-md gap-6 font-light text-[16px] sm:text-[20px] xl:text-[1.5vw] px-2 py-4">
                <div className="flex flex-row flex-wrap w-full sm:justify-between">
                    <input
                      type="text"
                      name="firstName"
                      placeholder="First Name"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="w-full sm:w-[45%] 2xl:w-[48%] mx-2 bg-white rounded-sm pl-2 text-black"
                    />
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      className="w-full mt-6 sm:mt-0 sm:w-[45%] 2xl:w-[48%] mx-2 bg-white rounded-sm pl-2 text-black"
                    />
                </div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="mx-2 bg-white rounded-sm pl-2 text-black"
                />
                <input
                  type="tel"
                  name="phoneNumber"
                  placeholder="Phone Number"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  className="mx-2 bg-white rounded-sm pl-2 text-black"
                />
                <textarea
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
            <button type="submit" className="mt-6 bg-black font-bold text-[19px] sm:text-[22px] xl:text-[1.6vw] text-white py-2 px-6 rounded-md mr-auto ml-auto">Send</button>
          </form>
      </div>
    </div>
  );
};

export default Contact;
