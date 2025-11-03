"use client";

import { motion } from "framer-motion";

interface PackageCardProps {
  name: string;
  price: string;
  features: string[];
}

const PackageCard = ({ name, price, features }: PackageCardProps) => {
  return (
    <motion.div
      className="relative p-8 bg-gray-800 rounded-lg shadow-lg overflow-hidden"
      whileHover={{ scale: 1.05, boxShadow: "0px 0px 30px rgba(107, 60, 246, 0.5)" }}
    >
      <div className="relative z-10">
        <h3 className="text-2xl font-bold text-white">{name}</h3>
        <p className="mt-4 text-4xl font-bold text-white">{price}</p>
        <ul className="mt-6 space-y-4">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center">
              <svg
                className="w-6 h-6 text-secondary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span className="ml-3 text-gray-300">{feature}</span>
            </li>
          ))}
        </ul>
        <motion.button
          className="w-full mt-8 py-3 bg-primary text-white font-semibold rounded-lg"
          whileHover={{ scale: 1.1 }}
        >
          Seç
        </motion.button>
      </div>
    </motion.div>
  );
};

export default PackageCard;
