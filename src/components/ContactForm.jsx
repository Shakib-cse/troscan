"use client";

import { useState } from "react";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  // Check if all fields are filled
  const isFormValid = Object.values(formData).every(
    (value) => value.trim() !== ""
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    setIsSubmitted(true);
  };

  return (
    <form className="w-full p-8" onSubmit={handleSubmit}>
      {/* First & Last Name */}
      <div className="flex gap-4 mb-3">
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={formData.firstName}
          onChange={handleChange}
          className="w-full border border-[#e4d0cb] rounded-md p-3 focus:border-amber-900 transition-colors duration-500 outline-none"
          required
        />
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={handleChange}
          className="w-full border border-[#e4d0cb] rounded-md p-3 focus:border-amber-900 transition-colors duration-500 outline-none"
          required
        />
      </div>

      {/* Email */}
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        className="w-full border border-[#e4d0cb] rounded-md p-3 mb-3 focus:border-amber-900 transition-colors duration-500 outline-none"
        required
      />

      {/* Phone */}
      <input
        type="tel"
        name="phone"
        placeholder="Phone"
        value={formData.phone}
        onChange={handleChange}
        className="w-full border border-[#e4d0cb] rounded-md p-3 mb-3 focus:border-amber-900 transition-colors duration-500 outline-none"
        required
      />

      {/* Message */}
      <textarea
        name="message"
        placeholder="Message"
        rows={5}
        value={formData.message}
        onChange={handleChange}
        className="w-full border border-[#e4d0cb] rounded-md p-3 mb-3 focus:border-amber-900 transition-colors duration-500 outline-none"
        required
      />

      <button
        type="submit"
        disabled={isSubmitted}
        className={`w-full font-semibold px-4 py-3 rounded-md transition-colors duration-300 ${
          isFormValid
            ? "bg-[#8d493a] text-[#f8ede3] hover:bg-[#b85842] cursor-pointer"
            : "bg-[#c2998b] text-[#f8ede3]"
        }
        ${
          isSubmitted &&
          "bg-[#f8cbc5] text-red-500 hover:bg-[#f8cbc5] !cursor-auto"
        }
        `}
      >
        {isSubmitted ? "Something Went Wrong" : "Submit"}
      </button>
    </form>
  );
};

export default ContactForm;
