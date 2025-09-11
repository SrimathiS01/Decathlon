import React from "react";
import { Mail, Phone, Clock, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const ContactPage = () => {
  return (
    <div className="font-sans text-gray-800">
      {/* Hero Banner */}
      <div
        className="relative h-80 flex items-center justify-center text-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600962815726-457c5d7d7d4c?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>
        <div className="relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl font-bold"
          >
            📩 Contact Sports World
          </motion.h1>
          <p className="mt-4 text-gray-200 max-w-2xl mx-auto text-lg">
            Have questions or need help? We’d love to hear from you.
          </p>
        </div>
      </div><br/><br/>

      {/* Info Cards */}
      <div className="max-w-6xl mx-auto px-6 -mt-16 relative z-20">
        <div className="grid md:grid-cols-4 gap-6">
          {[
            {
              icon: <Mail className="w-10 h-10 text-blue-500" />,
              title: "Email",
              text: "support@sportsworld.com",
            },
            {
              icon: <Phone className="w-10 h-10 text-green-500" />,
              title: "Phone",
              text: "+91 90000 00123",
            },
            {
              icon: <Clock className="w-10 h-10 text-orange-500" />,
              title: "Working Hours",
              text: "Mon–Sat, 9:00 AM – 6:00 PM",
            },
            {
              icon: <MapPin className="w-10 h-10 text-red-500" />,
              title: "Location",
              text: "Decathlon, Tirupur, Tamil Nadu",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="bg-white shadow-xl rounded-2xl p-6 flex flex-col items-center hover:shadow-2xl transition border-t-4 border-transparent hover:border-blue-500"
            >
              {item.icon}
              <h3 className="font-semibold text-lg mt-3">{item.title}</h3>
              <p className="text-gray-600 mt-2 text-center">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Contact Form & Map */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-6 py-16 items-center">
        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-blue-50 to-blue-100 p-10 rounded-3xl shadow-lg"
        ><br/>
          <h2 className="text-3xl font-bold text-blue-700 text-center">
            💌 Send Us a Message
          </h2>
          <p className="text-center text-gray-600 mt-2">
            Fill out the form and our team will get back to you soon.
          </p><br/>
          <form className="mt-8 grid gap-6">
            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Your Name"
                className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-400 outline-none shadow-sm hover:shadow-md transition"
              /><br/>
              <input
                type="email"
                placeholder="Your Email"
                className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-400 outline-none shadow-sm hover:shadow-md transition"
              />
            </div><br/>
            <textarea
              rows="5"
              placeholder="Your Message"
              className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-400 outline-none shadow-sm hover:shadow-md transition"
            ></textarea><br/>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg hover:shadow-xl transition font-semibold shadow-md"
            >
              Send Message 🚀
            </motion.button>
          </form>
        </motion.div>

      </div>
    </div>
  );
};

export default ContactPage;
