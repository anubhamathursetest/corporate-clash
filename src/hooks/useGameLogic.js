import { useState, useEffect } from 'react';

const ATTACKS = [
    { name: "Per my last email", damage: 10, type: "light", cooldown: 0 },
    { name: "Let's circle back", damage: 20, type: "medium", cooldown: 2 },
    { name: "As per our conversation", damage: 35, type: "heavy", cooldown: 4 },
    { name: "I hope this finds you well", damage: 50, type: "special", cooldown: 6 }
];

const ENEMY_ATTACKS = [
    "Synergy alignment",
    "Touch base",
    "Paradigm shift",
    "Low hanging fruit",
    "Deep dive",
    "Boil the ocean"
];

export const useGameLogic = (playerImage) => {
    const [gameState, setGameState] = useState('select'); // select, fight, result
    const [playerHP, setPlayerHP] = useState(100);
    const [enemyHP, setEnemyHP] = useState(100);
    const [turn, setTurn] = useState('player'); // player, enemy
    const [logs, setLogs] = useState([]);
    const [winner, setWinner] = useState(null);

    const addLog = (message) => {
        setLogs(prev => [message, ...prev].slice(0, 5));
    };

    const playerAttack = (attackIndex) => {
        if (turn !== 'player') return;

        const attack = ATTACKS[attackIndex];
        const damage = attack.damage + Math.floor(Math.random() * 5); // Random variance

        setEnemyHP(prev => Math.max(0, prev - damage));
        addLog(`You used "${attack.name}" for ${damage} damage!`);
        setTurn('enemy');

        // Check win
        if (enemyHP - damage <= 0) {
            setWinner('player');
            setGameState('result');
        }
    };

    useEffect(() => {
        if (turn === 'enemy' && gameState === 'fight') {
            const timeout = setTimeout(() => {
                const attackName = ENEMY_ATTACKS[Math.floor(Math.random() * ENEMY_ATTACKS.length)];
                const damage = 10 + Math.floor(Math.random() * 15);

                setPlayerHP(prev => Math.max(0, prev - damage));
                addLog(`Manager used "${attackName}" for ${damage} damage!`);
                setTurn('player');

                // Check loss
                if (playerHP - damage <= 0) {
                    setWinner('enemy');
                    setGameState('result');
                }
            }, 1500); // Delay for "thinking"

            return () => clearTimeout(timeout);
        }
    }, [turn, gameState, playerHP, enemyHP]);

    const resetGame = () => {
        setPlayerHP(100);
        setEnemyHP(100);
        setTurn('player');
        setLogs([]);
        setWinner(null);
        setGameState('fight');
    };

    return {
        gameState,
        setGameState,
        playerHP,
        enemyHP,
        turn,
        logs,
        winner,
        playerAttack,
        resetGame,
        ATTACKS
    };
};
