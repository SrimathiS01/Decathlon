// import React from 'react';

// const AboutPage = () => {
//   return (
//     <div style={{ maxWidth: '900px', margin: '32px auto', padding: '0 16px' }}>
//       <h2>About Sports World</h2>
//       <p style={{ marginTop: 8 }}>
//         Sports World is your destination for quality sportswear, footwear, and equipment across
//         multiple disciplines. We believe great gear empowers everyone—from beginners to pros—to
//         play more, move more, and enjoy every moment.
//       </p>
//     </div>
//   );
// };

// export default AboutPage;


import React from "react";

const AboutPage = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-center text-blue-700">
        🏅 About Sports World
      </h2>
      <p className="text-center text-gray-600 mt-3 max-w-2xl mx-auto">
        Sports World is your ultimate destination for quality sportswear, 
        footwear, and equipment across multiple disciplines. We believe 
        great gear empowers everyone—from beginners to pros—to play more, 
        move more, and enjoy every moment.
      </p>

      {/* Two-column layout */}
      <div className="grid md:grid-cols-2 gap-10 mt-12 items-center">
        {/* Left side - Image */}
        <img
          src="https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=900&q=80"
          alt="Sports equipment"
          className="rounded-2xl shadow-lg"
        />

        {/* Right side - Highlights */}
        <div className="space-y-6">
          <h3 className="text-2xl font-semibold text-gray-800">
            Why Choose Us?
          </h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <span className="text-green-600 text-xl">✔</span>
              <p className="text-gray-700">
                Wide range of sports products – from running shoes to cricket bats.
              </p>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 text-xl">✔</span>
              <p className="text-gray-700">
                Affordable prices without compromising on quality.
              </p>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 text-xl">✔</span>
              <p className="text-gray-700">
                Trusted by athletes, fitness enthusiasts, and sports lovers.
              </p>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-green-600 text-xl">✔</span>
              <p className="text-gray-700">
                Customer-first approach with reliable support.
              </p>
            </li>
          </ul>
        </div>
      </div>

      {/* Extra Section */}
      <div className="bg-blue-50 mt-16 p-8 rounded-2xl shadow-md text-center">
        <h3 className="text-2xl font-semibold text-blue-800">
          Our Mission
        </h3>
        <p className="text-gray-700 mt-3 max-w-3xl mx-auto">
          At Sports World, our mission is to inspire a healthier and more active 
          lifestyle by making sports accessible to everyone. Whether you’re 
          chasing fitness goals, competing professionally, or just having fun, 
          we’re here to equip you with the best.
        </p>
      </div>
    </div>
  );
};

export default AboutPage;
