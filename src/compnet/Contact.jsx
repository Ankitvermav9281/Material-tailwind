import React, { useState } from "react";
import { IoCall } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
import { HiTicket } from "react-icons/hi2";
import useDarkMode from "../hooks/useDarkMode";

const Contact = () => {
  const [selected, setSelected] = useState("Design");
  const options = ["Design", "Development", "Support", "Other"];
  const [dark, setDark] = useDarkMode();

  // Form state
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // Error state
  const [firstNameError, setFirstNameError] = useState("");
  const [lastNameError, setLastNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [messageError, setMessageError] = useState("");

  // Validation regex
  const namePattern = /^[A-Za-z]{2,}$/;
  const emailPattern = /^[a-z0-9]+@gmail\.com$/;
  const messagePattern = /^[\w\s.,!?'"()-0-9]{10,500}$/; // 10-500 characters

  // Reset form
  const resetForm = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setMessage("");
    setSelected("Design");
    setFirstNameError("");
    setLastNameError("");
    setEmailError("");
    setMessageError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let valid = true;

    if (!namePattern.test(firstName)) {
      setFirstNameError("Invalid First Name");
      valid = false;
    } else setFirstNameError("");

    if (!namePattern.test(lastName)) {
      setLastNameError("Invalid Last Name");
      valid = false;
    } else setLastNameError("");

    if (!emailPattern.test(email)) {
      setEmailError("Invalid Email (must be @gmail.com)");
      valid = false;
    } else setEmailError("");

    if (!messagePattern.test(message)) {
      setMessageError("Message must be 10-500 characters");
      valid = false;
    } else setMessageError("");

    if (valid) {
      alert("Form submitted successfully!");
      resetForm();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center py-10 px-4 sm:px-6 lg:px-12 bg-white text-black dark:bg-gray-900 dark:text-white shadow-2xl">
      {/* Heading */}
      <div className="text-center max-w-2xl mb-10 px-2">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
          Contact Us
        </h1>
        <p className="mt-3 text-sm sm:text-base md:text-lg">
          Ready to get started? Feel free to reach out through the contact form,
          and let's embark on a journey of innovation and success.
        </p>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full rounded-xl bg-neutral-200 p-4 sm:p-6 lg:p-10">
        {/* Contact Info */}
        <div className="bg-white dark:bg-gray-900 text-black dark:text-white p-6 sm:p-8 md:p-10 rounded-xl shadow-md">
          <h3 className="text-xl sm:text-2xl font-semibold mb-3">
            Contact Information
          </h3>
          <p className="mb-6 text-sm sm:text-base md:text-lg">
            Fill up the form and our Team will get back to you within 24 hours.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <IoCall className="text-xl sm:text-2xl" />
              <span className="text-sm sm:text-base md:text-lg">+1 (424) 535 3523</span>
            </div>
            <div className="flex items-center gap-3">
              <MdEmail className="text-xl sm:text-2xl" />
              <span className="text-sm sm:text-base md:text-lg">hello@mail.com</span>
            </div>
            <div className="flex items-center gap-3">
              <HiTicket className="text-xl sm:text-2xl" />
              <span className="text-sm sm:text-base md:text-lg">Open Support Ticket</span>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-900 text-black dark:text-white shadow-md rounded-xl p-4 sm:p-6 space-y-4">
          {/* Name Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="firstname" className="block text-sm font-medium">
                First Name
              </label>
              <input
                type="text"
                id="firstname"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="eg. Lucas"
                className={`mt-2 p-2 w-full border-b-2 ${firstNameError ? "border-red-500" : "border-gray-300 dark:border-gray-600"} bg-white dark:bg-gray-900 text-black dark:text-white focus:border-black outline-none`}
                required
              />
              {firstNameError && <p className="text-xs mt-1 text-red-500">{firstNameError}</p>}
            </div>
            <div>
              <label htmlFor="lastname" className="block text-sm font-medium">
                Last Name
              </label>
              <input
                type="text"
                id="lastname"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="eg. Jones"
                className={`mt-2 p-2 w-full border-b-2 ${lastNameError ? "border-red-500" : "border-gray-300 dark:border-gray-600"} bg-white dark:bg-gray-900 text-black dark:text-white focus:border-black outline-none`}
                required
              />
              {lastNameError && <p className="text-xs mt-1 text-red-500">{lastNameError}</p>}
            </div>
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="eg. lucas@gmail.com"
              className={`mt-2 p-2 w-full border-b-2 ${emailError ? "border-red-500" : "border-gray-300 dark:border-gray-600"} bg-white dark:bg-gray-900 text-black dark:text-white focus:border-black outline-none`}
              required
            />
            {emailError && <p className="text-xs mt-1 text-red-500">{emailError}</p>}
          </div>

          {/* Interest Radio */}
          <div>
            <label className="block mb-2 font-medium">What are you interested in?</label>
            <div className="flex flex-wrap gap-4">
              {options.map((option) => (
                <label key={option} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="interest"
                    value={option}
                    checked={selected === option}
                    onChange={() => setSelected(option)}
                    className="hidden peer"
                  />
                  <span className={`w-4 h-4 border-2 rounded-full flex items-center justify-center
                    ${selected === option ? "border-blue-600 bg-blue-600" : "border-gray-400 dark:border-gray-600 bg-white dark:bg-gray-900"}`}>
                    {selected === option && <span className="w-2 h-2 bg-white rounded-full"></span>}
                  </span>
                  <span className="text-sm sm:text-base">{option}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className="block text-sm font-medium">
              Message
            </label>
            <textarea
              id="message"
              rows="4"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message here..."
              className={`mt-2 p-2 border-b-2 w-full ${messageError ? "border-red-500" : "border-gray-300 dark:border-gray-600"} bg-white dark:bg-gray-900 text-black dark:text-white focus:border-black outline-none`}
              required
            ></textarea>
            {messageError && <p className="text-xs mt-1 text-red-500">{messageError}</p>}
          </div>

          {/* Submit Button */}
          <div className="flex justify-center sm:justify-end">
            <button
              type="submit"
              className="w-full sm:w-auto bg-white dark:bg-gray-900 text-black dark:text-white py-2 px-6 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition text-sm sm:text-base"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;
