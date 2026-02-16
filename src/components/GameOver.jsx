import React from 'react';
import { motion } from 'framer-motion';

const GameOver = ({ winner, onPlayAgain }) => {
    const title = winner === 'player' ? "PROMOTION SECURED" : "THAT'S CORPORATE!";
    const subtext = winner === 'player'
        ? "You successfully circled back."
        : "We've decided to move in a different direction.";

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm rounded-lg"
        >
            <motion.h2
                initial={{ scale: 0.5, y: -50 }}
                animate={{ scale: 1, y: 0 }}
                className="text-5xl md:text-7xl font-black text-center text-transparent bg-clip-text bg-gradient-to-br from-yellow-400 to-red-600 drop-shadow-lg p-4"
            >
                {title}
            </motion.h2>

            <p className="text-xl text-gray-300 mb-8 max-w-md text-center">
                {subtext}
            </p>

            <button
                onClick={onPlayAgain}
                className="px-8 py-3 bg-white text-black font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors rounded"
            >
                Next Quarter
            </button>
        </motion.div>
    );
};

export default GameOver;
