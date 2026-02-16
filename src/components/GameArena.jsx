import React, { useEffect, useState } from 'react';
import { useGameLogic } from '../hooks/useGameLogic';
import Fighter from './Fighter';
import Controls from './Controls';
import GameOver from './GameOver';
import { motion, AnimatePresence } from 'framer-motion';

const GameArena = ({ userData, onReset }) => {
    const {
        gameState,
        playerHP,
        enemyHP,
        turn,
        logs,
        winner,
        playerAttack,
        resetGame,
        ATTACKS
    } = useGameLogic();

    const [bgImage, setBgImage] = useState('/assets/boardroom.png');

    useEffect(() => {
        const bgs = ['/assets/boardroom.png', '/assets/cafeteria.png'];
        setBgImage(bgs[Math.floor(Math.random() * bgs.length)]);
    }, []);

    // Keyboard controls
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (gameState !== 'fight' || turn !== 'player') return;

            const key = e.key.toLowerCase();
            const code = e.code;

            if (key === 'a' || code === 'KeyA') playerAttack(0);
            if (key === 's' || code === 'KeyS') playerAttack(1);
            if (key === 'd' || code === 'KeyD') playerAttack(2);
            if (key === 'w' || code === 'KeyW') playerAttack(3);
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [gameState, turn, playerAttack]);

    const handlePlayAgain = () => {
        resetGame();
        onReset();
    };

    return (
        <div
            className="relative w-full h-screen overflow-hidden flex flex-col justify-between select-none"
            style={{
                backgroundImage: `url(${bgImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                imageRendering: 'pixelated'
            }}
        >
            <div className="absolute inset-0 bg-black/20 pointer-events-none" />

            <div className="relative z-20 w-full p-4 md:p-8 flex justify-between items-start pt-6 gap-4">
                {/* PLAYER HEALTH (Left) */}
                <div className="flex-1 max-w-md flex flex-col gap-1">
                    <div className="text-yellow-400 font-bold text-lg md:text-2xl shadow-black drop-shadow-[2px_2px_0_rgba(0,0,0,1)] flex items-center gap-2">
                        <span>P1</span> <span className="text-white text-sm truncate uppercase">{userData?.name || 'YOU'}</span>
                    </div>
                    <div className="w-full h-8 md:h-10 bg-red-900/80 border-4 border-white shadow-[0_0_10px_rgba(0,0,0,0.5)] relative">
                        <motion.div
                            initial={{ width: '100%' }}
                            animate={{ width: `${playerHP}%` }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                            className="h-full bg-gradient-to-b from-yellow-300 to-yellow-600 absolute left-0 top-0"
                        />
                    </div>
                </div>

                <div className="shrink-0 flex flex-col items-center mx-2 md:-mt-2">
                    <div className="bg-red-600 text-white font-black text-3xl md:text-5xl border-4 border-white px-3 py-1 -rotate-6 shadow-[4px_4px_0_rgba(0,0,0,0.5)] z-10">
                        VS
                    </div>
                    <div className="bg-black/50 text-white font-mono text-sm mt-2 px-2 rounded backdrop-blur-sm border border-white/20 uppercase tracking-tighter">
                        {gameState === 'fight' ? 'FIGHT!' : "THAT'S CORPORATE!"}
                    </div>
                </div>

                <div className="flex-1 max-w-md flex flex-col gap-1 items-end">
                    <div className="text-yellow-400 font-bold text-lg md:text-2xl shadow-black drop-shadow-[2px_2px_0_rgba(0,0,0,1)] flex items-center gap-2">
                        <span className="text-white text-sm">BOSS</span> <span>CPU</span>
                    </div>
                    <div className="w-full h-8 md:h-10 bg-red-900/80 border-4 border-white shadow-[0_0_10px_rgba(0,0,0,0.5)] relative">
                        <motion.div
                            initial={{ width: '100%' }}
                            animate={{ width: `${enemyHP}%` }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                            className="h-full bg-gradient-to-b from-yellow-300 to-yellow-600 absolute right-0 top-0"
                        />
                    </div>
                </div>
            </div>

            {/* --- FIGHT STAGE --- */}
            {/* Added min-h-[400px] to ensure visibility */}
            <div className="flex-1 relative z-10 flex w-full max-w-7xl mx-auto px-4 md:px-20 pb-0 items-end justify-between pointer-events-none min-h-[400px]">
                <div className="w-[300px] h-[50vh] flex items-end justify-start shrink-0 relative">
                    <Fighter
                        userData={userData}
                        isPlayer={true}
                        isAttacking={turn === 'player' && gameState === 'fight'}
                    />
                </div>

                {/* Hit Effects / Center Area */}

                {/* Enemy Sprite */}
                <div className="w-[300px] h-[50vh] flex items-end justify-end shrink-0 relative">
                    <Fighter
                        isPlayer={false}
                        isAttacking={turn === 'enemy' && gameState === 'fight'}
                    />
                </div>
            </div>

            {/* --- CONTROLS / LOGS --- */}
            <div className="relative z-30 bg-black/60 backdrop-blur-sm border-t-4 border-yellow-500 p-4 pb-8">

                {/* Battle Logs Floating above controls */}
                <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-full max-w-md text-center pointer-events-none">
                    <AnimatePresence>
                        {logs.slice(0, 1).map((log, i) => (
                            <motion.div
                                key={turn + i} // Remount on turn change
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="inline-block bg-black/70 text-yellow-300 border border-yellow-500/50 px-4 py-2 rounded text-sm md:text-base font-bold shadow-lg"
                            >
                                {log}
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Attack Buttons */}
                <Controls
                    attacks={ATTACKS}
                    onAttack={playerAttack}
                    disabled={turn !== 'player' || gameState !== 'fight'}
                />
            </div>

            {/* --- OVERLAYS --- */}
            <AnimatePresence>
                {gameState === 'result' && (
                    <GameOver winner={winner} onPlayAgain={handlePlayAgain} />
                )}
            </AnimatePresence>
        </div>
    );
};

export default GameArena;
