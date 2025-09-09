// import React from 'react';

// const ContactPage = () => {
//   return (
//     <div style={{ maxWidth: '900px', margin: '32px auto', padding: '0 16px' }}>
//       <h2>Contact Us</h2>
//       <p style={{ marginTop: 8 }}>We’d love to hear from you. Reach us using the info below:</p>
//       <ul style={{ lineHeight: 1.8 }}>
//         <li>Email: support@sportsworld.example</li>
//         <li>Phone: +91 90000 00000</li>
//         <li>Hours: Mon–Sat, 9:00 AM – 6:00 PM</li>
//       </ul>
//     </div>
//   );
// };

// export default ContactPage;

import React from "react";
import { Mail, Phone, Clock } from "lucide-react";

const ContactPage = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-center text-blue-700">📩 Contact Us</h2>
      <p className="text-center text-gray-600 mt-3">
        We’d love to hear from you! Get in touch with us using the info below.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mt-10">
        {/* Email */}
        <div className="bg-white shadow-lg rounded-2xl p-6 flex flex-col items-center hover:shadow-2xl transition">
          <Mail className="w-10 h-10 text-blue-500 mb-4" />
          <h3 className="font-semibold text-lg">Email</h3>
          <p className="text-gray-600 mt-2">support@sportsworld.com</p>
        </div>

        {/* Phone */}
        <div className="bg-white shadow-lg rounded-2xl p-6 flex flex-col items-center hover:shadow-2xl transition">
          <Phone className="w-10 h-10 text-green-500 mb-4" />
          <h3 className="font-semibold text-lg">Phone</h3>
          <p className="text-gray-600 mt-2">+91 90000 00123</p>
        </div>

        {/* Hours */}
        <div className="bg-white shadow-lg rounded-2xl p-6 flex flex-col items-center hover:shadow-2xl transition">
          <Clock className="w-10 h-10 text-orange-500 mb-4" />
          <h3 className="font-semibold text-lg">Working Hours</h3>
          <p className="text-gray-600 mt-2">Mon–Sat, 9:00 AM – 6:00 PM</p>
        </div>
      </div>

      {/* Extra: Contact Form */}
      <div className="bg-gray-50 mt-12 p-8 rounded-2xl shadow-md">
        <h3 className="text-2xl font-semibold text-center text-gray-800">Send Us a Message</h3>
        <form className="mt-6 grid gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-400 outline-none"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-400 outline-none"
          />
          <textarea
            rows="4"
            placeholder="Your Message"
            className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-400 outline-none"
          ></textarea>
          <button
            type="submit"
            className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;

