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
      <h1 className="font-[Georgia] italic font-bold text-[65px] text-center mt-8">
        Contact
      </h1>
      <div className="flex flex-col">
          <form onSubmit={handleSubmit} className="flex flex-col items-center">
            <div className="flex flex-col flex-wrap w-[50%] mx-auto bg-[#560591] rounded-md gap-6 font-semibold text-[22px] px-2 py-4">
                <div className="flex flex-row w-full">
                    <input
                      type="text"
                      name="firstName"
                      placeholder="First Name"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="w-1/2 mx-2 bg-white rounded-sm pl-2 text-black"
                    />
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      className="w-1/2 mx-2 bg-white rounded-sm pl-2 text-black"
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
            <button type="submit" className="mt-6 bg-black font-bold text-[22px] text-white py-2 px-6 rounded-md mr-auto ml-auto">Send</button>
          </form>
      </div>
    </div>
  );
};

export default Contact;
