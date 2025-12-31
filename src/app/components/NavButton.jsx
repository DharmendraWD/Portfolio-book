import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const NavButton = ({ direction, onClick, disabled }) => {
  const isNext = direction === 'next';
  
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={(e) => {
        e.stopPropagation(); // Prevents accidental page flips from bubbling up
        onClick();
      }}
      disabled={disabled}
      className={`
        flex items-center justify-center
        w-10 h-10 rounded-full 
        transition-all duration-300
        ${disabled 
          ? 'opacity-20 cursor-not-allowed' 
          : 'bg-sky-50 text-sky-600 hover:bg-sky-500 hover:text-white shadow-sm hover:shadow-sky-200'}
      `}
      aria-label={isNext ? "Next Page" : "Previous Page"}
    >
      {isNext ? (
        <ChevronRight size={22} strokeWidth={2.5} />
      ) : (
        <ChevronLeft size={22} strokeWidth={2.5} />
      )}
    </motion.button>
  );
};

export default NavButton;