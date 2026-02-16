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
            initial={{ opacity: 0 }}
            animate={isAttacking ? {
                x: isPlayer ? 100 : -100,
                scale: 1.1,
                rotate: isPlayer ? 5 : -5,
                opacity: 1
            } : {
                x: 0,
                scale: 1,
                rotate: 0,
                opacity: 1
            }}
            transition={{
                type: "spring",
                stiffness: 400,
                damping: 15
            }}
            className="relative flex items-end justify-center w-64 h-80"
        >
            <div className={`
        relative w-64 h-80 
        ${isPlayer ? 'scale-x-[-1]' : ''} 
      `}>
                {/* Shadow */}
                <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-48 h-8 bg-black/40 blur-xl rounded-[100%] z-0" />

                {/* ANIME BODY BASE */}
                <div className="w-64 h-80 relative z-10 overflow-visible">
                    <img
                        src={bodySrc}
                        alt="Fighter"
                        className="w-full h-full object-contain block opacity-100"
                        style={{
                            imageRendering: 'pixelated',
                            filter: 'contrast(1.2) brightness(1.1)',
                            width: '256px',
                            height: '320px',
                            minWidth: '256px',
                            minHeight: '320px'
                        }}
                    />
                </div>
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
