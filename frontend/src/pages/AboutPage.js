// 

import React from "react";
import { motion } from "framer-motion";
import { Trophy, Users, Target, ShoppingBag } from "lucide-react";

const AboutPage = () => {
  return (
    <div className="font-sans bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <div
        className="relative h-96 flex items-center justify-center text-white"
        style={{
          backgroundImage:
            "",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <motion.h1
          className="relative text-4xl md:text-6xl font-bold text-center"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          About Our Sports Shop
        </motion.h1>
      </div>

      {/* About Content */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <motion.h2
          className="text-3xl font-bold text-center mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Who We Are
        </motion.h2>
        <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-12">
          Welcome to <span className="font-semibold text-blue-600">SportX</span>,
          your one-stop destination for high-quality sports gear and apparel.
          From professional athletes to fitness enthusiasts, we are committed to
          empowering every journey with top-notch equipment, style, and passion
          for the game.
        </p>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: <Trophy className="w-12 h-12 text-yellow-500" />,
              title: "Quality Gear",
              desc: "Only the best sports equipment from trusted brands worldwide.",
            },
            {
              icon: <Users className="w-12 h-12 text-green-500" />,
              title: "Community First",
              desc: "We believe in building a strong sports community and culture.",
            },
            {
              icon: <Target className="w-12 h-12 text-red-500" />,
              title: "Our Mission",
              desc: "To motivate and inspire every athlete to achieve their goals.",
            },
            {
              icon: <ShoppingBag className="w-12 h-12 text-blue-500" />,
              title: "Easy Shopping",
              desc: "Smooth, fast, and enjoyable shopping experience.",
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              className="bg-white p-6 rounded-2xl shadow-lg text-center hover:shadow-xl transition"
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Vision Section */}
      <div className="bg-blue-600 text-white py-16 px-6">
        <motion.h2
          className="text-3xl font-bold text-center mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Our Vision
        </motion.h2>
        <p className="text-lg text-center max-w-4xl mx-auto">
          At SportX, we dream of a world where sports bring people together,
          inspire greatness, and promote a healthy lifestyle. Whether it’s on
          the field, in the gym, or in daily life – we’re here to fuel your
          passion.
        </p>
      </div>
    </div>
  );
};

export default AboutPage;
