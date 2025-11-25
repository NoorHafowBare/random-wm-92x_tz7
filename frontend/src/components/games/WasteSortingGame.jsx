import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, Trophy, Timer, Target } from "lucide-react";

const WasteSortingGame = () => {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameEnded, setGameEnded] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);
  const [streak, setStreak] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const wasteItems = [
    { name: "Plastic Bottle", type: "recyclable", emoji: "🍶", points: 10 },
    { name: "Banana Peel", type: "organic", emoji: "🍌", points: 10 },
    { name: "Newspaper", type: "recyclable", emoji: "📰", points: 10 },
    { name: "Apple Core", type: "organic", emoji: "🍎", points: 10 },
    { name: "Aluminum Can", type: "recyclable", emoji: "🥤", points: 15 },
    { name: "Glass Bottle", type: "recyclable", emoji: "🍾", points: 15 },
    { name: "Food Scraps", type: "organic", emoji: "🥘", points: 10 },
    { name: "Cardboard Box", type: "recyclable", emoji: "📦", points: 10 },
    { name: "Battery", type: "hazardous", emoji: "🔋", points: 20 },
    { name: "Paint Can", type: "hazardous", emoji: "🎨", points: 20 },
    { name: "Broken Glass", type: "hazardous", emoji: "🔺", points: 20 },
    { name: "Electronics", type: "hazardous", emoji: "📱", points: 25 },
  ];

  const bins = [
    { type: "recyclable", name: "Recyclable", color: "bg-blue-500", emoji: "♻️" },
    { type: "organic", name: "Organic", color: "bg-green-500", emoji: "🌱" },
    { type: "hazardous", name: "Hazardous", color: "bg-red-500", emoji: "⚠️" },
    { type: "general", name: "General", color: "bg-gray-500", emoji: "🗑️" },
  ];

  useEffect(() => {
    if (gameStarted && !gameEnded && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      setGameEnded(true);
    }
  }, [timeLeft, gameStarted, gameEnded]);

  useEffect(() => {
    if (gameStarted && !gameEnded) {
      generateNewItem();
    }
  }, [gameStarted]);

  const generateNewItem = () => {
    const randomItem = wasteItems[Math.floor(Math.random() * wasteItems.length)];
    setCurrentItem(randomItem);
  };

  const startGame = () => {
    setGameStarted(true);
    setGameEnded(false);
    setScore(0);
    setTimeLeft(60);
    setStreak(0);
    setFeedback(null);
  };

  const resetGame = () => {
    setGameStarted(false);
    setGameEnded(false);
    setScore(0);
    setTimeLeft(60);
    setStreak(0);
    setCurrentItem(null);
    setFeedback(null);
  };

  const handleSort = (binType) => {
    if (!currentItem || gameEnded) return;

    const isCorrect = currentItem.type === binType;
    const points = isCorrect ? currentItem.points + (streak * 2) : 0;
    
    if (isCorrect) {
      setScore(score + points);
      setStreak(streak + 1);
      setFeedback({ type: "success", message: `+${points} points!`, streak: streak + 1 });
    } else {
      setStreak(0);
      setFeedback({ type: "error", message: "Wrong bin!", streak: 0 });
    }

    setTimeout(() => {
      setFeedback(null);
      generateNewItem();
    }, 1000);
  };

  const getScoreLevel = () => {
    if (score >= 500) return { level: "Master Recycler", color: "text-purple-600" };
    if (score >= 300) return { level: "Eco Expert", color: "text-green-600" };
    if (score >= 150) return { level: "Green Warrior", color: "text-blue-600" };
    return { level: "Earth Friend", color: "text-gray-600" };
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-3xl shadow-xl">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-foreground mb-4">Waste Sorting Challenge</h2>
        <p className="text-xl text-muted-foreground">
          Sort waste items into the correct bins as fast as you can!
        </p>
      </div>

      {/* Game Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-2xl text-center"
        >
          <Trophy className="w-8 h-8 mx-auto mb-2" />
          <div className="text-2xl font-bold">{score}</div>
          <div className="text-sm opacity-90">Score</div>
        </motion.div>
        
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 rounded-2xl text-center"
        >
          <Timer className="w-8 h-8 mx-auto mb-2" />
          <div className="text-2xl font-bold">{timeLeft}</div>
          <div className="text-sm opacity-90">Seconds</div>
        </motion.div>
        
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-4 rounded-2xl text-center"
        >
          <Target className="w-8 h-8 mx-auto mb-2" />
          <div className="text-2xl font-bold">{streak}</div>
          <div className="text-sm opacity-90">Streak</div>
        </motion.div>
      </div>

      {/* Game Area */}
      <div className="bg-gradient-to-br from-recycle-light-green/20 to-recycle-light-green/10 rounded-2xl p-8 mb-8">
        <AnimatePresence mode="wait">
          {!gameStarted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="text-center py-12"
            >
              <div className="text-6xl mb-6">🌍</div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Ready to Save the Planet?</h3>
              <p className="text-muted-foreground mb-8">
                Help sort waste into the correct bins and learn about recycling!
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startGame}
                className="bg-recycle-green text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-recycle-dark-green transition-colors duration-300 shadow-lg"
              >
                Start Game
              </motion.button>
            </motion.div>
          ) : gameEnded ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="text-6xl mb-6">🏆</div>
              <h3 className="text-3xl font-bold text-foreground mb-4">Game Over!</h3>
              <div className={`text-2xl font-semibold mb-4 ${getScoreLevel().color}`}>
                {getScoreLevel().level}
              </div>
              <div className="text-xl text-muted-foreground mb-8">
                Final Score: <span className="font-bold text-foreground">{score}</span>
              </div>
              <div className="space-x-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={startGame}
                  className="bg-recycle-green text-white px-6 py-3 rounded-full font-semibold hover:bg-recycle-dark-green transition-colors duration-300"
                >
                  Play Again
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={resetGame}
                  className="border-2 border-recycle-green text-recycle-green px-6 py-3 rounded-full font-semibold hover:bg-recycle-green hover:text-white transition-all duration-300"
                >
                  <RotateCcw className="w-4 h-4 inline mr-2" />
                  Reset
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              {/* Current Item */}
              <motion.div
                key={currentItem?.name}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="mb-8"
              >
                <div className="text-8xl mb-4">{currentItem?.emoji}</div>
                <h3 className="text-2xl font-bold text-foreground">{currentItem?.name}</h3>
              </motion.div>

              {/* Feedback */}
              <AnimatePresence>
                {feedback && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    className={`mb-6 p-4 rounded-lg ${
                      feedback.type === "success" 
                        ? "bg-green-100 text-green-800" 
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    <div className="font-bold">{feedback.message}</div>
                    {feedback.streak > 0 && (
                      <div className="text-sm">Streak: {feedback.streak}x multiplier!</div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="text-muted-foreground mb-8">
                Drop into the correct bin:
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bins */}
      {gameStarted && !gameEnded && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {bins.map((bin, index) => (
            <motion.button
              key={bin.type}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleSort(bin.type)}
              className={`${bin.color} text-white p-6 rounded-2xl text-center shadow-lg hover:shadow-xl transition-all duration-300`}
            >
              <div className="text-4xl mb-3">{bin.emoji}</div>
              <div className="font-semibold text-lg">{bin.name}</div>
            </motion.button>
          ))}
        </div>
      )}

      {/* Instructions */}
      <div className="mt-8 p-6 bg-muted/30 rounded-2xl">
        <h4 className="font-bold text-foreground mb-4">How to Play:</h4>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-muted-foreground">
          <div>• Sort items into correct bins quickly</div>
          <div>• Build streaks for bonus points</div>
          <div>• Recyclable: plastic, paper, cans</div>
          <div>• Organic: food waste, biodegradables</div>
          <div>• Hazardous: batteries, chemicals</div>
          <div>• General: everything else</div>
        </div>
      </div>
    </div>
  );
};

export default WasteSortingGame;
