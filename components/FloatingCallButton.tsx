'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlinePhone, HiOutlineChatBubbleLeftRight, HiOutlineXMark } from 'react-icons/hi2';
import { FaWhatsapp, FaInstagram } from 'react-icons/fa';
import { useState } from 'react';

const FloatingCallButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  const buttons = [
    {
      icon: HiOutlinePhone,
      label: 'Telefon',
      href: 'tel:+905514175524',
      color: 'from-blue-500 to-blue-600',
      hoverColor: 'hover:shadow-blue-500/50',
    },
    {
      icon: FaWhatsapp,
      label: 'WhatsApp',
      href: 'https://wa.me/905514175524',
      color: 'from-green-500 to-green-600',
      hoverColor: 'hover:shadow-green-500/50',
    },
    {
      icon: FaInstagram,
      label: 'Instagram',
      href: 'https://www.instagram.com/cemreklima35',
      color: 'from-pink-500 to-purple-600',
      hoverColor: 'hover:shadow-pink-500/50',
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Action Buttons */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-24 right-0 flex flex-col gap-4 mb-2"
          >
            {buttons.map((button, index) => {
              const IconComponent = button.icon;
              return (
                <motion.a
                  key={button.label}
                  href={button.href}
                  target={button.label === 'WhatsApp' || button.label === 'Instagram' ? '_blank' : undefined}
                  rel={button.label === 'WhatsApp' || button.label === 'Instagram' ? 'noopener noreferrer' : undefined}
                  initial={{ scale: 0, x: 20, opacity: 0 }}
                  animate={{ scale: 1, x: 0, opacity: 1 }}
                  exit={{ scale: 0, x: 20, opacity: 0 }}
                  transition={{ delay: index * 0.1, type: 'spring', stiffness: 260, damping: 20 }}
                  whileHover={{ scale: 1.1, x: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="group relative"
                >
                  {/* Label */}
                  <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-primary-900 text-white px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <div className="text-sm font-semibold">{button.label}</div>
                    <div className="absolute top-1/2 -translate-y-1/2 -right-1.5 w-3 h-3 bg-primary-900 rotate-45" />
                  </div>

                  {/* Button */}
                  <div className={`w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br ${button.color} rounded-full shadow-xl ${button.hoverColor} transition-shadow flex items-center justify-center`}>
                    <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${button.color} blur-lg opacity-50 group-hover:opacity-100 transition-opacity`} />
                    <IconComponent className="w-7 h-7 md:w-8 md:h-8 text-white relative z-10" />
                  </div>
                </motion.a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="relative group"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1, rotate: isOpen ? 90 : 0 }}
        transition={{ delay: 1, duration: 0.5, type: 'spring' }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {/* Pulsing Background Rings - Only when closed */}
        {!isOpen && (
          <div className="absolute inset-0 rounded-full">
            <motion.div
              className="absolute inset-0 bg-accent-500 rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 0, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.div
              className="absolute inset-0 bg-accent-500 rounded-full"
              animate={{
                scale: [1, 1.8, 1],
                opacity: [0.3, 0, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.5,
              }}
            />
          </div>
        )}

        {/* Main Button */}
        <div className="relative w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-accent-500 to-accent-600 rounded-full shadow-2xl flex items-center justify-center group-hover:shadow-accent-500/50 transition-all">
          {/* Glow Effect */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent-400 to-accent-600 blur-xl opacity-60 group-hover:opacity-100 transition-opacity" />
          
          {/* Icon */}
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="relative z-10"
          >
            {isOpen ? (
              <HiOutlineXMark className="w-8 h-8 md:w-10 md:h-10 text-white" />
            ) : (
              <HiOutlineChatBubbleLeftRight className="w-8 h-8 md:w-10 md:h-10 text-white" />
            )}
          </motion.div>
        </div>

        {/* Badge - Only when closed */}
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg"
          >
            3
          </motion.div>
        )}
      </motion.button>
    </div>
  );
};

export default FloatingCallButton;

