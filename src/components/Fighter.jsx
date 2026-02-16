import React from 'react';
import { motion } from 'framer-motion';
import PropTypes from 'prop-types';

const Fighter = ({ image, isPlayer, isAttacking }) => {
    return (
        <motion.div
            animate={isAttacking ? {
                x: isPlayer ? 150 : -150,
                scale: 1.2,
                rotate: isPlayer ? 5 : -5
            } : {
                x: 0,
                scale: 1,
                rotate: 0
            }}
            transition={{
                type: "spring",
                stiffness: 400,
                damping: 15,
                mass: 1
            }}
            className="relative w-full h-full flex items-end justify-center"
        >
            <div className={`
        relative w-full h-[80%] 
        ${isPlayer ? 'origin-bottom-left' : 'origin-bottom-right'}
      `}>
                {/* Shadow */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-8 bg-black/50 blur-md rounded-[100%] z-0" />

                {/* Character Image container */}
                <div
                    className="w-full h-full relative z-10"
                    style={{
                        // "Cartoon" filter effect
                        filter: 'drop-shadow(0 10px 10px rgba(0,0,0,0.5))'
                    }}
                >
                    {image ? (
                        <img
                            src={image}
                            alt="Fighter"
                            className={`
                        w-full h-full object-contain 
                        ${isPlayer ? 'scale-x-[-1]' : ''} 
                    `}
                            style={{
                                // Enhanced cartoon look: high contrast, saturation, and slight sharpening feel
                                filter: 'contrast(1.3) saturate(1.4) brightness(1.1)',
                            }}
                        />
                    ) : (
                        <div className="w-full h-full bg-gray-800 flex items-center justify-center text-gray-500 rounded-xl border-4 border-gray-600">
                            No Image
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

Fighter.propTypes = {
    image: PropTypes.string,
    isPlayer: PropTypes.bool,
    isAttacking: PropTypes.bool
};

export default Fighter;
