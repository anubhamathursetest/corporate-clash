import React, { useState } from 'react';
import CharacterSelect from './components/CharacterSelect';
import GameArena from './components/GameArena';

function App() {
  const [playerImage, setPlayerImage] = useState(null);
  const [gameStarted, setGameStarted] = useState(false);

  const handleStartGame = (image) => {
    setPlayerImage(image);
    setGameStarted(true);
  };

  const handleReset = () => {
    setGameStarted(false);
    setPlayerImage(null);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans flex items-center justify-center p-4">
      <div className="w-full max-w-5xl">
        {!gameStarted ? (
          <CharacterSelect onStart={handleStartGame} />
        ) : (
          <GameArena playerImage={playerImage} onReset={handleReset} />
        )}
      </div>
    </div>
  );
}

export default App;
