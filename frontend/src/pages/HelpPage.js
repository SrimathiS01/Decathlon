// import React from 'react';

// const HelpPage = () => {
//   return (
//     <div style={{ maxWidth: '900px', margin: '32px auto', padding: '0 16px' }}>
//       <h2>Help & FAQs</h2>
//       <h4 style={{ marginTop: 12 }}>How do I track my order?</h4>
//       <p>Go to Orders, select your order, and view the latest status.</p>
//       <h4 style={{ marginTop: 12 }}>What is your return policy?</h4>
//       <p>Returns accepted within 14 days for unused products in original packaging.</p>
//       <h4 style={{ marginTop: 12 }}>How do I contact support?</h4>
//       <p>See our Contact page for email and phone details.</p>
//     </div>
//   );
// };

// export default HelpPage;


import React, { useState } from "react";
import { Search, ChevronDown, ChevronUp, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "How do I track my order?",
    answer:
      "Go to the Orders section, select your order, and view the latest status anytime."
  },
  {
    question: "What is your return policy?",
    answer:
      "We accept returns within 14 days for unused products in original packaging."
  },
  {
    question: "How do I contact support?",
    answer:
      "Check our Contact page for email and phone details. Our team is always ready to help!"
  },
  {
    question: "Do you ship internationally?",
    answer:
      "Yes! We deliver to multiple countries with reliable shipping partners."
  },
  {
    question: "What payment methods are available?",
    answer:
      "We support credit/debit cards, UPI, wallets, and cash on delivery in select regions."
  }
];

const HelpPage = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [search, setSearch] = useState("");

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const filteredFaqs = faqs.filter((faq) =>
    faq.question.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-400 text-white py-16 px-6 text-center shadow-lg">
        <h2 className="text-4xl font-bold">❓ Help & FAQs</h2>
        <p className="mt-3 text-lg opacity-90">
          Find quick answers to your questions or reach out for support.
        </p>

        {/* Search Bar */}
        <div className="mt-6 max-w-xl mx-auto flex items-center bg-white rounded-full shadow-md px-4 py-2">
          <Search className="text-gray-500 w-5 h-5" />
          <input
            type="text"
            placeholder="Search your question..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="ml-3 flex-1 outline-none text-gray-700"
          />
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-3xl mx-auto px-6 py-12 space-y-4">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-xl p-6 cursor-pointer hover:shadow-xl transition"
              onClick={() => toggleFAQ(index)}
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <HelpCircle className="text-blue-600 w-6 h-6" />
                  <h4 className="font-semibold text-gray-800">
                    {faq.question}
                  </h4>
                </div>
                {openIndex === index ? (
                  <ChevronUp className="text-blue-600 w-6 h-6" />
                ) : (
                  <ChevronDown className="text-blue-600 w-6 h-6" />
                )}
              </div>
              {openIndex === index && (
                <p className="text-gray-600 mt-3 animate-fadeIn">
                  {faq.answer}
                </p>
              )}
            </div>
          ))
        ) : (
          <p className="text-center text-gray-600 mt-6">
            No results found. Try a different keyword.
          </p>
        )}
      </div>

      {/* Support CTA */}
      <div className="bg-blue-100 py-12 text-center">
        <h3 className="text-2xl font-semibold text-blue-800">
          Still need help?
        </h3>
        <p className="text-gray-700 mt-2">
          Our support team is just a click away.
        </p>
        <a
          href="/contact"
          className="inline-block mt-4 bg-blue-600 text-white px-6 py-3 rounded-full font-medium shadow-md hover:bg-blue-700 transition"
        >
          Contact Support
        </a>
      </div>
    </div>
  );
};

export default HelpPage;
