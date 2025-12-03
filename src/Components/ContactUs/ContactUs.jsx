import React, { useState } from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { TbMoodKid } from "react-icons/tb";
import { FaLocationDot } from "react-icons/fa6";
import Swal from "sweetalert2";
function ContactUs() {
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    message: "",
  });

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault();

    const { email, name, message } = formData;

    // Validation
    if (!email || !name || !message) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "All fields are required!",
      });
      return;
    }

    // Success Alert
    Swal.fire({
      icon: "success",
      title: "Thank you!",
      text: "Your message has been submitted successfully!",
    });

    // Clear Form
    setFormData({
      email: "",
      name: "",
      message: "",
    });
  };

  return (
    <div>
      <div className="w-12/12 mx-auto ">
        <div className="w-11/12 mx-auto mt-16">
          {/* Top Form Section */}
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold ">Contact Us</h2>
            <p className="mt-2">
              Any questions or remarks? Just write us a message!
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="w-11/12 md:w-8/12 mx-auto bg-white p-6 rounded-xl shadow-md"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Email */}
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full mt-1 p-3 rounded-full bg-gray-100 outline-none placeholder-gray-700 focus:ring-2 focus:ring-primary"
                  placeholder="Enter a valid email address"
                  required
                />
              </div>

              {/* Name */}
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full mt-1 p-3 rounded-full bg-gray-100 outline-none placeholder-gray-700 focus:ring-2 focus:ring-primary"
                  placeholder="Enter your name"
                  required
                />
              </div>
            </div>

            {/* Message */}
            <div className="py-2">
              <label className="text-sm font-medium text-gray-700">
                Questions or remarks
              </label>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="3"
                className="w-full mt-1 p-4 rounded-xl bg-gray-100 outline-none placeholder-gray-700 focus:ring-2 focus:ring-primary"
                placeholder="Enter your questions or remarks"
                required
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full mt-6 py-3 rounded-full bg-primary text-white font-semibold hover:opacity-90 transition"
            >
              SUBMIT
            </button>
          </form>
        </div>
        {/* Bottom Info Section */}
        <div className="w-full bg-gray-100 mt-16 -mb-16 py-12">
          <div className="w-12/12 mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            {/* About */}
            <div>
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto text-3xl">
                <TbMoodKid />
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-900">ABOUT</h3>
              <p className="text-gray-600 mt-2">Toy Topia</p>
            </div>

            {/* Phone */}
            <div>
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto text-3xl">
                <FaPhoneAlt />
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-900">PHONE</h3>
              <p className="text-gray-600 mt-2">+880 1650-053800</p>
            </div>

            {/* Location */}
            <div>
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto text-3xl">
                <FaLocationDot />
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-900">
                OUR OFFICE LOCATION
              </h3>
              <p className="text-gray-600 mt-2">Remote Online Shop</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactUs;
