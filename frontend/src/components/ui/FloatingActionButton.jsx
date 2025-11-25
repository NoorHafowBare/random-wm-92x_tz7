import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus, X, MessageCircle, Calculator, Phone, Mail } from "lucide-react";

const FloatingActionButton = ({ position = "bottom-right" }) => {
  const [isOpen, setIsOpen] = useState(false);

  const positions = {
    "bottom-right": "bottom-6 right-6",
    "bottom-left": "bottom-6 left-6",
    "top-right": "top-6 right-6",
    "top-left": "top-6 left-6"
  };

  const actionItems = [
    {
      icon: Calculator,
      label: "Impact Calculator",
      color: "bg-blue-500",
      action: () => {
        window.location.href = "/tools";
      }
    },
    {
      icon: MessageCircle,
      label: "Live Chat",
      color: "bg-green-500",
      action: () => {
        // Simulate chat opening
        alert("Chat feature coming soon!");
      }
    },
    {
      icon: Phone,
      label: "Call Us",
      color: "bg-purple-500",
      action: () => {
        window.location.href = "tel:+15551234567";
      }
    },
    {
      icon: Mail,
      label: "Email",
      color: "bg-orange-500",
      action: () => {
        window.location.href = "mailto:support@waste2wealth.com";
      }
    }
  ];

  const containerVariants = {
    closed: {
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1
      }
    },
    open: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    closed: {
      scale: 0,
      opacity: 0,
      y: 20,
      transition: {
        duration: 0.3
      }
    },
    open: {
      scale: 1,
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 500,
        damping: 30
      }
    }
  };

  return (
    <div className={`fixed ${positions[position]} z-50`}>
      <motion.div
        variants={containerVariants}
        initial="closed"
        animate={isOpen ? "open" : "closed"}
        className="flex flex-col-reverse items-end space-y-reverse space-y-3"
      >
        {/* Action Items */}
        <AnimatePresence>
          {isOpen && actionItems.map((item, index) => (
            <motion.div
              key={item.label}
              variants={itemVariants}
              className="flex items-center space-x-3"
            >
              {/* Label */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white text-foreground px-3 py-2 rounded-lg shadow-lg text-sm font-medium whitespace-nowrap"
              >
                {item.label}
              </motion.div>
              
              {/* Button */}
              <motion.button
                whileHover={{ 
                  scale: 1.1,
                  rotate: [0, -10, 10, 0],
                  transition: { duration: 0.3 }
                }}
                whileTap={{ scale: 0.9 }}
                onClick={item.action}
                className={`
                  w-12 h-12 ${item.color} rounded-full
                  flex items-center justify-center text-white
                  shadow-lg hover:shadow-xl transition-shadow duration-300
                `}
              >
                <item.icon className="w-6 h-6" />
              </motion.button>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Main FAB */}
        <motion.button
          whileHover={{ 
            scale: 1.1,
            boxShadow: "0 10px 30px rgba(34, 197, 94, 0.4)"
          }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(!isOpen)}
          className="
            w-16 h-16 bg-recycle-green rounded-full
            flex items-center justify-center text-white
            shadow-xl hover:shadow-2xl transition-all duration-300
            relative overflow-hidden
          "
        >
          {/* Ripple Effect */}
          <motion.div
            className="absolute inset-0 bg-white/20"
            initial={{ scale: 0 }}
            animate={isOpen ? { scale: 2, opacity: 0 } : { scale: 0, opacity: 0.5 }}
            transition={{ duration: 0.6 }}
            style={{ borderRadius: "50%" }}
          />
          
          {/* Icons */}
          <AnimatePresence mode="wait">
            <motion.div
              key={isOpen ? "close" : "open"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {isOpen ? (
                <X className="w-8 h-8" />
              ) : (
                <Plus className="w-8 h-8" />
              )}
            </motion.div>
          </AnimatePresence>
          
          {/* Pulse Effect */}
          <motion.div
            className="absolute inset-0 bg-recycle-green rounded-full"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.7, 0, 0.7]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.button>
      </motion.div>
    </div>
  );
};

export default FloatingActionButton;
