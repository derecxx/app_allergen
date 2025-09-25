import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  Apple, 
  Flower, 
  Pill, 
  Shirt, 
  Bug, 
  AlertTriangle,
  Wheat,
  Milk,
  Fish,
  Egg,
  Nut,
  TreePine
} from 'lucide-react';

const AllergenBackground = () => {
  // Define allergen icons with their properties
  const allergenIcons = useMemo(() => [
    { Icon: Apple, category: 'food', color: 'text-red-400' },
    { Icon: Wheat, category: 'food', color: 'text-amber-400' },
    { Icon: Milk, category: 'food', color: 'text-blue-300' },
    { Icon: Fish, category: 'food', color: 'text-cyan-400' },
    { Icon: Egg, category: 'food', color: 'text-yellow-400' },
    { Icon: Nut, category: 'food', color: 'text-orange-400' },
    { Icon: Flower, category: 'environmental', color: 'text-pink-400' },
    { Icon: TreePine, category: 'environmental', color: 'text-green-400' },
    { Icon: Pill, category: 'medication', color: 'text-purple-400' },
    { Icon: Shirt, category: 'contact', color: 'text-indigo-400' },
    { Icon: Bug, category: 'insect', color: 'text-emerald-400' },
    { Icon: AlertTriangle, category: 'other', color: 'text-gray-400' },
  ], []);

  // Generate random positions and animation properties
  const floatingElements = useMemo(() => {
    return Array.from({ length: 20 }, (_, index) => {
      const iconData = allergenIcons[index % allergenIcons.length];
      return {
        id: index,
        ...iconData,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 20 + 20, // 20-40px
        duration: Math.random() * 10 + 15, // 15-25s
        delay: Math.random() * 5,
        opacity: Math.random() * 0.3 + 0.1, // 0.1-0.4
      };
    });
  }, [allergenIcons]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-950 via-dark-900 to-dark-800 opacity-90" />
      
      {/* Floating allergen icons */}
      {floatingElements.map((element) => (
        <motion.div
          key={element.id}
          className={`absolute ${element.color}`}
          style={{
            left: `${element.x}%`,
            top: `${element.y}%`,
            fontSize: `${element.size}px`,
            opacity: element.opacity,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: element.duration,
            delay: element.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <element.Icon size={element.size} />
        </motion.div>
      ))}

      {/* Animated particles */}
      {Array.from({ length: 50 }, (_, index) => (
        <motion.div
          key={`particle-${index}`}
          className="absolute w-1 h-1 bg-primary-400 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 8 + 4,
            delay: Math.random() * 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Glowing orbs */}
      {Array.from({ length: 5 }, (_, index) => (
        <motion.div
          key={`orb-${index}`}
          className="absolute rounded-full blur-xl"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${Math.random() * 200 + 100}px`,
            height: `${Math.random() * 200 + 100}px`,
            background: `radial-gradient(circle, ${
              ['rgba(59, 130, 246, 0.1)', 'rgba(147, 51, 234, 0.1)', 'rgba(236, 72, 153, 0.1)'][
                index % 3
              ]
            } 0%, transparent 70%)`,
          }}
          animate={{
            x: [0, Math.random() * 100 - 50],
            y: [0, Math.random() * 100 - 50],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: Math.random() * 20 + 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Mesh gradient overlay */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-500/5 to-transparent animate-pulse" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent animate-pulse" style={{ animationDelay: '1s' }} />
      </div>
    </div>
  );
};

export default AllergenBackground;

