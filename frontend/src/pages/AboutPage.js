import React from "react";
import { motion } from "framer-motion";
import { Users, Award, ShoppingBag, Heart } from "lucide-react";

const AboutPage = () => {
  return (
    <div className="font-sans text-gray-800">
      {/* Hero Section */}
      <div
        className="relative h-96 flex items-center justify-center text-center text-white"
      
      >
        <div className="absolute inset-0 bg-black/50 rounded-b-3xl"></div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10"
        >
          <h1 className="text-4xl md:text-5xl font-bold">
            🏅 Welcome to Sports World
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-200">
            Your trusted destination for sportswear, footwear, and gear that
            inspire every athlete — from beginners to champions.<br />
          </p><br /><br />
        </motion.div>
      </div>
            {/* Mission Section */}
      <div className="max-w-4xl mx-auto px-6 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-3xl font-bold text-blue-700">🌍 Our Mission</h2>
          <p className="mt-4 text-gray-700 leading-relaxed">
            At Sports World, our mission is to make sports accessible to
            everyone. Whether you’re chasing fitness goals, competing
            professionally, or simply enjoying the game, we’re here to
            empower you with world-class gear and support.
          </p><br />
        </motion.div>
      </div>


        

      {/* Stats Section */}
      <div className="bg-blue-600 py-12 text-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 text-center">
          <div>
            <Users className="mx-auto mb-3" size={40} />
            <h3 className="text-2xl font-bold">10K+</h3>
            <p>Happy Customers</p>
          </div><br />
          <div>
            <Award className="mx-auto mb-3" size={40} />
            <h3 className="text-2xl font-bold">50+</h3>
            <p>Top Brands</p>
          </div><br />
          <div>
            <ShoppingBag className="mx-auto mb-3" size={40} />
            <h3 className="text-2xl font-bold">500+</h3>
            <p>Products</p>
          </div><br />
          <div>
            <Heart className="mx-auto mb-3" size={40} />
            <h3 className="text-2xl font-bold">100%</h3>
            <p>Customer Satisfaction</p>
          </div><br />
        </div><br />
      </div>



      {/* Sports Gallery Section */}
      <div className="max-w-6xl mx-auto px-6 pb-16">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-10">
          📸 Sports Gallery
        </h2>
        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6">
          <motion.img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9nvnGvvO7OOq5JZvowl-ykgqV2p1nt3Pxkw&s"
            alt="Team spirit"
            className="rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
            whileHover={{ scale: 1.05 }}
          />
          <motion.img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVfrDYdctlJzihVkDXBr5724EyjtbKys0lRQ&s"
            alt="Running shoes"
            className="rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
            whileHover={{ scale: 1.05 }}
          />
          <motion.img
            src="data:image/jpeg;base64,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"
            alt="Gym training"
            className="rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
            whileHover={{ scale: 1.05 }}
          />
          <motion.img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8XEyFBulgqjOVP72_qaGFtVA5rEcitt46ng&s"
            alt="Football match"
            className="rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
            whileHover={{ scale: 1.05 }}
          />
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
