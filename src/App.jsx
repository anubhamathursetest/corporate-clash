import React, { useState } from 'react';
import CharacterSelect from './components/CharacterSelect';
import GameArena from './components/GameArena';

function App() {
  const [userData, setUserData] = useState(null);
  const [gameStarted, setGameStarted] = useState(false);

  const handleStartGame = (data) => {
    setUserData(data);
    setGameStarted(true);
  };

  const handleReset = () => {
    setGameStarted(false);
    setUserData(null);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans flex items-center justify-center p-4">
      <div className="w-full max-w-5xl">
        {!gameStarted ? (
          <CharacterSelect onStart={handleStartGame} />
        ) : (
          <GameArena userData={userData} onReset={handleReset} />
        )}
      </div>
    </div>
  );
}

export default App;
