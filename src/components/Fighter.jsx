import React from 'react';
import { motion } from 'framer-motion';
import PropTypes from 'prop-types';

const Fighter = ({ userData, isPlayer, isAttacking }) => {
    // Select body based on gender for player, default to player for enemy manager
    const bodySrc = isPlayer
        ? (userData?.gender === 'female' ? '/assets/anime_body_female.png' : '/assets/anime_body_player.png')
        : '/assets/anime_body_player.png';

    return (
        <motion.div
            animate={isAttacking ? {
                x: isPlayer ? 100 : -100,
                scale: 1.1,
                rotate: isPlayer ? 5 : -5
            } : {
                x: 0,
                scale: 1,
                rotate: 0
            }}
            transition={{
                type: "spring",
                stiffness: 400,
                damping: 15
            }}
            className="relative w-full h-full flex items-end justify-center pointer-events-none"
        >
            <div className={`
        relative w-64 h-80 
        ${isPlayer ? 'scale-x-[-1]' : ''} 
      `}>
                {/* Shadow */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-8 bg-black/40 blur-xl rounded-[100%] z-0" />

                {/* ANIME BODY BASE */}
                <img
                    src={bodySrc}
                    alt="Fighter"
                    className="w-full h-full object-contain absolute bottom-0 left-0 z-10 drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]"
                    style={{
                        imageRendering: 'pixelated',
                        filter: 'contrast(1.2) brightness(1.1)'
                    }}
                />
            </div>
        </motion.div>
    );
};

Fighter.propTypes = {
    userData: PropTypes.object,
    isPlayer: PropTypes.bool,
    isAttacking: PropTypes.bool
};

export default Fighter;
