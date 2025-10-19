'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  HiOutlineFire, 
  HiOutlineBuildingOffice2, 
  HiOutlineWrenchScrewdriver, 
  HiOutlineHomeModern 
} from 'react-icons/hi2';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  index?: number;
  link?: string;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  HiOutlineFire,
  HiOutlineBuildingOffice2,
  HiOutlineWrenchScrewdriver,
  HiOutlineHomeModern,
};

const ServiceCard = ({ title, description, icon, index = 0, link }: ServiceCardProps) => {
  const IconComponent = iconMap[icon] || HiOutlineFire;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden group"
    >
      {/* Gradient Border on Hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-accent-500 to-accent-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" 
           style={{ padding: '2px', borderRadius: '1rem' }}>
        <div className="bg-white rounded-2xl h-full w-full" />
      </div>

      {/* Shimmer Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="shimmer absolute inset-0" />
      </div>

      <div className="relative p-8">
        {/* Icon with Glow */}
        <motion.div 
          className="relative w-20 h-20 mb-6"
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-accent-500 to-accent-600 rounded-xl blur-lg opacity-50 group-hover:opacity-100 transition-opacity" />
          <div className="relative w-full h-full bg-gradient-to-br from-accent-500 to-accent-600 rounded-xl flex items-center justify-center">
            <IconComponent className="w-10 h-10 text-white" />
          </div>
        </motion.div>

        <h3 className="text-2xl font-bold text-primary-900 mb-4 group-hover:text-accent-600 transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 mb-6 leading-relaxed">{description}</p>

        {link && (
          <Link
            href={link}
            className="inline-flex items-center text-accent-500 font-semibold hover:text-accent-600 transition-colors group/link"
          >
            Detaylı Bilgi
            <motion.svg
              className="w-5 h-5 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </motion.svg>
          </Link>
        )}

        {/* Corner Decoration */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-accent-500/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </motion.div>
  );
};

export default ServiceCard;

